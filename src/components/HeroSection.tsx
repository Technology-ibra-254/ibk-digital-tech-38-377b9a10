import * as React from 'react';
import { useNavigate } from "react-router-dom";
import { MapPin, ArrowRight, ChevronDown } from "lucide-react";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";
import { useCountingAnimation } from "@/hooks/useCountingAnimation";

const HeroSection = () => {
  const navigate = useNavigate();
  
  const roles = ['Software Developer', 'Graphics Designer', 'Online Services Provider'];
  const typedRole = useTypingAnimation(roles, 80, 40, 2000);

  // Counting stats
  const yearsCount = useCountingAnimation(5, 2000);
  const projectsCount = useCountingAnimation(50, 2000);
  const satisfactionCount = useCountingAnimation(100, 2000);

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
      <div className="container mx-auto px-6 md:px-8 lg:px-16 relative z-10 min-h-screen flex items-start pt-28 md:pt-32">
        <div className="w-full max-w-3xl">
          
          {/* Welcome Text */}
          <div className="mb-4 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <span className="text-white/60 text-sm md:text-base uppercase tracking-widest">
              Welcome to my portfolio
            </span>
          </div>

          {/* Name Introduction */}
          <div className="mb-2 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white">
              I'm <span className="text-tech-yellow">K. Ibrahim</span>
            </h2>
          </div>

          {/* Role with typing effect */}
          <div className="mb-4 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center gap-2">
              <span className="text-white/80 text-lg md:text-xl">
                {typedRole}
                <span className="text-tech-yellow ml-1 animate-pulse">|</span>
              </span>
            </div>
          </div>

          {/* Main Heading */}
          <div className="mb-6 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight">
              I Build Digital Experiences
              <span className="block text-tech-yellow">That Drive Results</span>
            </h1>
          </div>

          {/* Description */}
          <p className="text-white/70 text-base md:text-lg leading-relaxed max-w-xl mb-6 animate-fade-in" style={{ animationDelay: '0.5s' }}>
            A passionate developer and creative designer crafting stunning websites, 
            mobile applications, and brand identities that help businesses thrive in the digital world.
          </p>

          {/* Location */}
          <div className="flex items-center gap-2 text-white/60 mb-8 animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <MapPin className="w-4 h-4 text-tech-yellow" />
            <span className="text-sm">Based in Kenya • Available Worldwide</span>
          </div>

          {/* CTA Links - Underlined with arrows */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 animate-fade-in" style={{ animationDelay: '0.7s' }}>
            <button 
              onClick={() => navigate('/send-message')}
              className="group flex items-center gap-2 text-white font-semibold text-base hover:text-tech-yellow transition-colors"
            >
              <ArrowRight className="w-5 h-5 text-tech-yellow transition-transform group-hover:translate-x-1" />
              <span className="border-b-2 border-white group-hover:border-tech-yellow transition-colors">
                Start a Project
              </span>
            </button>
            
            <button 
              onClick={() => navigate('/my-projects')}
              className="group flex items-center gap-2 text-white font-semibold text-base hover:text-tech-yellow transition-colors"
            >
              <ArrowRight className="w-5 h-5 text-tech-yellow transition-transform group-hover:translate-x-1" />
              <span className="border-b-2 border-white group-hover:border-tech-yellow transition-colors">
                View My Work
              </span>
            </button>
          </div>

          {/* Stats Row with Counting Animation */}
          <div className="flex items-center gap-8 mt-12 pt-8 border-t border-white/10 animate-fade-in" style={{ animationDelay: '0.8s' }}>
            <div>
              <span className="block text-3xl md:text-4xl font-bold text-white">
                {yearsCount}+
              </span>
              <span className="text-white/50 text-xs uppercase tracking-wider">Years Experience</span>
            </div>
            <div className="w-px h-12 bg-white/20" />
            <div>
              <span className="block text-3xl md:text-4xl font-bold text-white">
                {projectsCount}+
              </span>
              <span className="text-white/50 text-xs uppercase tracking-wider">Projects Completed</span>
            </div>
            <div className="w-px h-12 bg-white/20 hidden sm:block" />
            <div className="hidden sm:block">
              <span className="block text-3xl md:text-4xl font-bold text-white">
                {satisfactionCount}%
              </span>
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
