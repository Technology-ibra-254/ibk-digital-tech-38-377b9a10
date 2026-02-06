import * as React from 'react';
import { Cookie, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const CookiesBanner = () => {
  const [isVisible, setIsVisible] = React.useState(false);
  const [isExiting, setIsExiting] = React.useState(false);

  React.useEffect(() => {
    // Check if user has already accepted cookies
    const hasAccepted = localStorage.getItem('cookies-accepted');
    if (!hasAccepted) {
      // Show banner after a short delay
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    setIsExiting(true);
    setTimeout(() => {
      localStorage.setItem('cookies-accepted', 'true');
      setIsVisible(false);
    }, 300);
  };

  const handleDecline = () => {
    setIsExiting(true);
    setTimeout(() => {
      localStorage.setItem('cookies-accepted', 'declined');
      setIsVisible(false);
    }, 300);
  };

  if (!isVisible) return null;

  return (
    <div 
      className={`fixed bottom-0 left-0 right-0 z-[500] p-4 md:p-6 transition-all duration-300 ${
        isExiting ? 'translate-y-full opacity-0' : 'translate-y-0 opacity-100 cookies-slide-up'
      }`}
    >
      <div className="container mx-auto">
        <div className="bg-[#0a1628] border border-white/10 p-4 md:p-6 shadow-2xl">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            {/* Icon and Text */}
            <div className="flex items-start gap-3 flex-1">
              <div className="w-10 h-10 bg-tech-yellow/20 flex items-center justify-center flex-shrink-0">
                <Cookie className="h-5 w-5 text-tech-yellow" />
              </div>
              <div>
                <h3 className="text-white font-bold text-sm md:text-base mb-1">
                  🍪 We use cookies
                </h3>
                <p className="text-white/70 text-xs md:text-sm leading-relaxed">
                  This website uses cookies to enhance your browsing experience, analyze site traffic, and personalize content. By clicking "Accept", you consent to our use of cookies.
                </p>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-3 w-full md:w-auto">
              <Button
                onClick={handleDecline}
                variant="ghost"
                className="flex-1 md:flex-none text-white/70 hover:text-white hover:bg-white/10 text-sm font-bold"
              >
                Decline
              </Button>
              <Button
                onClick={handleAccept}
                className="flex-1 md:flex-none bg-tech-yellow hover:bg-tech-yellow/90 text-black font-bold text-sm px-6"
              >
                Accept
              </Button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes cookiesSlideUp {
          0% {
            transform: translateY(100%);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }
        
        .cookies-slide-up {
          animation: cookiesSlideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
};

export default CookiesBanner;
