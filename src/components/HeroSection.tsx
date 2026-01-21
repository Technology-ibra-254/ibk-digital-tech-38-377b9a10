import * as React from 'react';
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { MapPin, ArrowRight, ChevronDown, Code, Palette, Headphones, Globe } from "lucide-react";
import { FaWhatsapp, FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";

const HeroSection = () => {
  const navigate = useNavigate();
  
  const roles = ['Software Developer', 'Graphics Designer', 'Online Services Provider'];
  const typedRole = useTypingAnimation(roles, 80, 40, 2000);

  const socialLinks = [
    { name: 'WhatsApp', icon: FaWhatsapp, href: 'https://wa.me/254757033657', color: 'hover:text-green-500' },
    { name: 'Facebook', icon: FaFacebookF, href: 'https://www.facebook.com/share/1GGrTYQqWE/', color: 'hover:text-blue-500' },
    { name: 'Instagram', icon: FaInstagram, href: 'https://www.instagram.com/officialahim11.ke', color: 'hover:text-pink-500' },
    { name: 'X', icon: FaXTwitter, href: 'https://x.com/ibrahim11_tech', color: 'hover:text-white' },
    { name: 'LinkedIn', icon: FaLinkedinIn, href: 'https://www.linkedin.com/in/ibrah-k-tech-aa6866258', color: 'hover:text-blue-400' },
    { name: 'TikTok', icon: FaTiktok, href: 'https://www.tiktok.com/@ibkdigitaltech', color: 'hover:text-white' },
  ];

  const services = [
    { label: 'Web Development', icon: Code, color: 'text-tech-blue', path: '/service/personal-brand-website' },
    { label: 'Graphics Design', icon: Palette, color: 'text-tech-yellow', path: '/service/business-logo-branding' },
    { label: 'Tech Support', icon: Headphones, color: 'text-tech-red', path: '/service/online-it-services' },
    { label: 'Online Services', icon: Globe, color: 'text-green-400', path: '/service/online-it-services' },
  ];

  const scrollToNext = () => {
    const nextSection = document.getElementById('services');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen relative overflow-hidden bg-black">
      {/* Background Image with Ken Burns Effect */}
      <div className="absolute inset-0 animate-ken-burns origin-center will-change-transform">
        <img 
          src="/lovable-uploads/ibrahim-portrait-hero.jpg" 
          alt="K. Ibrahim - Founder of iBk Digital Tech"
          className="w-full h-full object-cover object-center"
        />
        {/* Professional gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-tech-red via-tech-yellow to-tech-blue" />
      
      {/* Main Content */}
      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10 min-h-screen">
        <div className="min-h-screen flex flex-col justify-center py-24 md:py-28">
          
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 animate-fade-in">
              
              {/* Welcome Badge */}
              <div className="inline-flex items-center gap-3">
                <span className="w-12 h-px bg-tech-red" />
                <span className="text-tech-red text-xs font-semibold uppercase tracking-[0.2em]">
                  Hello, welcome to my portfolio
                </span>
              </div>

              {/* Name Section */}
              <div className="space-y-2">
                <p className="text-white/60 text-lg md:text-xl font-light tracking-wide">
                  I'm
                </p>
                <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white tracking-tight leading-[0.9]">
                  K. Ibrahim
                </h1>
                <div className="flex items-center gap-2 pt-2">
                  <span className="w-3 h-3 bg-tech-yellow rounded-full" />
                  <span className="text-tech-yellow font-semibold text-lg md:text-xl lg:text-2xl">
                    {typedRole}
                  </span>
                  <span className="animate-pulse text-tech-yellow text-2xl">|</span>
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-6 py-4 border-l-2 border-tech-blue pl-4">
                <div>
                  <span className="text-3xl md:text-4xl font-bold text-white">5+</span>
                  <p className="text-white/50 text-xs uppercase tracking-wider">Years Exp.</p>
                </div>
                <div className="w-px h-10 bg-white/20" />
                <div>
                  <span className="text-tech-yellow font-bold text-sm">Founder</span>
                  <p className="text-white text-sm font-medium">iBk Digital Tech</p>
                </div>
              </div>

              {/* Description */}
              <p className="text-white/50 text-base md:text-lg leading-relaxed max-w-lg">
                I help businesses, start-ups, brands, organizations establish a strong digital presence with modern web solutions and creative designs while providing 24/7 Tech support.
              </p>
              
              {/* Location */}
              <div className="flex items-center gap-2 text-white/40">
                <MapPin className="w-4 h-4 text-tech-red" />
                <span className="text-sm tracking-wide">Based in Kenya, Working Worldwide</span>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Button 
                  onClick={() => navigate('/send-message')}
                  className="bg-tech-red hover:bg-tech-red/90 text-white font-bold py-6 px-8 text-base transition-all duration-300 group rounded-none"
                >
                  Get in Touch
                  <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Button>
                
                <Button 
                  onClick={() => navigate('/my-projects')}
                  variant="outline"
                  className="border-2 border-white/30 text-white hover:bg-white hover:text-black dark:border-white/30 dark:text-white dark:hover:bg-white dark:hover:text-black font-bold py-6 px-8 text-base transition-all duration-300 rounded-none bg-transparent"
                >
                  View Projects
                </Button>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-4 pt-6">
                <span className="text-white/30 text-xs uppercase tracking-wider">Connect</span>
                <span className="w-8 h-px bg-white/20" />
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-white/40 transition-all duration-300 hover:scale-125 ${social.color}`}
                    aria-label={social.name}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Right Side - Services Grid */}
            <div className="lg:col-span-5 hidden lg:block">
              <div className="grid grid-cols-2 gap-3">
                {services.map((service, index) => (
                  <button
                    key={service.label}
                    onClick={() => navigate(service.path)}
                    className="group p-5 bg-tech-navy border border-white/10 hover:border-white/30 transition-all duration-300 text-left"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <service.icon className={`w-6 h-6 ${service.color} mb-3 transition-transform group-hover:scale-110`} />
                    <span className="text-white text-sm font-medium block">{service.label}</span>
                    <ArrowRight className="w-4 h-4 text-white/30 mt-2 transition-all group-hover:text-white group-hover:translate-x-1" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Services Row */}
          <div className="lg:hidden flex flex-wrap gap-2 mt-8 animate-fade-in">
            {services.map((service) => (
              <button
                key={service.label}
                onClick={() => navigate(service.path)}
                className="flex items-center gap-2 px-3 py-2 bg-tech-navy border border-white/10 text-white/70 text-xs font-medium hover:bg-tech-navy/80 transition-all"
              >
                <service.icon className={`w-3.5 h-3.5 ${service.color}`} />
                {service.label}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <button 
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/30 hover:text-white transition-colors"
        aria-label="Scroll to next section"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </button>

      {/* Bottom Decorative Line */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </section>
  );
};

export default HeroSection;
