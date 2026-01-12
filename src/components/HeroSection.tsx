import React from 'react';
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { MapPin, ArrowRight, MessageCircle, X } from "lucide-react";
import { FaWhatsapp, FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";

const HeroSection = () => {
  const navigate = useNavigate();
  const [showSocials, setShowSocials] = React.useState(false);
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

          {/* Spacer - Reduced gap */}
          <div className="flex-1 min-h-[20px] md:min-h-[30px] max-h-[60px] md:max-h-[80px]"></div>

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

              {/* Connect With Me Tab */}
              <div className="relative animate-fade-in" style={{ animationDelay: '0.7s' }}>
                <button
                  onClick={() => setShowSocials(!showSocials)}
                  className="flex items-center gap-2 px-5 py-3 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold hover:bg-white/20 transition-all duration-300 group"
                >
                  <MessageCircle className="w-5 h-5 text-tech-yellow" />
                  <span>Connect With Me</span>
                  <div className={`transition-transform duration-300 ${showSocials ? 'rotate-180' : ''}`}>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>

                {/* Social Links Popup */}
                <div 
                  className={`absolute bottom-full left-0 mb-3 transition-all duration-300 ease-out ${
                    showSocials 
                      ? 'opacity-100 translate-y-0 pointer-events-auto' 
                      : 'opacity-0 translate-y-4 pointer-events-none'
                  }`}
                >
                  <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-4 shadow-2xl">
                    {/* Close button */}
                    <button
                      onClick={() => setShowSocials(false)}
                      className="absolute top-2 right-2 text-white/60 hover:text-white transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    
                    <p className="text-white/70 text-sm font-medium mb-3">Follow me on:</p>
                    
                    <div className="flex flex-wrap gap-2">
                      {socialLinks.map((social, index) => (
                        <a
                          key={social.name}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`flex items-center gap-2 px-3 py-2 ${social.color} ${social.hoverColor} text-white font-medium text-sm transition-all duration-300 hover:scale-105 shadow-lg`}
                          style={{
                            transitionDelay: showSocials ? `${index * 50}ms` : '0ms',
                            transform: showSocials ? 'translateY(0)' : 'translateY(10px)',
                            opacity: showSocials ? 1 : 0,
                          }}
                          aria-label={social.name}
                        >
                          <social.icon className="w-4 h-4" />
                          <span>{social.name}</span>
                        </a>
                      ))}
                    </div>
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