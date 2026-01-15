import React from 'react';
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";
import { FaWhatsapp, FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";

const HeroSection = () => {
  const navigate = useNavigate();
  
  const roles = ['Software Developer', 'Graphics Designer', 'Online Services Provider'];
  const typedRole = useTypingAnimation(roles, 80, 40, 2000);

  const handleViewProjects = () => {
    navigate('/my-projects');
  };

  const handleHireMe = () => {
    navigate('/send-message');
  };

  const socialLinks = [
    { 
      name: 'WhatsApp', 
      icon: FaWhatsapp, 
      href: 'https://wa.me/254757033657', 
      color: 'bg-[#25D366]',
      hoverColor: 'hover:bg-[#1da851]'
    },
    { 
      name: 'Facebook', 
      icon: FaFacebookF, 
      href: 'https://www.facebook.com/share/1GGrTYQqWE/', 
      color: 'bg-[#1877F2]',
      hoverColor: 'hover:bg-[#0d65d9]'
    },
    { 
      name: 'Instagram', 
      icon: FaInstagram, 
      href: 'https://www.instagram.com/officialahim11.ke', 
      color: 'bg-gradient-to-br from-[#833AB4] via-[#E4405F] to-[#FCAF45]',
      hoverColor: 'hover:opacity-90'
    },
    { 
      name: 'X', 
      icon: FaXTwitter, 
      href: 'https://x.com/ibrahim11_tech', 
      color: 'bg-black',
      hoverColor: 'hover:bg-zinc-800'
    },
    { 
      name: 'LinkedIn', 
      icon: FaLinkedinIn, 
      href: 'https://www.linkedin.com/in/ibrah-k-tech-aa6866258', 
      color: 'bg-[#0A66C2]',
      hoverColor: 'hover:bg-[#084d94]'
    },
    { 
      name: 'TikTok', 
      icon: FaTiktok, 
      href: 'https://www.tiktok.com/@ibkdigitaltech', 
      color: 'bg-black',
      hoverColor: 'hover:bg-zinc-800'
    },
  ];

  return (
    <section id="home" className="min-h-screen relative overflow-hidden">
      
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="/lovable-uploads/ibrahim-portrait-hero.jpg" 
          alt="K. Ibrahim - Founder of iBk Digital Tech"
          className="w-full h-full object-cover object-top"
        />
        {/* Dark overlay for text visibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/75 to-black/30"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="min-h-screen flex flex-col justify-center py-20 md:py-28">
          
          <div className="w-full max-w-2xl space-y-6 md:space-y-8">
            
            {/* Name & Title */}
            <div className="text-left animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <p className="text-sm md:text-base text-tech-yellow font-medium font-nunito mb-2 tracking-wider uppercase">
                Welcome to my portfolio
              </p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight font-poppins leading-[1.1]">
                Hi, I'm
                <span className="block text-tech-yellow mt-1">K. IBRAHIM</span>
              </h1>
            </div>

            {/* Role & Experience */}
            <div className="text-left animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <p className="text-lg md:text-xl text-white/90 font-medium font-nunito">
                <span className="text-tech-yellow">{typedRole}</span>
                <span className="animate-pulse text-tech-yellow">|</span>
              </p>
              <p className="text-base md:text-lg text-white/70 font-nunito mt-1">
                5+ Years Experience • Founder of <span className="text-tech-orange font-medium">iBk Digital Tech</span>
              </p>
            </div>

            {/* Description */}
            <p className="text-base md:text-lg text-white/80 leading-relaxed font-nunito max-w-xl animate-fade-in" style={{ animationDelay: '0.3s' }}>
              I help businesses, start-ups, brands, organizations establish a strong digital presence with modern web solutions and creative designs while providing 24/7 Tech support.
            </p>

            {/* Location */}
            <div className="flex items-center gap-2 animate-fade-in" style={{ animationDelay: '0.35s' }}>
              <MapPin className="w-4 h-4 text-tech-yellow" />
              <span className="text-sm text-white/70 font-nunito">Based in Kenya, Working Worldwide</span>
            </div>

            {/* Services Tags */}
            <div className="flex flex-wrap gap-2 md:gap-3 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <button 
                onClick={() => navigate('/service/personal-brand-website')}
                className="px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm font-medium bg-tech-blue text-white hover:bg-tech-blue/90 transition-all duration-300 hover:translate-y-[-2px] shadow-md"
              >
                Web Development
              </button>
              <button 
                onClick={() => navigate('/service/mobile-app-development')}
                className="px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm font-medium bg-tech-red text-white hover:bg-tech-red/90 transition-all duration-300 hover:translate-y-[-2px] shadow-md"
              >
                Mobile Apps
              </button>
              <button 
                onClick={() => navigate('/service/business-logo-branding')}
                className="px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm font-medium bg-tech-yellow text-tech-navy hover:bg-tech-yellow/90 transition-all duration-300 hover:translate-y-[-2px] shadow-md"
              >
                Graphics Design
              </button>
              <button 
                onClick={() => navigate('/service/online-it-services')}
                className="px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm font-medium bg-tech-navy text-white hover:bg-tech-navy/90 transition-all duration-300 hover:translate-y-[-2px] shadow-md border border-white/20"
              >
                Online Services
              </button>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-start gap-3 md:gap-4 animate-fade-in" style={{ animationDelay: '0.5s' }}>
              <Button 
                onClick={handleHireMe}
                className="bg-tech-yellow text-tech-navy hover:bg-tech-yellow/90 font-bold py-5 md:py-6 px-8 md:px-10 transition-all duration-300 hover:translate-y-[-2px] text-sm md:text-lg font-poppins shadow-xl group"
              >
                Let's Work Together
                <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5 transition-transform group-hover:translate-x-1" />
              </Button>
              
              <button 
                onClick={handleViewProjects}
                className="text-white font-medium hover:text-tech-yellow transition-colors underline underline-offset-4 decoration-2 text-sm md:text-base py-2"
              >
                View My Projects
              </button>
            </div>

            {/* Social Links */}
            <div className="animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <p className="text-white/60 text-xs md:text-sm font-medium mb-2">Connect with me:</p>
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
      </div>

    </section>
  );
};

export default HeroSection;