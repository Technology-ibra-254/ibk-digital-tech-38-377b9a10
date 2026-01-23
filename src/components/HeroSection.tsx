import * as React from 'react';
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { MapPin, ArrowRight, ChevronDown, Play } from "lucide-react";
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
    <section id="home" className="min-h-screen relative overflow-hidden bg-tech-navy">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="/lovable-uploads/ibrahim-portrait-hero.jpg" 
          alt="K. Ibrahim - Founder of iBk Digital Tech"
          className="w-full h-full object-cover object-center"
        />
        {/* Professional dark overlay - solid, no blur */}
        <div className="absolute inset-0 bg-gradient-to-r from-tech-navy via-tech-navy/95 to-tech-navy/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-tech-navy via-transparent to-tech-navy/40" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-tech-yellow/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-tech-yellow/5 rounded-full blur-3xl" />
      
      {/* Main Content */}
      <div className="container mx-auto px-6 md:px-8 lg:px-16 relative z-10 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full py-20">
          
          {/* Left Content */}
          <div className="space-y-8">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-tech-navy border border-tech-yellow/30 px-4 py-2 rounded-full animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <span className="w-2 h-2 bg-tech-yellow rounded-full animate-pulse" />
              <span className="text-tech-yellow text-sm font-medium">Available for Projects</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
                Creative
                <span className="block text-tech-yellow">Digital Solutions</span>
                <span className="block text-white/90">That Drive Results</span>
              </h1>
            </div>

            {/* Role with typing effect */}
            <div className="flex items-center gap-4 animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="w-16 h-1 bg-tech-yellow" />
              <span className="text-white text-lg md:text-xl font-medium">
                {typedRole}
                <span className="text-tech-yellow ml-1">|</span>
              </span>
            </div>

            {/* Description */}
            <p className="text-white/70 text-lg md:text-xl leading-relaxed max-w-xl animate-fade-in" style={{ animationDelay: '0.4s' }}>
              I'm <span className="text-white font-semibold">K. Ibrahim</span>, founder of iBk Digital Tech. 
              I craft stunning websites, mobile apps, and digital solutions that elevate your brand 
              and drive real business results.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap items-center gap-8 animate-fade-in" style={{ animationDelay: '0.5s' }}>
              <div className="text-center">
                <span className="block text-4xl md:text-5xl font-bold text-white">5+</span>
                <span className="text-white/50 text-sm uppercase tracking-wider">Years Experience</span>
              </div>
              <div className="w-px h-12 bg-white/20 hidden sm:block" />
              <div className="text-center">
                <span className="block text-4xl md:text-5xl font-bold text-white">100+</span>
                <span className="text-white/50 text-sm uppercase tracking-wider">Projects Done</span>
              </div>
              <div className="w-px h-12 bg-white/20 hidden sm:block" />
              <div className="text-center">
                <span className="block text-4xl md:text-5xl font-bold text-white">50+</span>
                <span className="text-white/50 text-sm uppercase tracking-wider">Happy Clients</span>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-2 text-white/60 animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <MapPin className="w-5 h-5 text-tech-yellow" />
              <span className="text-base">Based in Kenya • Working Worldwide</span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4 animate-fade-in" style={{ animationDelay: '0.7s' }}>
              <Button 
                onClick={() => navigate('/send-message')}
                size="lg"
                className="bg-tech-yellow text-tech-navy hover:bg-tech-yellow/90 font-bold py-7 px-10 text-base uppercase tracking-wide transition-all duration-300 group shadow-lg shadow-tech-yellow/20"
              >
                Start a Project
                <ArrowRight className="ml-3 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
              
              <Button 
                onClick={() => navigate('/my-projects')}
                variant="outline"
                size="lg"
                className="bg-transparent text-white hover:text-tech-navy hover:bg-white font-bold py-7 px-10 text-base uppercase tracking-wide transition-all duration-300 border-2 border-white"
              >
                <Play className="mr-2 w-5 h-5" />
                View Work
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-6 pt-4 animate-fade-in" style={{ animationDelay: '0.8s' }}>
              <span className="text-white/40 text-sm uppercase tracking-wider">Follow Me</span>
              <div className="w-8 h-px bg-white/20" />
              <div className="flex items-center gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-white/60 ${social.color} transition-all duration-300 hover:scale-110`}
                    aria-label={social.name}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Content - Decorative Frame (Hidden on smaller screens, visible on lg+) */}
          <div className="hidden lg:flex justify-center items-center animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <div className="relative">
              {/* Decorative frame */}
              <div className="absolute -inset-4 border-2 border-tech-yellow/30 rounded-lg" />
              <div className="absolute -inset-8 border border-white/10 rounded-lg" />
              
              {/* Floating accent elements */}
              <div className="absolute -top-6 -right-6 w-12 h-12 bg-tech-yellow rounded-lg flex items-center justify-center">
                <span className="text-tech-navy font-bold text-xl">5+</span>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-tech-navy border border-white/20 px-4 py-2 rounded-lg">
                <span className="text-white text-sm font-medium">iBk Digital Tech</span>
              </div>
              
              {/* Content card */}
              <div className="bg-tech-navy/80 border border-white/10 p-8 rounded-lg space-y-6 w-80">
                <div className="space-y-2">
                  <h3 className="text-white text-xl font-bold">Let's Work Together</h3>
                  <p className="text-white/60 text-sm">Transform your ideas into digital reality</p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-tech-yellow/20 rounded-full flex items-center justify-center">
                      <span className="text-tech-yellow text-lg">✓</span>
                    </div>
                    <span className="text-white/80 text-sm">Custom Web Development</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-tech-yellow/20 rounded-full flex items-center justify-center">
                      <span className="text-tech-yellow text-lg">✓</span>
                    </div>
                    <span className="text-white/80 text-sm">Mobile App Solutions</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-tech-yellow/20 rounded-full flex items-center justify-center">
                      <span className="text-tech-yellow text-lg">✓</span>
                    </div>
                    <span className="text-white/80 text-sm">Brand Identity Design</span>
                  </div>
                </div>

                <Button 
                  onClick={() => navigate('/services')}
                  variant="ghost"
                  className="w-full text-tech-yellow hover:text-tech-navy hover:bg-tech-yellow font-semibold py-3 border border-tech-yellow/50 transition-all duration-300"
                >
                  Explore Services
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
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
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </button>

      {/* Bottom Accent Line */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-tech-yellow to-transparent" />
    </section>
  );
};

export default HeroSection;
