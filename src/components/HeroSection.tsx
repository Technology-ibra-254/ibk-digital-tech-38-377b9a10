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
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      </div>

      {/* Vertical Side Bar - Left (Desktop) */}
      <div className="absolute left-0 top-0 bottom-0 w-16 md:w-20 hidden lg:flex flex-col items-center justify-between py-8 z-20">
        <div className="w-px h-20 bg-gradient-to-b from-transparent via-white/30 to-white/10" />
        <div className="flex flex-col items-center gap-5">
          {socialLinks.slice(0, 4).map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${social.color} transition-all duration-300 hover:scale-125 opacity-70 hover:opacity-100`}
              aria-label={social.name}
            >
              <social.icon className="w-4 h-4" />
            </a>
          ))}
        </div>
        <div className="w-px h-20 bg-gradient-to-t from-transparent via-white/30 to-white/10" />
      </div>
      
      {/* Main Content */}
      <div className="container mx-auto px-6 md:px-8 lg:px-24 relative z-10 h-screen flex flex-col">
        
        {/* Top Spacer for Header */}
        <div className="h-24 md:h-28 flex-shrink-0" />
        
        {/* Main Content - Fills available space */}
        <div className="flex-1 flex flex-col justify-center">
          <div className="max-w-2xl space-y-5 animate-fade-in">
            
            {/* Welcome & Name Section */}
            <div className="space-y-3">
              <p className="text-tech-yellow text-base md:text-lg font-medium">
                Welcome to my portfolio
              </p>
              <div className="space-y-1">
                <p className="text-white/60 text-base md:text-lg font-light">I'm</p>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-[0.9]">
                  K. IBRAHIM
                </h1>
              </div>
              <div className="flex items-center gap-3 pt-1">
                <div className="w-10 h-[2px] bg-tech-yellow" />
                <span className="text-white/90 font-light text-base md:text-lg">
                  {typedRole}
                  <span className="animate-pulse text-tech-yellow ml-1">|</span>
                </span>
              </div>
              
              {/* Stats Row */}
              <div className="flex items-center gap-5 pt-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl md:text-2xl font-bold text-white">5+</span>
                  <span className="text-white/40 text-xs uppercase tracking-wider">Years Exp.</span>
                </div>
                <div className="w-px h-5 bg-white/20" />
                <div className="flex items-center gap-2">
                  <span className="text-white font-semibold text-xs">Founder</span>
                  <span className="text-tech-yellow text-xs font-medium">iBk Digital Tech</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-white/50 text-sm md:text-base leading-relaxed max-w-lg">
              Helping brands establish a powerful digital presence through modern web solutions, 
              creative design, and reliable tech support.
            </p>
            
            {/* Location */}
            <div className="flex items-center gap-2 text-white/40">
              <MapPin className="w-3.5 h-3.5" />
              <span className="text-xs">Based in Kenya • Working Worldwide</span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button 
                onClick={() => navigate('/send-message')}
                className="bg-white text-black hover:bg-white/90 font-semibold py-5 px-8 text-xs uppercase tracking-wider transition-all duration-300 group"
              >
                Start a Project
                <ArrowRight className="ml-2 w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Button>
              
              <Button 
                onClick={() => navigate('/my-projects')}
                variant="ghost"
                className="text-white hover:text-white hover:bg-white/10 font-semibold py-5 px-6 text-xs uppercase tracking-wider transition-all duration-300 border border-white/20 hover:border-white/40"
              >
                View Work
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Spacer for Social/Scroll */}
        <div className="h-28 md:h-32 flex-shrink-0" />
        
      </div>

      {/* Mobile Social Links - Left Aligned */}
      <div className="lg:hidden absolute bottom-20 left-6 z-10 flex items-center gap-3">
        <span className="text-white/40 text-[10px] uppercase tracking-wider">Connect</span>
        <span className="w-4 h-px bg-white/20" />
        {socialLinks.map((social) => (
          <a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${social.color} transition-all duration-300 hover:scale-125 ${social.name === 'X' || social.name === 'TikTok' ? 'ring-1 ring-white/30 rounded-full p-0.5' : ''}`}
            aria-label={social.name}
          >
            <social.icon className="w-4 h-4" />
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