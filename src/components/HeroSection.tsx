import * as React from 'react';
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { MapPin, ArrowRight, ChevronDown } from "lucide-react";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";

const HeroSection = () => {
  const navigate = useNavigate();
  
  const roles = ['Software Developer', 'Graphics Designer', 'Online Services Provider'];
  const typedRole = useTypingAnimation(roles, 80, 40, 2000);

  const scrollToNext = () => {
    const nextSection = document.getElementById('services');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen relative overflow-hidden bg-black">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="/lovable-uploads/ibrahim-portrait-hero.jpg" 
          alt="K. Ibrahim - Founder of iBk Digital Tech"
          className="w-full h-full object-cover object-center"
        />
        {/* Professional dark overlay - lighter at top to show face */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
      </div>
      
      {/* Main Content */}
      <div className="container mx-auto px-6 md:px-8 lg:px-16 relative z-10 min-h-screen flex items-end pb-24 lg:pb-32">
        <div className="w-full max-w-3xl">
          
          {/* Pre-heading Badge */}
          <div className="mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <span className="inline-block bg-tech-yellow text-tech-navy text-xs font-bold uppercase tracking-widest px-4 py-2">
              iBk Digital Tech
            </span>
          </div>

          {/* Main Heading */}
          <div className="mb-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight">
              I Build Digital
              <span className="block">Experiences That</span>
              <span className="text-tech-yellow">Drive Results</span>
            </h1>
          </div>

          {/* Role with typing effect */}
          <div className="mb-6 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center gap-3">
              <span className="text-white/90 text-lg md:text-xl font-medium">
                {typedRole}
                <span className="text-tech-yellow ml-1 animate-pulse">_</span>
              </span>
            </div>
          </div>

          {/* Description */}
          <p className="text-white/70 text-base md:text-lg leading-relaxed max-w-xl mb-6 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            Hi, I'm <span className="text-white font-semibold">K. Ibrahim</span> — a passionate developer and designer 
            creating stunning websites, mobile apps, and brand identities that help businesses grow and succeed online.
          </p>

          {/* Location */}
          <div className="flex items-center gap-2 text-white/60 mb-8 animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <MapPin className="w-4 h-4 text-tech-yellow" />
            <span className="text-sm">Based in Kenya • Available Worldwide</span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <Button 
              onClick={() => navigate('/send-message')}
              size="lg"
              className="bg-tech-yellow text-tech-navy hover:bg-white font-bold py-6 px-8 text-sm uppercase tracking-wider transition-all duration-300 group w-full sm:w-auto"
            >
              Start a Project
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
            
            <Button 
              onClick={() => navigate('/my-projects')}
              variant="outline"
              size="lg"
              className="bg-transparent text-white hover:text-tech-navy hover:bg-white font-bold py-6 px-8 text-sm uppercase tracking-wider transition-all duration-300 border-2 border-white/60 hover:border-white w-full sm:w-auto"
            >
              View My Work
            </Button>
          </div>

          {/* Stats Row */}
          <div className="flex items-center gap-8 mt-10 pt-8 border-t border-white/10 animate-fade-in" style={{ animationDelay: '0.7s' }}>
            <div>
              <span className="block text-3xl md:text-4xl font-bold text-white">5+</span>
              <span className="text-white/50 text-xs uppercase tracking-wider">Years Experience</span>
            </div>
            <div className="w-px h-12 bg-white/20" />
            <div>
              <span className="block text-3xl md:text-4xl font-bold text-white">50+</span>
              <span className="text-white/50 text-xs uppercase tracking-wider">Projects Completed</span>
            </div>
            <div className="w-px h-12 bg-white/20 hidden sm:block" />
            <div className="hidden sm:block">
              <span className="block text-3xl md:text-4xl font-bold text-white">100%</span>
              <span className="text-white/50 text-xs uppercase tracking-wider">Client Satisfaction</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button 
        onClick={scrollToNext}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-white/40 hover:text-tech-yellow transition-colors"
        aria-label="Scroll to next section"
      >
        <span className="text-[10px] font-medium uppercase tracking-widest">Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </button>

    </section>
  );
};

export default HeroSection;
