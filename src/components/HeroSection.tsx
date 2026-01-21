import * as React from 'react';
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { MapPin, ArrowRight, Sparkles } from "lucide-react";
import { FaWhatsapp, FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";

const HeroSection = () => {
  const navigate = useNavigate();
  
  const roles = ['Software Developer', 'Graphics Designer', 'Online Services Provider'];
  const typedRole = useTypingAnimation(roles, 80, 40, 2000);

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
    <section id="home" className="min-h-screen relative overflow-hidden">
      {/* Background Image with Ken Burns Effect */}
      <div className="absolute inset-0 animate-ken-burns origin-center will-change-transform">
        <img 
          src="/lovable-uploads/ibrahim-portrait-hero.jpg" 
          alt="K. Ibrahim - Founder of iBk Digital Tech"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/75 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-32 left-8 w-1 h-32 bg-gradient-to-b from-tech-yellow to-transparent opacity-60" />
      <div className="absolute bottom-32 left-8 w-1 h-24 bg-gradient-to-t from-tech-blue to-transparent opacity-60" />

      {/* Main Content */}
      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10 min-h-screen">
        <div className="min-h-screen flex flex-col justify-between pt-28 md:pt-36 pb-8 md:pb-12">
          
          {/* Top Section - Identity */}
          <div className="w-full max-w-3xl animate-fade-in" style={{ animationDelay: '0.1s' }}>
            {/* Greeting Badge */}
            <div className="inline-flex items-center gap-2 bg-tech-navy/80 px-4 py-2 mb-6 border-l-4 border-tech-yellow">
              <Sparkles className="w-4 h-4 text-tech-yellow" />
              <span className="text-sm text-white/90 font-medium tracking-wide uppercase">Welcome to my portfolio</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white tracking-tight font-poppins leading-[0.95]">
              K. IBRAHIM
            </h1>
            
            {/* Typed Role */}
            <div className="mt-4 flex items-center gap-3">
              <div className="w-12 h-[2px] bg-tech-yellow" />
              <span className="text-xl md:text-2xl text-tech-yellow font-semibold font-poppins tracking-wide">
                {typedRole}
                <span className="animate-pulse ml-1">|</span>
              </span>
            </div>

            {/* Stats Row */}
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="text-3xl md:text-4xl font-bold text-white font-poppins">5+</span>
                <span className="text-sm text-white/60 leading-tight">Years<br/>Experience</span>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div className="flex items-center gap-2">
                <span className="text-3xl md:text-4xl font-bold text-white font-poppins">100+</span>
                <span className="text-sm text-white/60 leading-tight">Projects<br/>Delivered</span>
              </div>
              <div className="w-px h-10 bg-white/20 hidden sm:block" />
              <div className="flex items-center gap-2">
                <span className="text-3xl md:text-4xl font-bold text-white font-poppins">50+</span>
                <span className="text-sm text-white/60 leading-tight">Happy<br/>Clients</span>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="w-full max-w-3xl space-y-6">
            {/* Description Card */}
            <div className="bg-tech-navy/60 p-5 md:p-6 border-l-4 border-tech-orange animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <p className="text-base md:text-lg text-white/90 leading-relaxed font-nunito">
                Founder of <span className="text-tech-orange font-bold">iBk Digital Tech</span> — I help businesses, start-ups, and brands establish a strong digital presence with modern web solutions, creative designs, and 24/7 tech support.
              </p>
              
              <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/10">
                <MapPin className="w-4 h-4 text-tech-yellow flex-shrink-0" />
                <span className="text-sm text-white/70 font-nunito">Based in Kenya • Working Worldwide</span>
              </div>
            </div>

            {/* Service Tags */}
            <div className="flex flex-wrap gap-2 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              {serviceTags.map((tag) => (
                <button 
                  key={tag.label}
                  onClick={() => navigate(tag.route)}
                  className={`px-4 py-2.5 text-sm font-bold text-white ${tag.color} transition-all duration-300 hover:-translate-y-1 hover:shadow-lg active:scale-95`}
                >
                  {tag.label}
                </button>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 animate-fade-in" style={{ animationDelay: '0.5s' }}>
              <Button 
                onClick={() => navigate('/send-message')}
                className="bg-tech-yellow text-tech-navy hover:bg-white font-bold py-6 px-10 text-base font-poppins shadow-2xl shadow-tech-yellow/20 transition-all duration-300 hover:-translate-y-1 group"
              >
                Let's Work Together
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
              
              <Button 
                variant="outline"
                onClick={() => navigate('/my-projects')}
                className="border-2 border-white/30 bg-transparent text-white hover:bg-white hover:text-tech-navy font-bold py-6 px-8 text-base transition-all duration-300 hover:-translate-y-1"
              >
                View Projects
              </Button>
            </div>

            {/* Social Links */}
            <div className="pt-4 animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <div className="flex items-center gap-4 mb-3">
                <div className="w-8 h-[1px] bg-white/30" />
                <p className="text-white/50 text-xs font-semibold uppercase tracking-widest">Connect</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-center w-10 h-10 md:w-11 md:h-11 rounded-xl ${social.color} ${social.hoverColor} text-white transition-all duration-300 hover:scale-110 hover:-translate-y-1 shadow-lg`}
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
