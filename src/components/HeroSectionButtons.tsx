import React, { useState } from "react";
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import AuthModal from '@/components/AuthModal';

const HeroSectionButtons = () => {
  const { user, userSkippedSignup } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleActionClick = () => {
    if (!user && userSkippedSignup) {
      setShowAuthModal(true);
      return;
    }
    // Add your action logic here
    console.log('Action clicked');
  };

  return (
    <section className="py-2 bg-transparent">
      <div className="container mx-auto px-4">
        {/* iBK Digital Tech branding */}
        <div className="text-center mb-4">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">iBK Digital Tech</h2>
          <p className="text-sm md:text-base text-muted-foreground">"Innovation & Technology"</p>
        </div>

        {/* Business transformation text */}
        <div className="text-center mb-8">
          <div className="bg-transparent p-6 rounded-2xl border border-border shadow-none">
            <h2 className="font-playfair text-xl md:text-2xl lg:text-3xl font-semibold leading-relaxed text-foreground">
              Transforming businesses through cutting-edge digital solutions, creative design, and innovative technology services.
            </h2>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="text-center">
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={handleActionClick}
              className="px-6 py-3 text-lg font-medium transition-all duration-300 hover:scale-105"
            >
              Get Started
            </Button>
            <Button 
              variant="outline"
              onClick={handleActionClick}
              className="px-6 py-3 text-lg font-medium transition-all duration-300 hover:scale-105"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
      
      <AuthModal 
        isVisible={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
      />
    </section>
  );
};

export default HeroSectionButtons;