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
    { name: 'WhatsApp', icon: FaWhatsapp, href: 'https://wa.me/254757033657', color: 'text-green-500' },
    { name: 'Facebook', icon: FaFacebookF, href: 'https://www.facebook.com/share/1GGrTYQqWE/', color: 'text-blue-600' },
    { name: 'Instagram', icon: FaInstagram, href: 'https://www.instagram.com/officialahim11.ke', color: 'text-pink-500' },
    { name: 'X', icon: FaXTwitter, href: 'https://x.com/ibrahim11_tech', color: 'text-white' },
    { name: 'LinkedIn', icon: FaLinkedinIn, href: 'https://www.linkedin.com/in/ibrah-k-tech-aa6866258', color: 'text-blue-400' },
    { name: 'TikTok', icon: FaTiktok, href: 'https://www.tiktok.com/@ibkdigitaltech', color: 'text-white' },
  ];

  const scrollToNext = () => {
    const nextSection = document.getElementById('services');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen relative overflow-hidden bg-black">
      {/* Background Image with Ken Burns Effect */}
      <div className="absolute inset-0 animate-ken-burns origin-center will-change-transform">
        <img 
          src="/lovable-uploads/ibrahim-portrait-hero.jpg" 
          alt="K. Ibrahim - Founder of iBk Digital Tech"
          className="w-full h-full object-cover object-center"
        />
        {/* Reduced darkness at top, stronger at bottom */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
      </div>

      {/* Vertical Side Bar - Left (Desktop) - Larger Icons */}
      <div className="absolute left-0 top-0 bottom-0 w-16 md:w-20 hidden lg:flex flex-col items-center justify-between py-8 z-20">
        <div className="w-px h-20 bg-gradient-to-b from-transparent via-white/30 to-white/10" />
        <div className="flex flex-col items-center gap-6 animate-fade-in" style={{ animationDelay: '0.9s' }}>
          {socialLinks.slice(0, 4).map((social, index) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${social.color} transition-all duration-300 hover:scale-125 opacity-70 hover:opacity-100`}
              aria-label={social.name}
              style={{ animationDelay: `${1 + index * 0.1}s` }}
            >
              <social.icon className="w-7 h-7" />
            </a>
          ))}
        </div>
        <div className="w-px h-20 bg-gradient-to-t from-transparent via-white/30 to-white/10" />
      </div>
      
      {/* Main Content */}
      <div className="container mx-auto px-6 md:px-8 lg:px-24 relative z-10 h-screen flex flex-col">
        
        {/* Top Spacer for Header */}
        <div className="h-24 flex-shrink-0" />
        
        {/* Main Content - Compact spacing */}
        <div className="flex-1 flex flex-col justify-start">
          <div className="max-w-2xl space-y-4">
            
            {/* Welcome & Name Section - Staggered animations */}
            <div className="space-y-4">
              <p className="text-tech-yellow text-lg md:text-xl font-medium animate-fade-in" style={{ animationDelay: '0.1s' }}>
                Welcome to my portfolio
              </p>
              <div className="space-y-2 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                <p className="text-white/60 text-lg md:text-xl font-light">I'm</p>
                <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white tracking-tight leading-[0.9]">
                  K. IBRAHIM
                </h1>
              </div>
              <div className="flex items-center gap-3 pt-2 animate-fade-in" style={{ animationDelay: '0.3s' }}>
                <div className="w-12 h-[2px] bg-tech-yellow" />
                <span className="text-white/90 font-light text-lg md:text-xl">
                  {typedRole}
                  <span className="animate-pulse text-tech-yellow ml-1">|</span>
                </span>
              </div>
              
              {/* Stats Row - tighter spacing */}
              <div className="flex items-center gap-5 pt-2 animate-fade-in" style={{ animationDelay: '0.4s' }}>
                <div className="flex items-center gap-2">
                  <span className="text-2xl md:text-3xl font-bold text-white">5+</span>
                  <span className="text-white/40 text-xs uppercase tracking-wider">Years Exp.</span>
                </div>
                <div className="w-px h-5 bg-white/20" />
                <div className="flex items-center gap-2">
                  <span className="text-white font-semibold text-sm">Founder</span>
                  <span className="text-tech-yellow text-sm font-medium">iBk Digital Tech</span>
                </div>
              </div>
            </div>

            {/* Description - Updated */}
            <p className="text-white/50 text-base md:text-lg leading-relaxed max-w-lg animate-fade-in" style={{ animationDelay: '0.5s' }}>
              Crafting stunning websites, mobile apps, and digital solutions that elevate your brand 
              and drive real business results.
            </p>
            
            {/* Location */}
            <div className="flex items-center gap-2 text-white/40 animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <MapPin className="w-4 h-4" />
              <span className="text-sm">Based in Kenya • Working Worldwide</span>
            </div>

            {/* CTA Buttons - reduced top padding */}
            <div className="flex flex-wrap items-center gap-4 pt-2 animate-fade-in" style={{ animationDelay: '0.7s' }}>
              <Button 
                onClick={() => navigate('/send-message')}
                className="bg-white text-black hover:bg-white/90 font-semibold py-6 px-10 text-sm uppercase tracking-wider transition-all duration-300 group"
              >
                Start a Project
                <ArrowRight className="ml-3 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
              
              <Button 
                onClick={() => navigate('/my-projects')}
                variant="ghost"
                className="text-white hover:text-white hover:bg-white/10 font-semibold py-6 px-8 text-sm uppercase tracking-wider transition-all duration-300 border border-white/20 hover:border-white/40"
              >
                View Work
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Spacer for Social/Scroll */}
        <div className="h-24 md:h-28 flex-shrink-0" />
        
      </div>

      {/* Mobile Social Links - Left Aligned - Larger Icons */}
      <div className="lg:hidden absolute bottom-20 left-6 z-10 flex items-center gap-4 animate-fade-in" style={{ animationDelay: '0.8s' }}>
        <span className="text-white/40 text-[10px] uppercase tracking-wider">Connect</span>
        <span className="w-4 h-px bg-white/20" />
        {socialLinks.map((social) => (
          <a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${social.color} transition-all duration-300 hover:scale-125 ${social.name === 'X' || social.name === 'TikTok' ? 'ring-1 ring-white/30 rounded-full p-1' : ''}`}
            aria-label={social.name}
          >
            <social.icon className="w-7 h-7" />
          </a>
        ))}
      </div>

      {/* Scroll Indicator */}
      <button 
        onClick={scrollToNext}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-white/30 hover:text-white transition-colors"
        aria-label="Scroll to next section"
      >
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </button>

      {/* Bottom Line */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
};

export default HeroSection;