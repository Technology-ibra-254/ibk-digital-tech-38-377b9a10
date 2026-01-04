import React from 'react';
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";
import { FaWhatsapp, FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const HeroSection = () => {
  const navigate = useNavigate();

  const handleViewProjects = () => {
    navigate('/my-projects');
  };

  const handleHireMe = () => {
    navigate('/send-message');
  };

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
        <div className="absolute inset-0 bg-gradient-to-r from-tech-navy/95 via-tech-navy/80 to-tech-navy/40"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-tech-navy/90 via-transparent to-tech-navy/30"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="min-h-screen flex items-center py-20 md:py-24">
          
          <div className="w-full max-w-3xl">
            {/* Name & Title */}
            <div className="mb-6 text-left animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight font-poppins leading-[1.1]">
                Hi, I'm
                <span className="block text-tech-yellow mt-2">K. IBRAHIM</span>
              </h1>
              <p className="text-lg md:text-xl text-white/90 font-medium font-nunito mt-4">
                Founder of <span className="text-tech-orange">iBk Digital Tech</span>
              </p>
            </div>

            {/* Experience badge */}
            <div className="inline-block bg-tech-yellow text-tech-navy px-5 py-2 mb-8 animate-fade-in" style={{ animationDelay: '0.15s' }}>
              <span className="text-sm font-bold tracking-wide">5+ Years Experience</span>
            </div>

            {/* Content */}
            <div className="space-y-6 text-left">

              {/* Eyebrow text */}
              <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
                <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm text-white text-sm font-semibold tracking-wider uppercase">
                  Freelance Developer & Designer
                </span>
              </div>

              {/* Description */}
              <p className="text-base md:text-lg text-white/80 leading-relaxed font-nunito max-w-xl animate-fade-in" style={{ animationDelay: '0.4s' }}>
                Freelance Software Developer, Graphics Designer & Online Services Provider. I help businesses, start-ups, brands, organizations establish a strong digital presence with modern web solutions and creative designs while providing 24/7 Tech support.
              </p>

              {/* Location */}
              <div className="flex items-center justify-start gap-2 animate-fade-in" style={{ animationDelay: '0.45s' }}>
                <MapPin className="w-5 h-5 text-tech-yellow" />
                <span className="text-sm text-white/70 font-nunito">Based in Kenya, Working Worldwide</span>
              </div>

              {/* Services Tags */}
              <div className="flex flex-wrap justify-start gap-3 animate-fade-in" style={{ animationDelay: '0.5s' }}>
                <button 
                  onClick={() => navigate('/service/personal-brand-website')}
                  className="px-4 py-2 text-sm font-medium bg-tech-blue text-white hover:bg-tech-blue/90 transition-all duration-300 hover:translate-y-[-2px] shadow-md"
                >
                  Web Development
                </button>
                <button 
                  onClick={() => navigate('/service/mobile-app-development')}
                  className="px-4 py-2 text-sm font-medium bg-tech-red text-white hover:bg-tech-red/90 transition-all duration-300 hover:translate-y-[-2px] shadow-md"
                >
                  Mobile Apps
                </button>
                <button 
                  onClick={() => navigate('/service/business-logo-branding')}
                  className="px-4 py-2 text-sm font-medium bg-tech-yellow text-tech-navy hover:bg-tech-yellow/90 transition-all duration-300 hover:translate-y-[-2px] shadow-md"
                >
                  Graphics Design
                </button>
                <button 
                  onClick={() => navigate('/service/online-it-services')}
                  className="px-4 py-2 text-sm font-medium bg-white/20 text-white border border-white/30 hover:bg-white/30 transition-all duration-300 hover:translate-y-[-2px] shadow-md"
                >
                  Online Services
                </button>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-start gap-4 pt-4 animate-fade-in" style={{ animationDelay: '0.6s' }}>
                <Button 
                  onClick={handleHireMe}
                  className="bg-tech-yellow text-tech-navy hover:bg-tech-yellow/90 font-bold py-6 px-10 transition-all duration-300 hover:translate-y-[-2px] text-base md:text-lg font-poppins shadow-xl group"
                >
                  Let's Work Together
                  <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Button>
                
                <button 
                  onClick={handleViewProjects}
                  className="text-white font-medium hover:text-tech-yellow transition-colors underline underline-offset-4 decoration-2"
                >
                  View My Projects
                </button>
              </div>

              {/* Social Links */}
              <div className="flex items-center justify-start gap-4 pt-4 animate-fade-in" style={{ animationDelay: '0.7s' }}>
                <span className="text-sm text-white/70 font-nunito">Follow me:</span>
                <div className="flex items-center gap-1">
                  <a 
                    href="https://wa.me/254757033657" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center text-green-400 hover:text-green-300 transition-all duration-300 hover:scale-110"
                    aria-label="WhatsApp"
                  >
                    <FaWhatsapp className="w-5 h-5" />
                  </a>
                  <a 
                    href="https://www.facebook.com/share/1GGrTYQqWE/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center text-blue-400 hover:text-blue-300 transition-all duration-300 hover:scale-110"
                    aria-label="Facebook"
                  >
                    <FaFacebookF className="w-5 h-5" />
                  </a>
                  <a 
                    href="https://www.instagram.com/officialahim11.ke?igsh=MXdhNjZ2aWNtdW5jYQ==" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center text-pink-400 hover:text-pink-300 transition-all duration-300 hover:scale-110"
                    aria-label="Instagram"
                  >
                    <FaInstagram className="w-5 h-5" />
                  </a>
                  <a 
                    href="https://x.com/ibrahim11_tech" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center text-white hover:text-white/70 transition-all duration-300 hover:scale-110"
                    aria-label="X (Twitter)"
                  >
                    <FaXTwitter className="w-5 h-5" />
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/ibrah-k-tech-aa6866258?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center text-blue-400 hover:text-blue-300 transition-all duration-300 hover:scale-110"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedinIn className="w-5 h-5" />
                  </a>
                  <a 
                    href="https://www.tiktok.com/@ibkdigitaltech?_r=1&_t=ZM-92jjN0JfzrQ" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center text-white hover:text-white/70 transition-all duration-300 hover:scale-110"
                    aria-label="TikTok"
                  >
                    <FaTiktok className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default HeroSection;