import { useEffect, useState } from "react";
import { Home, Wrench, Server, Calendar, HelpCircle, Folder, MessageCircle } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const CategoryTabs = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('home');


  const routeMap: Record<string, string> = {
    home: "/",
    tools: "/tools",
    services: "/#services",
    booking: "/booking",
    faq: "/faq",
    projects: "/store",
    message: "/booking",
  };

  useEffect(() => {
    const entry = Object.entries(routeMap).find(([, path]) => path === location.pathname);
    const currentTab = entry ? entry[0] : "home";
    setActiveTab(currentTab);
  }, [location.pathname]);

  const handleTabClick = (tab: { id: string; label: string }) => {
    // Allow access to home page
    if (tab.id === 'home') {
      if (tab.id === activeTab && location.pathname === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        navigate(routeMap[tab.id]);
      }
      return;
    }

    // Check if already on the same tab
    if (tab.id === activeTab) {
      return;
    }
    
    navigate(routeMap[tab.id]);
  };

  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'tools', label: 'Tools', icon: Wrench },
    { id: 'services', label: 'Services', icon: Server },
    { id: 'booking', label: 'Booking', icon: Calendar },
    { id: 'faq', label: 'FAQ', icon: HelpCircle },
    { id: 'projects', label: 'Our Projects', icon: Folder },
    { id: 'message', label: 'Send a Message', icon: MessageCircle }
  ];

  return (
    <>
      <div className="w-full flex justify-center px-2 py-3 animate-fade-in">
          <div className="max-w-full overflow-x-auto scrollbar-hide bg-background rounded-full border border-border/50 px-2 py-2 shadow-tech transition-all duration-300">
          <div className="flex w-max mx-auto items-center space-x-1">
            {tabs.map((tab) => {
              const IconComponent = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab)}
                  aria-label={tab.label}
                  className={`p-3 rounded-full transition-all duration-300 group relative cursor-pointer transform hover:scale-110 active:scale-95 ${
                    isActive
                      ? 'bg-foreground text-background shadow-lg'
                      : 'text-foreground/70 hover:bg-muted hover:text-foreground hover:shadow-md'
                  }`}
                  title={tab.label}
                >
                  <IconComponent className="h-5 w-5 transition-all duration-300" />
                  
                  {/* Enhanced Tooltip */}
                  <div className="hidden md:block absolute -top-12 left-1/2 transform -translate-x-1/2 bg-foreground text-background text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap border border-border/20 shadow-lg scale-95 group-hover:scale-100">
                    {tab.label}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default CategoryTabs;