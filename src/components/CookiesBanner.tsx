import * as React from 'react';
import { X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';

interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  personalization: boolean;
}

const CookiesBanner = () => {
  const [isVisible, setIsVisible] = React.useState(false);
  const [isExiting, setIsExiting] = React.useState(false);
  const [showCustomize, setShowCustomize] = React.useState(false);
  const [preferences, setPreferences] = React.useState<CookiePreferences>({
    necessary: true,
    analytics: false,
    marketing: false,
    personalization: false,
  });

  React.useEffect(() => {
    const hasAccepted = localStorage.getItem('cookies-accepted');
    if (!hasAccepted) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsExiting(true);
    setTimeout(() => {
      setIsVisible(false);
    }, 300);
  };

  const handleAcceptAll = () => {
    const allAccepted = {
      necessary: true,
      analytics: true,
      marketing: true,
      personalization: true,
    };
    localStorage.setItem('cookies-accepted', JSON.stringify(allAccepted));
    handleClose();
  };

  const handleRejectAll = () => {
    const onlyNecessary = {
      necessary: true,
      analytics: false,
      marketing: false,
      personalization: false,
    };
    localStorage.setItem('cookies-accepted', JSON.stringify(onlyNecessary));
    handleClose();
  };

  const handleSavePreferences = () => {
    localStorage.setItem('cookies-accepted', JSON.stringify(preferences));
    handleClose();
  };

  const togglePreference = (key: keyof CookiePreferences) => {
    if (key === 'necessary') return; // Can't disable necessary cookies
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Backdrop overlay */}
      <div 
        className={`fixed inset-0 bg-black/40 z-[499] transition-opacity duration-300 ${
          isExiting ? 'opacity-0' : 'opacity-100'
        }`}
        onClick={handleClose}
      />
      
      {/* Cookie Banner */}
      <div 
        className={`fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 md:max-w-md z-[500] transition-all duration-300 ${
          isExiting ? 'translate-y-full opacity-0' : 'translate-y-0 opacity-100 cookies-slide-up'
        }`}
      >
        <div className="bg-white shadow-2xl border border-gray-200 p-6 relative">
          {/* Close Button */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Main Content */}
          <div className="pr-8">
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              We value your privacy
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-5">
              We use cookies to enhance your browsing experience, serve personalized ads or content, and analyze our traffic. By clicking "Accept All", you consent to our use of cookies.{' '}
              <a 
                href="/privacy-policy" 
                className="text-gray-900 underline hover:text-gray-700 transition-colors"
              >
                Cookie Policy
              </a>
            </p>

            {/* Customization Panel */}
            {showCustomize && (
              <div className="mb-5 space-y-4 border-t border-gray-200 pt-4 animate-fade-in">
                {/* Necessary Cookies */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">Necessary</p>
                    <p className="text-xs text-gray-500">Required for basic site functionality</p>
                  </div>
                  <Switch 
                    checked={preferences.necessary} 
                    disabled 
                    className="data-[state=checked]:bg-gray-400"
                  />
                </div>

                {/* Analytics Cookies */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">Analytics</p>
                    <p className="text-xs text-gray-500">Help us understand site usage</p>
                  </div>
                  <Switch 
                    checked={preferences.analytics}
                    onCheckedChange={() => togglePreference('analytics')}
                    className="data-[state=checked]:bg-black"
                  />
                </div>

                {/* Marketing Cookies */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">Marketing</p>
                    <p className="text-xs text-gray-500">Used for targeted advertising</p>
                  </div>
                  <Switch 
                    checked={preferences.marketing}
                    onCheckedChange={() => togglePreference('marketing')}
                    className="data-[state=checked]:bg-black"
                  />
                </div>

                {/* Personalization Cookies */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">Personalization</p>
                    <p className="text-xs text-gray-500">Remember your preferences</p>
                  </div>
                  <Switch 
                    checked={preferences.personalization}
                    onCheckedChange={() => togglePreference('personalization')}
                    className="data-[state=checked]:bg-black"
                  />
                </div>

                {/* Save Preferences Button */}
                <Button
                  onClick={handleSavePreferences}
                  className="w-full bg-black hover:bg-gray-800 text-white font-semibold mt-2"
                >
                  Save Preferences
                </Button>
              </div>
            )}

            {/* Action Buttons */}
            {!showCustomize && (
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={() => setShowCustomize(true)}
                  variant="outline"
                  className="flex-1 border-2 border-gray-900 text-gray-900 hover:bg-gray-100 font-semibold"
                >
                  Customize
                </Button>
                <Button
                  onClick={handleRejectAll}
                  variant="outline"
                  className="flex-1 border-2 border-gray-900 text-gray-900 hover:bg-gray-100 font-semibold"
                >
                  Reject All
                </Button>
                <Button
                  onClick={handleAcceptAll}
                  className="flex-1 bg-black hover:bg-gray-800 text-white font-semibold"
                >
                  Accept All
                </Button>
              </div>
            )}

            {/* Back to main buttons when customizing */}
            {showCustomize && (
              <button
                onClick={() => setShowCustomize(false)}
                className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 transition-colors mt-3"
              >
                <ChevronDown className="h-4 w-4 rotate-90" />
                Back to options
              </button>
            )}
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
    </>
  );
};

export default CookiesBanner;
