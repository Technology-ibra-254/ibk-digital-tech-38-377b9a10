import * as React from 'react';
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

  const socialLinks = [
    { name: 'WhatsApp', icon: FaWhatsapp, href: 'https://wa.me/254757033657' },
    { name: 'Facebook', icon: FaFacebookF, href: 'https://www.facebook.com/share/1GGrTYQqWE/' },
    { name: 'Instagram', icon: FaInstagram, href: 'https://www.instagram.com/officialahim11.ke' },
    { name: 'X', icon: FaXTwitter, href: 'https://x.com/ibrahim11_tech' },
    { name: 'LinkedIn', icon: FaLinkedinIn, href: 'https://www.linkedin.com/in/ibrah-k-tech-aa6866258' },
    { name: 'TikTok', icon: FaTiktok, href: 'https://www.tiktok.com/@ibkdigitaltech' },
  ];

  return (
    <section id="home" className="min-h-screen relative overflow-hidden">
      {/* Background Image with Ken Burns Effect */}
      <div className="absolute inset-0 animate-ken-burns origin-center will-change-transform">
        <img 
          src="/lovable-uploads/ibrahim-portrait-hero.jpg" 
          alt="K. Ibrahim - Founder of iBk Digital Tech"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10 min-h-screen">
        <div className="min-h-screen flex flex-col justify-center pt-20 md:pt-0">
          
          {/* Hero Content */}
          <div className="w-full max-w-3xl space-y-6 animate-fade-in">
            
            {/* Welcome Text */}
            <p className="text-white/60 text-sm md:text-base uppercase tracking-[0.3em]">
              Welcome to my portfolio
            </p>
            
            {/* I'm */}
            <p className="text-white/80 text-xl md:text-2xl font-light">
              I'm
            </p>
            
            {/* Name */}
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-white tracking-tight leading-none uppercase">
              K. IBRAHIM
            </h1>
            
            {/* Role with typing animation */}
            <div className="text-2xl md:text-3xl lg:text-4xl text-white/90 font-light">
              {typedRole}<span className="animate-pulse text-white">|</span>
            </div>
            
            {/* Experience */}
            <p className="text-white/60 text-base md:text-lg tracking-wide">
              5+ Years Experience
            </p>
            
            {/* Founder */}
            <p className="text-white/50 text-xs md:text-sm uppercase tracking-[0.2em]">
              Founder of iBk Digital Tech
            </p>

            {/* Description */}
            <p className="text-white/60 text-xs md:text-sm leading-relaxed max-w-lg">
              I help businesses, start-ups, brands, organizations establish a strong digital presence with modern web solutions and creative designs while providing 24/7 Tech support.
            </p>
            
            {/* Location */}
            <p className="text-white/40 text-xs md:text-sm">
              Based in Kenya, Working Worldwide
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-6">
              <Button 
                onClick={() => navigate('/send-message')}
                className="bg-white text-black hover:bg-white/90 font-medium py-6 px-8 text-base transition-all duration-300 group"
              >
                Get in Touch
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
              
              <button 
                onClick={() => navigate('/my-projects')}
                className="text-white/70 hover:text-white text-base underline underline-offset-4 transition-colors"
              >
                View Projects
              </button>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 pt-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/40 hover:text-white transition-colors duration-300"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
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
