import * as React from 'react';
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { MapPin, ArrowRight, ChevronDown, Code, Palette, Globe, Sparkles } from "lucide-react";
import { FaWhatsapp, FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok } from "react-icons/fa";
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
      icon: Code, 
      path: '/service/personal-brand-website',
      description: 'Custom websites & applications'
    },
    { 
      label: 'Graphics Design', 
      icon: Palette, 
      path: '/service/business-logo-branding',
      description: 'Branding & visual identity'
    },
    { 
      label: 'Online Services', 
      icon: Globe, 
      path: '/service/online-it-services',
      description: 'Digital solutions & support'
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
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      </div>

      {/* Vertical Side Bar - Left */}
      <div className="absolute left-0 top-0 bottom-0 w-16 md:w-20 hidden lg:flex flex-col items-center justify-between py-8 z-20">
        <div className="w-px h-24 bg-gradient-to-b from-transparent via-white/30 to-white/10" />
        <div className="flex flex-col items-center gap-6">
          {socialLinks.slice(0, 4).map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${social.color} transition-all duration-300 hover:scale-125 opacity-70 hover:opacity-100`}
              aria-label={social.name}
            >
              <social.icon className="w-4 h-4" />
            </a>
          ))}
        </div>
        <div className="w-px h-24 bg-gradient-to-t from-transparent via-white/30 to-white/10" />
      </div>
      
      {/* Main Content */}
      <div className="container mx-auto px-6 md:px-8 lg:px-24 relative z-10 min-h-screen">
        <div className="min-h-screen flex flex-col justify-center py-28 md:py-32">
          
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-8 animate-fade-in">
              
              {/* Tagline */}
              <div className="flex items-center gap-3">
                <Sparkles className="w-4 h-4 text-tech-yellow" />
                <span className="text-tech-yellow text-sm font-medium uppercase tracking-[0.2em]">
                  Creative Developer
                </span>
              </div>

              {/* Name Section - WordPress Style Large Typography */}
              <div className="space-y-4">
                <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[7rem] font-black text-white tracking-tighter leading-[0.85]">
                  K. Ibrahim
                </h1>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-[2px] bg-tech-yellow" />
                  <span className="text-white/90 font-light text-xl md:text-2xl">
                    {typedRole}
                    <span className="animate-pulse text-tech-yellow ml-1">|</span>
                  </span>
                </div>
              </div>

              {/* Description - Clean Editorial Style */}
              <p className="text-white/60 text-lg md:text-xl leading-relaxed max-w-xl font-light">
                Helping brands establish a powerful digital presence through modern web solutions, 
                creative design, and reliable tech support.
              </p>

              {/* Stats Row - Minimal */}
              <div className="flex items-center gap-8 py-2">
                <div className="text-center">
                  <span className="text-4xl md:text-5xl font-bold text-white">5+</span>
                  <p className="text-white/40 text-xs uppercase tracking-wider mt-1">Years</p>
                </div>
                <div className="w-px h-12 bg-white/10" />
                <div className="text-center">
                  <span className="text-4xl md:text-5xl font-bold text-white">50+</span>
                  <p className="text-white/40 text-xs uppercase tracking-wider mt-1">Projects</p>
                </div>
                <div className="w-px h-12 bg-white/10" />
                <div>
                  <span className="text-white font-semibold text-sm">Founder</span>
                  <p className="text-tech-yellow text-sm font-medium">iBk Digital Tech</p>
                </div>
              </div>
              
              {/* Location */}
              <div className="flex items-center gap-2 text-white/50">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">Based in Kenya • Working Worldwide</span>
              </div>

              {/* CTA Buttons - WordPress Style */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Button 
                  onClick={() => navigate('/send-message')}
                  className="bg-white text-black hover:bg-white/90 font-semibold py-6 px-10 text-sm uppercase tracking-wider transition-all duration-300 group"
                >
                  Start a Project
                  <ArrowRight className="ml-3 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
                
                <Button 
                  onClick={() => navigate('/my-projects')}
                  variant="ghost"
                  className="text-white hover:text-white hover:bg-white/10 font-semibold py-6 px-8 text-sm uppercase tracking-wider transition-all duration-300 border border-white/20 hover:border-white/40"
                >
                  View Work
                </Button>
              </div>
            </div>

            {/* Right Side - Services Cards */}
            <div className="lg:col-span-5 hidden lg:block">
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-8 h-[1px] bg-white/30" />
                  <h3 className="text-white/50 text-xs uppercase tracking-[0.3em]">Services</h3>
                </div>
                
                <div className="space-y-4">
                  {services.map((service, index) => (
                    <button
                      key={service.label}
                      onClick={() => navigate(service.path)}
                      className="group w-full p-6 border border-white/10 hover:border-white/30 transition-all duration-500 text-left relative overflow-hidden"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      {/* Hover Background */}
                      <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      <div className="relative flex items-center gap-5">
                        <div className="w-12 h-12 border border-white/20 flex items-center justify-center group-hover:border-white/40 transition-colors">
                          <service.icon className="w-5 h-5 text-white/70 group-hover:text-white transition-colors" />
                        </div>
                        <div className="flex-1">
                          <span className="text-white text-base font-semibold block">{service.label}</span>
                          <p className="text-white/40 text-sm mt-1">{service.description}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-white/60 transition-all group-hover:translate-x-1" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Services Row */}
          <div className="lg:hidden flex flex-wrap gap-3 mt-10 animate-fade-in">
            {services.map((service) => (
              <button
                key={service.label}
                onClick={() => navigate(service.path)}
                className="flex items-center gap-2 px-5 py-3 border border-white/15 text-white text-xs font-medium uppercase tracking-wider hover:border-white/40 hover:bg-white/5 transition-all"
              >
                <service.icon className="w-4 h-4 text-white/70" />
                {service.label}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* Mobile Social Links */}
      <div className="lg:hidden absolute bottom-24 left-1/2 -translate-x-1/2 z-10 flex items-center gap-5">
        {socialLinks.map((social) => (
          <a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${social.color} transition-all duration-300 hover:scale-125 ${social.name === 'X' || social.name === 'TikTok' ? 'ring-1 ring-white/30 rounded-full p-1' : ''}`}
            aria-label={social.name}
          >
            <social.icon className="w-5 h-5" />
          </a>
        ))}
      </div>

      {/* Scroll Indicator */}
      <button 
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/30 hover:text-white transition-colors"
        aria-label="Scroll to next section"
      >
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </button>

      {/* Bottom Line */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
};

export default HeroSection;