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
        <div className="min-h-screen flex flex-col justify-between pt-24 md:pt-28 pb-12 md:pb-16">
          
          {/* Top Section - Name & Title near header */}
          <div className="w-full max-w-3xl">
            <div className="text-left animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight font-poppins leading-[1.1]">
                Hi, I'm
                <span className="block text-tech-yellow mt-2">K. IBRAHIM</span>
              </h1>
              <p className="text-lg md:text-xl text-white/90 font-medium font-nunito mt-4 h-8">
                <span className="text-tech-yellow">{typedRole}</span>
                <span className="animate-pulse text-tech-yellow">|</span>
                <span className="ml-2">5+ Years Experience</span>
              </p>
              <p className="text-base md:text-lg text-white/80 font-nunito mt-2">
                Founder of <span className="text-tech-orange">iBk Digital Tech</span>
              </p>
            </div>
          </div>

          {/* Vertical Decorative Line Connecting Sections */}
          <div className="flex-1 flex items-center justify-start pl-1 md:pl-2">
            <div className="relative h-full min-h-[100px] md:min-h-[120px] flex flex-col items-center">
              {/* Top dot */}
              <div className="w-3 h-3 rounded-full bg-tech-yellow shadow-lg shadow-tech-yellow/50"></div>
              {/* Animated vertical line */}
              <div className="flex-1 w-0.5 bg-gradient-to-b from-tech-yellow via-tech-orange to-tech-red relative overflow-hidden">
                <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-white/60 to-transparent animate-pulse"></div>
              </div>
              {/* Bottom dot */}
              <div className="w-3 h-3 rounded-full bg-tech-red shadow-lg shadow-tech-red/50"></div>
            </div>
          </div>

          {/* Bottom Section - Content */}
          <div className="w-full max-w-3xl">
            <div className="space-y-6 text-left">

              {/* Description */}
              <p className="text-base md:text-lg text-white/80 leading-relaxed font-nunito max-w-xl animate-fade-in" style={{ animationDelay: '0.4s' }}>
                I help businesses, start-ups, brands, organizations establish a strong digital presence with modern web solutions and creative designs while providing 24/7 Tech support.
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