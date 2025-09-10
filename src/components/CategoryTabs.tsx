import { useEffect, useState } from "react";
import { Home, Wrench, Server, Calendar, HelpCircle, Folder, MessageCircle } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";


const CategoryTabs = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('home');
  const [loadingTab, setLoadingTab] = useState<string | null>(null);
  

  const routeMap: Record<string, string> = {
    home: "/",
    tools: "/tools",
    services: "/services",
    booking: "/booking",
    faq: "/faq",
    projects: "/my-projects",
    message: "/send-message",
  };

  useEffect(() => {
    const entry = Object.entries(routeMap).find(([, path]) => path === location.pathname);
    setActiveTab(entry ? (entry[0] as string) : "home");
    setLoadingTab(null); // Clear loading state when route changes
  }, [location.pathname]);

  const handleTabClick = (tab: { id: string; label: string }) => {
    if (tab.id === 'home') {
      if (location.pathname === '/') {
        // Just scroll to top, no loading state needed
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        // Only set loading state when actually navigating
        setLoadingTab(tab.id);
        navigate(routeMap[tab.id]);
      }
      return;
    }
    
    // Set loading state for navigation to other pages
    setLoadingTab(tab.id);
    navigate(routeMap[tab.id]);
  };

  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'tools', label: 'Tools', icon: Wrench },
    { id: 'services', label: 'Services', icon: Server },
    { id: 'booking', label: 'Booking', icon: Calendar },
    { id: 'faq', label: 'FAQ', icon: HelpCircle },
    { id: 'projects', label: 'My Projects', icon: Folder },
    { id: 'message', label: 'Send a Message', icon: MessageCircle }
  ];

  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 flex justify-center py-3 z-[250] animate-fade-in backdrop-blur-sm">
        <div className="bg-background/80 dark:bg-background/60 backdrop-blur-md rounded-full border border-border px-2 py-2 shadow-tech transition-all duration-300">
        <div className="flex items-center space-x-1">
          {tabs.map((tab) => {
            const IconComponent = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab)}
                className={`p-3 rounded-full transition-all duration-500 ease-out group relative transform cursor-pointer hover-scale ${
                  isActive
                    ? 'bg-foreground text-background scale-110 shadow-lg'
                    : 'text-foreground/70 hover:bg-muted hover:text-foreground hover:scale-105'
                }`}
                title={tab.label}
              >
                <IconComponent className={`h-5 w-5 transition-transform duration-300 ${
                  loadingTab === tab.id
                    ? 'animate-spin'
                    : isActive 
                      ? 'rotate-6' 
                      : 'group-hover:rotate-3'
                }`} />
                
                {/* Tooltip */}
                <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-black/95 dark:bg-tech-navy/95 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                  {tab.label}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CategoryTabs;