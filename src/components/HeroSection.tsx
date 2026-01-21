import * as React from 'react';
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { MapPin, ArrowRight, ChevronDown } from "lucide-react";
import { FaWhatsapp, FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok, FaCode, FaPaintBrush, FaGlobe } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";

const HeroSection = () => {
  const navigate = useNavigate();
  
  const roles = ['Software Developer', 'Graphics Designer', 'Online Services Provider'];
  const typedRole = useTypingAnimation(roles, 80, 40, 2000);

  const socialLinks = [
    { name: 'WhatsApp', icon: FaWhatsapp, href: 'https://wa.me/254757033657', color: 'text-green-500' },
    { name: 'Facebook', icon: FaFacebookF, href: 'https://www.facebook.com/share/1GGrTYQqWE/', color: 'text-blue-600' },
    { name: 'Instagram', icon: FaInstagram, href: 'https://www.instagram.com/officialahim11.ke', color: 'text-pink-500' },
    { name: 'X', icon: FaXTwitter, href: 'https://x.com/ibrahim11_tech', color: 'text-white' },
    { name: 'LinkedIn', icon: FaLinkedinIn, href: 'https://www.linkedin.com/in/ibrah-k-tech-aa6866258', color: 'text-blue-400' },
    { name: 'TikTok', icon: FaTiktok, href: 'https://www.tiktok.com/@ibkdigitaltech', color: 'text-white' },
  ];

  const services = [
    { 
      label: 'Web Development', 
      icon: FaCode, 
      bgColor: 'bg-tech-blue', 
      textColor: 'text-white',
      path: '/service/personal-brand-website',
      description: 'Modern responsive websites & web apps'
    },
    { 
      label: 'Graphics Design', 
      icon: FaPaintBrush, 
      bgColor: 'bg-tech-yellow', 
      textColor: 'text-black',
      path: '/service/business-logo-branding',
      description: 'Logos, branding & visual identity'
    },
    { 
      label: 'Online Services', 
      icon: FaGlobe, 
      bgColor: 'bg-tech-red', 
      textColor: 'text-white',
      path: '/service/online-it-services',
      description: 'Streaming, domains & digital solutions'
    },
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
        {/* Professional gradient overlay - more visible on top */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      </div>
      
      {/* Main Content */}
      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10 min-h-screen">
        <div className="min-h-screen flex flex-col justify-center py-24 md:py-28">
          
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 animate-fade-in">
              
              {/* Hello and Welcome - Separate Lines */}
              <div className="space-y-1">
                <h2 className="text-tech-yellow text-2xl md:text-3xl lg:text-4xl font-bold">
                  Hello
                </h2>
                <p className="text-tech-yellow text-lg md:text-xl lg:text-2xl font-bold">
                  Welcome to my portfolio
                </p>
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

              {/* Social Links - Colored */}
              <div className="flex items-center gap-4 pt-6">
                <span className="text-white/30 text-xs uppercase tracking-wider">Connect</span>
                <span className="w-8 h-px bg-white/20" />
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${social.color} transition-all duration-300 hover:scale-125`}
                    aria-label={social.name}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Right Side - Services Grid */}
            <div className="lg:col-span-5 hidden lg:block">
              <div className="space-y-4">
                <h3 className="text-white/60 text-sm uppercase tracking-widest mb-4">What I Do</h3>
                <div className="grid grid-cols-1 gap-4">
                  {services.map((service, index) => (
                    <button
                      key={service.label}
                      onClick={() => navigate(service.path)}
                      className={`group p-5 ${service.bgColor} border-none transition-all duration-300 text-left hover:scale-[1.02] hover:shadow-xl`}
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="flex items-start gap-4">
                        <service.icon className={`w-8 h-8 ${service.textColor} transition-transform group-hover:scale-110`} />
                        <div className="flex-1">
                          <span className={`${service.textColor} text-lg font-bold block`}>{service.label}</span>
                          <p className={`${service.textColor}/80 text-sm mt-1`}>{service.description}</p>
                        </div>
                        <ArrowRight className={`w-5 h-5 ${service.textColor}/50 transition-all group-hover:${service.textColor} group-hover:translate-x-1`} />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Services Row */}
          <div className="lg:hidden flex flex-wrap gap-2 mt-8 animate-fade-in">
            {services.map((service) => (
              <button
                key={service.label}
                onClick={() => navigate(service.path)}
                className={`flex items-center gap-2 px-4 py-3 ${service.bgColor} ${service.textColor} text-xs font-bold hover:scale-105 transition-all`}
              >
                <service.icon className="w-4 h-4" />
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

      {/* Bottom Decorative Line - Only visible in light mode */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent dark:hidden" />
    </section>
  );
};

export default HeroSection;
