import React from 'react';
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";
import { FaWhatsapp, FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";
import { useParallax } from "@/hooks/useParallax";
import { useScrollZoom } from "@/hooks/useScrollZoom";

const HeroSection = () => {
  const navigate = useNavigate();
  
  const roles = ['Software Developer', 'Graphics Designer', 'Online Services Provider'];
  const typedRole = useTypingAnimation(roles, 80, 40, 2000);
  const parallaxOffset = useParallax(0.3);
  const zoomScale = useScrollZoom({ startScale: 1.15, endScale: 1, speed: 0.0003 });

  const socialLinks = [
    { name: 'WhatsApp', icon: FaWhatsapp, href: 'https://wa.me/254757033657', color: 'bg-[#25D366]', hoverColor: 'hover:bg-[#1da851]' },
    { name: 'Facebook', icon: FaFacebookF, href: 'https://www.facebook.com/share/1GGrTYQqWE/', color: 'bg-[#1877F2]', hoverColor: 'hover:bg-[#0d65d9]' },
    { name: 'Instagram', icon: FaInstagram, href: 'https://www.instagram.com/officialahim11.ke', color: 'bg-gradient-to-br from-[#833AB4] via-[#E4405F] to-[#FCAF45]', hoverColor: 'hover:opacity-90' },
    { name: 'X', icon: FaXTwitter, href: 'https://x.com/ibrahim11_tech', color: 'bg-black ring-1 ring-white/40', hoverColor: 'hover:bg-zinc-800' },
    { name: 'LinkedIn', icon: FaLinkedinIn, href: 'https://www.linkedin.com/in/ibrah-k-tech-aa6866258', color: 'bg-[#0A66C2]', hoverColor: 'hover:bg-[#084d94]' },
    { name: 'TikTok', icon: FaTiktok, href: 'https://www.tiktok.com/@ibkdigitaltech', color: 'bg-black ring-1 ring-white/40', hoverColor: 'hover:bg-zinc-800' },
  ];

  const serviceTags = [
    { label: 'Web Development', route: '/service/personal-brand-website', color: 'bg-tech-blue' },
    { label: 'Mobile Apps', route: '/service/mobile-app-development', color: 'bg-tech-red' },
    { label: 'Graphics Design', route: '/service/business-logo-branding', color: 'bg-tech-yellow text-tech-navy' },
    { label: 'Online Services', route: '/service/online-it-services', color: 'bg-tech-navy border border-white/20' },
  ];

  return (
    <section id="home" className="h-screen relative overflow-hidden">
      {/* Background Image with Zoom Effect */}
      <div 
        className="absolute inset-0 transition-transform duration-300 ease-out will-change-transform"
        style={{ transform: `scale(${zoomScale})` }}
      >
        <img 
          src="/lovable-uploads/ibrahim-portrait-hero.jpg" 
          alt="K. Ibrahim - Founder of iBk Digital Tech"
          className="w-full h-full object-cover object-top"
          style={{ transform: `translateY(${parallaxOffset}px)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
      </div>

      {/* Main Content Container */}
      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10 h-full">
        <div className="h-full flex flex-col justify-between pt-28 md:pt-32 pb-6 md:pb-10">
          
          {/* Top Content - Identity */}
          <div className="w-full max-w-2xl space-y-2 md:space-y-3 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight font-poppins leading-[1.1]">
              Hi, I'm
              <span className="block text-tech-yellow mt-1">K. IBRAHIM</span>
            </h1>
            
            <div className="flex flex-wrap items-center gap-x-3 text-base md:text-lg text-white/90 font-nunito">
              <span className="text-tech-yellow font-medium">{typedRole}</span>
              <span className="animate-pulse text-tech-yellow">|</span>
              <span>5+ Years Experience</span>
            </div>
            
            <p className="text-sm md:text-base text-white/70 font-nunito">
              Founder of <span className="text-tech-orange font-medium">iBk Digital Tech</span>
            </p>
          </div>

          {/* Bottom Content - Description, Tags, CTA */}
          <div className="w-full max-w-2xl space-y-4 md:space-y-5">
            {/* Description & Location */}
            <div className="space-y-2 animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <p className="text-sm md:text-base text-white/80 leading-relaxed font-nunito max-w-xl">
                I help businesses, start-ups, brands, organizations establish a strong digital presence with modern web solutions and creative designs while providing 24/7 Tech support.
              </p>
              
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-tech-yellow flex-shrink-0" />
                <span className="text-xs md:text-sm text-white/60 font-nunito">Based in Kenya, Working Worldwide</span>
              </div>
            </div>

            {/* Service Tags */}
            <div className="flex flex-wrap gap-2 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              {serviceTags.map((tag) => (
                <button 
                  key={tag.label}
                  onClick={() => navigate(tag.route)}
                  className={`px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-medium text-white ${tag.color} hover:opacity-90 transition-all duration-300 hover:-translate-y-0.5 shadow-md`}
                >
                  {tag.label}
                </button>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 animate-fade-in" style={{ animationDelay: '0.5s' }}>
              <Button 
                onClick={() => navigate('/send-message')}
                className="bg-tech-yellow text-tech-navy hover:bg-tech-yellow/90 font-bold py-5 px-8 md:py-6 md:px-10 text-sm md:text-base font-poppins shadow-xl transition-all duration-300 hover:-translate-y-0.5 group"
              >
                Let's Work Together
                <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5 transition-transform group-hover:translate-x-1" />
              </Button>
              
              <button 
                onClick={() => navigate('/my-projects')}
                className="text-white font-medium hover:text-tech-yellow transition-colors underline underline-offset-4 decoration-2 text-sm md:text-base"
              >
                View My Projects
              </button>
            </div>
          </div>

          {/* Social Links - Positioned at bottom */}
          <div className="w-full max-w-2xl animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <p className="text-white/50 text-xs font-medium uppercase tracking-wider mb-2">Connect with me</p>
            <div className="flex flex-wrap gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-xl ${social.color} ${social.hoverColor} text-white transition-all duration-300 hover:scale-110 shadow-lg`}
                  aria-label={social.name}
                >
                  <social.icon className="w-4 h-4 md:w-5 md:h-5" />
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
