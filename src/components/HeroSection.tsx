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

  const serviceTags = [
    { label: 'Web Development', route: '/service/personal-brand-website' },
    { label: 'Mobile Apps', route: '/service/mobile-app-development' },
    { label: 'Graphics Design', route: '/service/business-logo-branding' },
    { label: 'Online Services', route: '/service/online-it-services' },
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
        <div className="min-h-screen flex flex-col justify-between pt-28 md:pt-36 pb-8 md:pb-12">
          
          {/* Top Section - Identity */}
          <div className="w-full max-w-2xl animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <p className="text-white/60 text-sm uppercase tracking-widest mb-4">Founder of iBk Digital Tech</p>
            
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight font-poppins leading-[0.95]">
              K. Ibrahim
            </h1>
            
            <div className="mt-4 text-xl md:text-2xl text-white/80 font-light">
              {typedRole}<span className="animate-pulse">|</span>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="w-full max-w-xl space-y-8">
            {/* Description */}
            <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <p className="text-base md:text-lg text-white/70 leading-relaxed font-nunito">
                I help businesses establish a strong digital presence with modern web solutions, creative designs, and 24/7 tech support.
              </p>
              
              <div className="flex items-center gap-2 mt-4">
                <MapPin className="w-4 h-4 text-white/50" />
                <span className="text-sm text-white/50">Kenya • Worldwide</span>
              </div>
            </div>

            {/* Service Tags */}
            <div className="flex flex-wrap gap-2 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              {serviceTags.map((tag) => (
                <button 
                  key={tag.label}
                  onClick={() => navigate(tag.route)}
                  className="px-4 py-2 text-sm text-white/80 border border-white/20 hover:bg-white hover:text-black transition-all duration-300"
                >
                  {tag.label}
                </button>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 animate-fade-in" style={{ animationDelay: '0.5s' }}>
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
            <div className="flex items-center gap-4 pt-4 animate-fade-in" style={{ animationDelay: '0.6s' }}>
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
