import { useEffect, useState } from "react";
import { Home, Wrench, Server, Calendar, HelpCircle, Folder, MessageCircle } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";


const CategoryTabs = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('home');
  const [loadedTabs, setLoadedTabs] = useState<Set<string>>(new Set(['home'])); // Track loaded tabs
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
    const currentTab = entry ? entry[0] : "home";
    setActiveTab(currentTab);
    
    // Mark current tab as loaded
    setLoadedTabs(prev => new Set([...prev, currentTab]));
    setLoadingTab(null);
  }, [location.pathname]);

  const handleTabClick = (tab: { id: string; label: string }) => {
    if (tab.id === activeTab) {
      if (tab.id === 'home' && location.pathname === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    // Show loading only if tab hasn't been loaded before
    if (!loadedTabs.has(tab.id)) {
      setLoadingTab(tab.id);
    }
    
    if (tab.id === 'home') {
      navigate(routeMap[tab.id]);
    } else {
      navigate(routeMap[tab.id]);
    }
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
    <div className="fixed top-20 left-1/2 -translate-x-1/2 flex justify-center py-3 z-[250] animate-fade-in">
        <div className="bg-background/90 dark:bg-background/80 backdrop-blur-xl rounded-full border border-border/50 px-2 py-2 shadow-tech transition-all duration-300">
        <div className="flex items-center space-x-1">
          {tabs.map((tab) => {
            const IconComponent = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab)}
                className={`p-3 rounded-full transition-colors duration-200 group relative cursor-pointer ${
                  isActive
                    ? 'bg-foreground text-background'
                    : 'text-foreground/70 hover:bg-muted hover:text-foreground'
                }`}
                title={tab.label}
              >
                {/* Loading indicator for first-time loading tabs */}
                {loadingTab === tab.id && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-3 h-3 border border-foreground/20 border-t-foreground rounded-full animate-spin"></div>
                  </div>
                )}
                
                <IconComponent 
                  className={`h-5 w-5 transition-opacity duration-200 ${
                    loadingTab === tab.id ? 'opacity-20' : 'opacity-100'
                  }`} 
                />
                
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