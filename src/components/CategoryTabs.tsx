import { useEffect, useState } from "react";
import { Home, Wrench, Server, Calendar, HelpCircle, Folder, MessageCircle } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import AuthModal from "@/components/AuthModal";

const CategoryTabs = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, userSkippedSignup, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('home');
  const [loadingTab, setLoadingTab] = useState<string | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);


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
    setLoadingTab(null); // Clear loading when route changes
  }, [location.pathname]);

  const handleTabClick = (tab: { id: string; label: string }) => {
    // Allow access to home page for everyone
    if (tab.id === 'home') {
      // Check if user skipped signup and show signup form
      if (userSkippedSignup && location.pathname === '/') {
        // Trigger signup form by removing hasSeenSignupForm
        sessionStorage.removeItem('hasSeenSignupForm');
        window.location.reload();
        return;
      }
      
      if (tab.id === activeTab && location.pathname === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        navigate(routeMap[tab.id]);
      }
      return;
    }

    // Check if user needs to authenticate for other tabs
    if (!user && userSkippedSignup) {
      setShowAuthModal(true);
      return;
    }

    // For authenticated users or those who haven't skipped signup
    if (tab.id === activeTab) {
      return;
    }
    
    // Show loading indicator for non-home tabs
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
    <>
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
                  className={`p-3 rounded-full transition-all duration-300 group relative cursor-pointer transform hover:scale-110 active:scale-95 ${
                    isActive
                      ? 'bg-foreground text-background shadow-lg'
                      : 'text-foreground/70 hover:bg-muted hover:text-foreground hover:shadow-md'
                  }`}
                  title={tab.label}
                  disabled={loading}
                >
                  {/* Loading indicator overlay for non-home tabs */}
                  {loadingTab === tab.id && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-3 h-3 border border-foreground/20 border-t-foreground rounded-full animate-spin"></div>
                    </div>
                  )}
                  
                  <IconComponent 
                    className={`h-5 w-5 transition-all duration-300 ${
                      loadingTab === tab.id ? 'opacity-20' : 'opacity-100'
                    }`} 
                  />
                  
                  {/* Enhanced Tooltip */}
                  <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-foreground text-background text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap border border-border/20 shadow-lg scale-95 group-hover:scale-100">
                    {tab.label}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      
      <AuthModal 
        isVisible={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
      />
    </>
  );
};

export default CategoryTabs;