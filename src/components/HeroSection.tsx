import * as React from 'react';
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { MapPin, ArrowRight, ChevronDown } from "lucide-react";
import { FaWhatsapp, FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";

const HeroSection = () => {
  const navigate = useNavigate();
  
  const roles = ['Software Developer', 'Graphics Designer', 'Online Services Provider'];
  const typedRole = useTypingAnimation(roles, 80, 40, 2000);

  const socialLinks = [
    { name: 'WhatsApp', icon: FaWhatsapp, href: 'https://wa.me/254757033657', color: 'hover:text-green-500' },
    { name: 'Facebook', icon: FaFacebookF, href: 'https://www.facebook.com/share/1GGrTYQqWE/', color: 'hover:text-blue-600' },
    { name: 'Instagram', icon: FaInstagram, href: 'https://www.instagram.com/officialahim11.ke', color: 'hover:text-pink-500' },
    { name: 'X', icon: FaXTwitter, href: 'https://x.com/ibrahim11_tech', color: 'hover:text-white' },
    { name: 'LinkedIn', icon: FaLinkedinIn, href: 'https://www.linkedin.com/in/ibrah-k-tech-aa6866258', color: 'hover:text-blue-400' },
    { name: 'TikTok', icon: FaTiktok, href: 'https://www.tiktok.com/@ibkdigitaltech', color: 'hover:text-white' },
  ];

  const scrollToNext = () => {
    const nextSection = document.getElementById('services');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen relative overflow-hidden bg-black">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="/lovable-uploads/ibrahim-portrait-hero.jpg" 
          alt="K. Ibrahim - Founder of iBk Digital Tech"
          className="w-full h-full object-cover object-center"
        />
        {/* Professional dark overlay - lighter at top to show face */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
      </div>
      
      {/* Main Content */}
      <div className="container mx-auto px-6 md:px-8 lg:px-16 relative z-10 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full py-20">
          
          {/* Left Content */}
          <div className="space-y-6">
            
            {/* Pre-heading */}
            <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <span className="text-tech-yellow text-sm md:text-base font-bold uppercase tracking-[0.2em]">
                Welcome to iBk Digital Tech
              </span>
            </div>

            {/* Main Heading */}
            <div className="space-y-2 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1]">
                Creative
                <span className="block text-tech-yellow">Digital Solutions</span>
                <span className="block text-white/90">That Drive Results</span>
              </h1>
            </div>

            {/* Role with typing effect */}
            <div className="flex items-center gap-4 animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="w-12 h-[3px] bg-tech-yellow" />
              <span className="text-white text-base md:text-lg font-semibold tracking-wide">
                {typedRole}
                <span className="text-tech-yellow ml-1 animate-pulse">|</span>
              </span>
            </div>

            {/* Description */}
            <p className="text-white/80 text-base md:text-lg leading-relaxed max-w-lg animate-fade-in" style={{ animationDelay: '0.4s' }}>
              I'm <span className="text-white font-bold">K. Ibrahim</span>, founder of iBk Digital Tech. 
              I craft stunning websites, mobile apps, and digital solutions that elevate your brand 
              and drive real business results.
            </p>

            {/* Location */}
            <div className="flex items-center gap-3 text-white/70 animate-fade-in" style={{ animationDelay: '0.5s' }}>
              <MapPin className="w-5 h-5 text-tech-yellow" />
              <span className="text-sm font-medium">Based in Kenya • Working Worldwide</span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2 animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <Button 
                onClick={() => navigate('/send-message')}
                size="lg"
                className="bg-tech-yellow text-tech-navy hover:bg-white font-bold py-6 px-8 text-sm uppercase tracking-wider transition-all duration-300 group"
              >
                Start a Project
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
              
              <Button 
                onClick={() => navigate('/my-projects')}
                variant="outline"
                size="lg"
                className="bg-transparent text-white hover:text-tech-navy hover:bg-white font-bold py-6 px-8 text-sm uppercase tracking-wider transition-all duration-300 border-2 border-white/80 hover:border-white"
              >
                View Work
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-5 pt-4 animate-fade-in" style={{ animationDelay: '0.7s' }}>
              <span className="text-white/50 text-xs font-semibold uppercase tracking-widest">Connect</span>
              <div className="w-6 h-px bg-white/30" />
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-9 h-9 flex items-center justify-center border border-white/20 text-white/70 ${social.color} transition-all duration-300 hover:border-white/50 hover:scale-105`}
                    aria-label={social.name}
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Content - Services Preview */}
          <div className="hidden lg:block animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <div className="relative">
              {/* Main Card */}
              <div className="bg-tech-navy border-2 border-white/10 p-8 space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-1 bg-tech-yellow" />
                    <span className="text-tech-yellow text-xs font-bold uppercase tracking-widest">What I Do</span>
                  </div>
                  <h3 className="text-white text-2xl font-bold">Let's Work Together</h3>
                  <p className="text-white/60 text-sm leading-relaxed">Transform your ideas into powerful digital solutions that deliver real results.</p>
                </div>
                
                <div className="space-y-4 pt-2">
                  <div className="flex items-center gap-4 p-3 bg-white/5 border border-white/10 transition-all duration-300 hover:bg-white/10">
                    <div className="w-3 h-3 bg-tech-yellow" />
                    <span className="text-white font-medium text-sm">Custom Web Development</span>
                  </div>
                  <div className="flex items-center gap-4 p-3 bg-white/5 border border-white/10 transition-all duration-300 hover:bg-white/10">
                    <div className="w-3 h-3 bg-tech-yellow" />
                    <span className="text-white font-medium text-sm">Mobile App Solutions</span>
                  </div>
                  <div className="flex items-center gap-4 p-3 bg-white/5 border border-white/10 transition-all duration-300 hover:bg-white/10">
                    <div className="w-3 h-3 bg-tech-yellow" />
                    <span className="text-white font-medium text-sm">Brand Identity Design</span>
                  </div>
                </div>

                <Button 
                  onClick={() => navigate('/services')}
                  className="w-full bg-tech-yellow text-tech-navy hover:bg-white font-bold py-5 text-sm uppercase tracking-wider transition-all duration-300"
                >
                  Explore Services
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-tech-yellow flex items-center justify-center">
                <span className="text-tech-navy font-bold text-xl">5+</span>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-tech-navy border-2 border-tech-yellow px-5 py-2">
                <span className="text-white text-sm font-bold">iBk Digital Tech</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button 
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/50 hover:text-tech-yellow transition-colors group"
        aria-label="Scroll to next section"
      >
        <span className="text-xs font-semibold uppercase tracking-widest">Scroll</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </button>

    </section>
  );
};

export default HeroSection;
