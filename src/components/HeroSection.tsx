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
      
      {/* Background Image with Gradient Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/lovable-uploads/ibi-digital-tech-hero.jpg)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-black/75 to-black/85"></div>
      </div>

      {/* Decorative accent shapes */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-tech-yellow/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-tech-blue/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="min-h-screen flex items-center py-20 md:py-24">
          
          <div className="w-full max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
              
              {/* Portrait - Left side */}
              <div className="order-1 flex-shrink-0 animate-fade-in" style={{ animationDelay: '0.1s' }}>
                <div className="relative">
                  {/* Decorative frame */}
                  <div className="absolute -inset-4 border-2 border-tech-yellow/30 -z-10"></div>
                  <div className="absolute -inset-8 border border-tech-navy/10 -z-20"></div>
                  
                  {/* Portrait image */}
                  <div className="w-64 h-80 sm:w-72 sm:h-96 lg:w-80 lg:h-[28rem] overflow-hidden bg-gradient-to-b from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800">
                    <img 
                      src="/lovable-uploads/ibrahim-portrait-hero.png" 
                      alt="K. Ibrahim - Founder of iBk Digital Tech"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  
                  {/* Floating badge */}
                  <div className="absolute -bottom-4 -right-4 bg-tech-navy text-white px-6 py-3 shadow-xl">
                    <span className="text-sm font-semibold tracking-wide">5+ Years Experience</span>
                  </div>
                </div>
              </div>

              {/* Content - Right side */}
              <div className="order-2 flex-1 space-y-8 text-center lg:text-left">
                
                {/* Eyebrow text */}
                <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
                  <span className="inline-block px-4 py-2 bg-white/10 text-tech-yellow text-sm font-semibold tracking-wider uppercase">
                    Freelance Developer & Designer
                  </span>
                </div>
                
                {/* Main heading - Name emphasized */}
                <div className="space-y-4 animate-fade-in" style={{ animationDelay: '0.3s' }}>
                  <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight font-poppins leading-[1.1]">
                    Hi, I'm
                    <span className="block text-tech-yellow mt-2">K. IBRAHIM</span>
                  </h1>
                  <p className="text-lg md:text-xl text-white/80 font-medium font-nunito">
                    Founder of <span className="text-tech-orange">iBk Digital Tech</span>
                  </p>
                </div>

                {/* Description */}
                <p className="text-base md:text-lg text-white/70 leading-relaxed font-nunito max-w-xl mx-auto lg:mx-0 animate-fade-in" style={{ animationDelay: '0.4s' }}>
                  Freelance Software Developer, Graphics Designer & Online Services Provider. I help businesses, start-ups, brands, organizations establish a strong digital presence with modern web solutions and creative designs while providing 24/7 Tech support.
                </p>

                {/* Location */}
                <div className="flex items-center justify-center lg:justify-start gap-2 animate-fade-in" style={{ animationDelay: '0.45s' }}>
                  <MapPin className="w-5 h-5 text-tech-yellow" />
                  <span className="text-sm text-white/70 font-nunito">Based in Kenya, Working Worldwide</span>
                </div>

                {/* Services Tags */}
                <div className="flex flex-wrap justify-center lg:justify-start gap-3 animate-fade-in" style={{ animationDelay: '0.5s' }}>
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
                    className="px-4 py-2 text-sm font-medium bg-tech-navy text-white hover:bg-tech-navy/90 transition-all duration-300 hover:translate-y-[-2px] shadow-md"
                  >
                    Online Services
                  </button>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4 animate-fade-in" style={{ animationDelay: '0.6s' }}>
                  <Button 
                    onClick={handleHireMe}
                    className="bg-tech-navy text-white hover:bg-tech-navy/90 font-bold py-6 px-10 transition-all duration-300 hover:translate-y-[-2px] text-base md:text-lg font-poppins shadow-xl group"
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
                <div className="flex items-center justify-center lg:justify-start gap-4 pt-4 animate-fade-in" style={{ animationDelay: '0.7s' }}>
                  <span className="text-sm text-white/60 font-nunito">Follow me:</span>
                  <div className="flex items-center gap-1">
                    <a 
                      href="https://wa.me/254757033657" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-10 h-10 flex items-center justify-center text-green-600 hover:text-green-500 transition-all duration-300 hover:scale-110"
                      aria-label="WhatsApp"
                    >
                      <FaWhatsapp className="w-5 h-5" />
                    </a>
                    <a 
                      href="https://www.facebook.com/share/1GGrTYQqWE/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-10 h-10 flex items-center justify-center text-blue-600 hover:text-blue-500 transition-all duration-300 hover:scale-110"
                      aria-label="Facebook"
                    >
                      <FaFacebookF className="w-5 h-5" />
                    </a>
                    <a 
                      href="https://www.instagram.com/officialahim11.ke?igsh=MXdhNjZ2aWNtdW5jYQ==" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-10 h-10 flex items-center justify-center text-pink-600 hover:text-pink-500 transition-all duration-300 hover:scale-110"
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
                      className="w-10 h-10 flex items-center justify-center text-blue-700 hover:text-blue-600 transition-all duration-300 hover:scale-110"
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
      </div>

      {/* Bottom border accent */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-tech-blue via-tech-yellow to-tech-red"></div>
    </section>
  );
};

export default HeroSection;