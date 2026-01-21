import * as React from 'react';
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { MapPin, ArrowRight, ChevronDown } from "lucide-react";
import { FaWhatsapp, FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";

const HeroSection = () => {
  const navigate = useNavigate();
  
  const roles = ['Software Developer', 'Graphics Designer', 'Online Services Provider'];
  const typedRole = useTypingAnimation(roles, 80, 40, 2000);

  const socialLinks = [
    { name: 'WhatsApp', icon: FaWhatsapp, href: 'https://wa.me/254757033657', color: 'hover:bg-green-500' },
    { name: 'Facebook', icon: FaFacebookF, href: 'https://www.facebook.com/share/1GGrTYQqWE/', color: 'hover:bg-blue-600' },
    { name: 'Instagram', icon: FaInstagram, href: 'https://www.instagram.com/officialahim11.ke', color: 'hover:bg-pink-500' },
    { name: 'X', icon: FaXTwitter, href: 'https://x.com/ibrahim11_tech', color: 'hover:bg-gray-700' },
    { name: 'LinkedIn', icon: FaLinkedinIn, href: 'https://www.linkedin.com/in/ibrah-k-tech-aa6866258', color: 'hover:bg-blue-700' },
    { name: 'TikTok', icon: FaTiktok, href: 'https://www.tiktok.com/@ibkdigitaltech', color: 'hover:bg-gray-800' },
  ];

  const scrollToNext = () => {
    const nextSection = document.getElementById('services');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen relative overflow-hidden">
      {/* Background Image with Ken Burns Effect */}
      <div className="absolute inset-0 animate-ken-burns origin-center will-change-transform">
        <img 
          src="/lovable-uploads/ibrahim-portrait-hero.jpg" 
          alt="K. Ibrahim - Founder of iBk Digital Tech"
          className="w-full h-full object-cover object-center"
        />
        {/* Gradient overlay - darker on left for text, lighter on right to show face */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10 min-h-screen">
        <div className="min-h-screen flex flex-col pt-24 md:pt-28">
          
          {/* Welcome Badge - Near Header - No glassmorphism */}
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-tech-navy border border-white/10 rounded-full">
              <span className="w-2 h-2 bg-tech-red rounded-full animate-pulse" />
              <span className="text-white text-xs font-medium uppercase tracking-wider">Welcome to my portfolio</span>
            </div>
          </div>

          {/* Hero Content - Shifted down */}
          <div className="w-full max-w-2xl space-y-4 md:space-y-5 animate-fade-in mt-10 md:mt-14 mb-auto pb-24 md:pb-32">

            {/* Quick Service Tabs */}
            <div className="flex flex-wrap gap-2 pb-2">
              <button 
                onClick={() => navigate('/services')}
                className="px-3 py-1.5 text-xs font-medium bg-tech-blue/20 text-tech-blue border border-tech-blue/30 rounded-full hover:bg-tech-blue hover:text-white transition-all duration-300"
              >
                Web Development
              </button>
              <button 
                onClick={() => navigate('/services')}
                className="px-3 py-1.5 text-xs font-medium bg-tech-yellow/20 text-tech-yellow border border-tech-yellow/30 rounded-full hover:bg-tech-yellow hover:text-black transition-all duration-300"
              >
                Graphics Design
              </button>
              <button 
                onClick={() => navigate('/services')}
                className="px-3 py-1.5 text-xs font-medium bg-tech-red/20 text-tech-red border border-tech-red/30 rounded-full hover:bg-tech-red hover:text-white transition-all duration-300"
              >
                Tech Support
              </button>
              <button 
                onClick={() => navigate('/services')}
                className="px-3 py-1.5 text-xs font-medium bg-green-500/20 text-green-400 border border-green-500/30 rounded-full hover:bg-green-500 hover:text-white transition-all duration-300"
              >
                Online Services
              </button>
            </div>
            
            {/* Name Section */}
            <div className="space-y-1">
              <p className="text-white/70 text-base md:text-lg font-light">
                I'm
              </p>
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight leading-[0.95]">
                K. Ibrahim
              </h1>
            </div>
            
            {/* Role with typing animation */}
            <div className="flex items-center gap-3 text-lg md:text-xl lg:text-2xl">
              <span className="text-tech-yellow font-medium">{typedRole}</span>
              <span className="animate-pulse text-tech-yellow">|</span>
            </div>
            
            {/* Stats Row - No glassmorphism */}
            <div className="flex flex-wrap items-center gap-3 md:gap-4 py-2">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-tech-navy rounded-lg border border-white/10">
                <span className="text-tech-blue font-bold text-sm">5+</span>
                <span className="text-white/70 text-xs">Years Experience</span>
              </div>
              <div className="h-4 w-px bg-white/20 hidden md:block" />
              <div className="flex items-center gap-2 px-3 py-1.5 bg-tech-navy rounded-lg border border-white/10">
                <span className="text-tech-yellow font-bold text-xs">Founder of</span>
                <span className="text-white text-xs font-medium">iBk Digital Tech</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-white/60 text-sm md:text-base leading-relaxed max-w-xl">
              I help businesses, start-ups, brands, organizations establish a strong digital presence with modern web solutions and creative designs while providing 24/7 Tech support.
            </p>
            
            {/* Location */}
            <div className="flex items-center gap-2 text-white/50">
              <MapPin className="w-4 h-4 text-tech-red" />
              <span className="text-xs md:text-sm">Based in Kenya, Working Worldwide</span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <Button 
                onClick={() => navigate('/send-message')}
                className="bg-tech-red hover:bg-tech-red/90 text-white font-semibold py-5 md:py-6 px-6 md:px-8 text-sm md:text-base transition-all duration-300 group shadow-lg shadow-tech-red/20"
              >
                Get in Touch
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
              
              <Button 
                onClick={() => navigate('/my-projects')}
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 hover:border-white/50 font-medium py-5 md:py-6 px-6 md:px-8 text-sm md:text-base transition-all duration-300"
              >
                View Projects
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-2 pt-4">
              <span className="text-white/40 text-xs mr-2 hidden md:block">Follow me:</span>
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-9 h-9 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 text-white/60 hover:text-white hover:border-transparent transition-all duration-300 hover:scale-110 ${social.color}`}
                  aria-label={social.name}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <button 
        onClick={scrollToNext}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-white/40 hover:text-white transition-colors animate-bounce"
        aria-label="Scroll to next section"
      >
        <span className="text-xs tracking-wider hidden md:block">Scroll</span>
        <ChevronDown className="w-5 h-5" />
      </button>
    </section>
  );
};

export default HeroSection;
