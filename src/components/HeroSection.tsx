import * as React from 'react';
import { useNavigate } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";
import { useCountingAnimation } from "@/hooks/useCountingAnimation";
import companyHero from "@/assets/ibk-company-hero.jpg";

const HeroSection = () => {
  const navigate = useNavigate();
  
  const roles = ['Web Development', 'Mobile Apps', 'Brand Identity', 'Digital Services'];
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
    <section id="home" className="min-h-screen relative overflow-hidden bg-tech-navy">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,193,7,0.04)_0%,transparent_40%,rgba(33,150,243,0.04)_100%)]" />
      
      {/* Main Content - Two Column Layout */}
      <div className="container mx-auto px-6 md:px-8 lg:px-16 relative z-10 min-h-screen flex items-center pt-20 md:pt-24">
        <div className="w-full grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          
          {/* Left Column - Text Content */}
          <div className="order-2 lg:order-1">
            
            {/* Company Badge */}
            <div className="mb-5 hero-zoom-in" style={{ animationDelay: '0.1s' }}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-tech-yellow/10 border border-tech-yellow/30 text-tech-yellow text-xs font-bold uppercase tracking-widest rounded-full">
                <span className="w-2 h-2 rounded-full bg-tech-yellow animate-pulse" />
                iBK Digital Tech — Innovation & Technology
              </span>
            </div>

            {/* Welcome Heading */}
            <div className="mb-3 hero-zoom-in" style={{ animationDelay: '0.25s' }}>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-bold text-white leading-[1.1] tracking-tight font-poppins">
                Your Vision,
                <span className="block text-tech-yellow mt-1">My Expertise.</span>
              </h1>
            </div>

            {/* Typed Services */}
            <div className="mb-5 hero-zoom-in" style={{ animationDelay: '0.4s' }}>
              <div className="flex items-center gap-2">
                <span className="text-white/40 text-sm uppercase tracking-wider">Specializing in</span>
                <span className="text-tech-blue text-lg md:text-xl font-semibold">
                  {typedRole}
                  <span className="text-tech-yellow ml-0.5 animate-pulse">|</span>
                </span>
              </div>
            </div>

            {/* Company Description */}
            <p className="text-white/70 text-base md:text-lg leading-relaxed max-w-xl mb-5 hero-zoom-in font-nunito" style={{ animationDelay: '0.55s' }}>
              I'm <strong className="text-white">K. Ibrahim</strong>, founder of iBK Digital Tech. 
              I help businesses and individuals build powerful digital solutions — from 
              custom websites and mobile apps to professional branding and online services. 
              Let's bring your ideas to life.
            </p>

            {/* Location */}
            <div className="flex items-center gap-2 text-white/60 mb-6 hero-zoom-in" style={{ animationDelay: '0.7s' }}>
              <MapPin className="w-4 h-4 text-tech-yellow" fill="currentColor" />
              <span className="text-sm">Nairobi, Kenya • Serving Clients Worldwide</span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-8 hero-zoom-in" style={{ animationDelay: '0.85s' }}>
              <button 
                onClick={() => navigate('/send-message')}
                className="group flex items-center gap-1.5 bg-tech-yellow hover:bg-tech-yellow/90 text-tech-navy font-bold text-sm px-5 py-2.5 transition-all duration-300 hover:scale-105 shadow-lg"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              
              <button 
                onClick={() => navigate('/my-projects')}
                className="group flex items-center gap-1.5 bg-tech-red hover:bg-tech-red/90 text-white font-bold text-sm px-5 py-2.5 transition-all duration-300 hover:scale-105 shadow-lg"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              
              <button 
                onClick={scrollToNext}
                className="group flex items-center gap-1.5 bg-white/10 border border-white/20 hover:bg-white/20 text-white font-medium text-sm px-5 py-2.5 transition-all duration-300 hover:scale-105"
              >
                <span>Our Services</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            {/* Stats Row */}
            <div className="flex items-center gap-6 md:gap-8 pt-6 border-t border-white/10 hero-zoom-in" style={{ animationDelay: '1s' }}>
              <div>
                <span className="block text-2xl md:text-3xl font-bold text-white">
                  {yearsCount}+
                </span>
                <span className="text-white/50 text-xs uppercase tracking-wider">Years</span>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div>
                <span className="block text-2xl md:text-3xl font-bold text-white">
                  {projectsCount}+
                </span>
                <span className="text-white/50 text-xs uppercase tracking-wider">Projects</span>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div>
                <span className="block text-2xl md:text-3xl font-bold text-white">
                  {satisfactionCount}%
                </span>
                <span className="text-white/50 text-xs uppercase tracking-wider">Satisfaction</span>
              </div>
            </div>
          </div>

          {/* Right Column - Company Image */}
          <div className="order-1 lg:order-2 flex justify-center hero-zoom-in" style={{ animationDelay: '0.3s' }}>
            <div className="relative">
              {/* Decorative frame */}
              <div className="absolute -inset-3 md:-inset-4 border-2 border-tech-yellow/30 rounded-2xl" />
              <div className="absolute -inset-1.5 md:-inset-2 border border-tech-blue/20 rounded-xl" />
              
              {/* Main Image */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 xl:w-[420px] xl:h-[420px] rounded-xl overflow-hidden shadow-2xl">
                <img 
                  src={companyHero} 
                  alt="K. Ibrahim - Founder of iBK Digital Tech"
                  className="w-full h-full object-cover object-top"
                />
                {/* Subtle overlay for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-tech-navy/40 via-transparent to-transparent" />
              </div>

              {/* Accent corner elements */}
              <div className="absolute -top-1 -right-1 w-6 h-6 border-t-2 border-r-2 border-tech-yellow rounded-tr-lg" />
              <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-2 border-l-2 border-tech-red rounded-bl-lg" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
