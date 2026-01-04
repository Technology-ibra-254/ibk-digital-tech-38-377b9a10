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
    <section id="home" className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-background dark:via-background dark:to-background">
      
      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }}></div>

      {/* Decorative accent shapes */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-tech-yellow/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-tech-blue/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="min-h-screen flex items-center py-20 md:py-24">
          
          <div className="w-full max-w-7xl mx-auto">
            {/* Name & Title - Above everything */}
            <div className="mb-8 lg:mb-12 text-left animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground tracking-tight font-poppins leading-[1.1]">
                Hi, I'm
                <span className="block text-tech-yellow mt-2">K. IBRAHIM</span>
              </h1>
              <p className="text-lg md:text-xl text-tech-navy dark:text-white/80 font-medium font-nunito mt-4">
                Founder of <span className="text-tech-orange">iBk Digital Tech</span>
              </p>
            </div>

            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
              
              {/* Portrait - Left side - Clean professional look */}
              <div className="order-1 flex-shrink-0 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                <div className="relative group">
                  {/* Subtle glow effect */}
                  <div className="absolute -inset-1 bg-gradient-to-br from-tech-yellow/20 via-tech-blue/10 to-tech-navy/20 blur-xl opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
                  
                  {/* Portrait container with border accent */}
                  <div className="relative">
                    {/* Top accent bar */}
                    <div className="absolute -top-2 left-4 right-4 h-1 bg-gradient-to-r from-tech-yellow via-tech-orange to-tech-red"></div>
                    
                    {/* Portrait image */}
                    <div className="relative w-72 sm:w-80 lg:w-96 overflow-hidden bg-tech-navy/5 dark:bg-tech-navy/20">
                      <img 
                        src="/lovable-uploads/ibrahim-portrait-hero.jpg" 
                        alt="K. Ibrahim - Founder of iBk Digital Tech"
                        className="w-full h-auto object-cover"
                      />
                    </div>
                    
                    {/* Bottom accent with badge */}
                    <div className="absolute -bottom-2 left-4 right-4 h-1 bg-gradient-to-r from-tech-red via-tech-orange to-tech-yellow"></div>
                    
                    {/* Experience badge */}
                    <div className="absolute bottom-6 -right-3 bg-tech-navy text-white px-5 py-3 shadow-xl">
                      <span className="text-sm font-bold tracking-wide">5+ Years Experience</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content - Right side */}
              <div className="order-2 flex-1 space-y-8 text-left">

                {/* Eyebrow text */}
                <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
                  <span className="inline-block px-4 py-2 bg-tech-navy/10 dark:bg-tech-navy/30 text-tech-navy dark:text-tech-yellow text-sm font-semibold tracking-wider uppercase">
                    Freelance Developer & Designer
                  </span>
                </div>

                {/* Description */}
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-nunito max-w-xl animate-fade-in" style={{ animationDelay: '0.4s' }}>
                  Freelance Software Developer, Graphics Designer & Online Services Provider. I help businesses, start-ups, brands, organizations establish a strong digital presence with modern web solutions and creative designs while providing 24/7 Tech support.
                </p>

                {/* Location */}
                <div className="flex items-center justify-start gap-2 animate-fade-in" style={{ animationDelay: '0.45s' }}>
                  <MapPin className="w-5 h-5 text-tech-yellow" />
                  <span className="text-sm text-muted-foreground font-nunito">Based in Kenya, Working Worldwide</span>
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
                    className="px-4 py-2 text-sm font-medium bg-tech-navy text-white hover:bg-tech-navy/90 transition-all duration-300 hover:translate-y-[-2px] shadow-md"
                  >
                    Online Services
                  </button>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row items-start gap-4 pt-4 animate-fade-in" style={{ animationDelay: '0.6s' }}>
                  <Button 
                    onClick={handleHireMe}
                    className="bg-tech-navy text-white hover:bg-tech-navy/90 font-bold py-6 px-10 transition-all duration-300 hover:translate-y-[-2px] text-base md:text-lg font-poppins shadow-xl group"
                  >
                    Let's Work Together
                    <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                  
                  <button 
                    onClick={handleViewProjects}
                    className="text-tech-navy dark:text-white font-medium hover:text-tech-yellow transition-colors underline underline-offset-4 decoration-2"
                  >
                    View My Projects
                  </button>
                </div>

                {/* Social Links */}
                <div className="flex items-center justify-start gap-4 pt-4 animate-fade-in" style={{ animationDelay: '0.7s' }}>
                  <span className="text-sm text-muted-foreground font-nunito">Follow me:</span>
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
                      className="w-10 h-10 flex items-center justify-center text-foreground hover:text-muted-foreground transition-all duration-300 hover:scale-110"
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
                      className="w-10 h-10 flex items-center justify-center text-foreground hover:text-muted-foreground transition-all duration-300 hover:scale-110"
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

    </section>
  );
};

export default HeroSection;