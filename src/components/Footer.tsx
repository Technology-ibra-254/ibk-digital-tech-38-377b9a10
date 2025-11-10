import { Phone, Mail, Facebook, Instagram, MapPin, Clock, Shield, Zap, Linkedin } from "lucide-react";
import { SiWhatsapp, SiX } from "react-icons/si";

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 text-black dark:text-white group-hover:text-[#ff0050]" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const Footer = () => {
  return (
    <footer className="bg-tech-navy text-white border-t border-white/10 py-12 scroll-reveal">
      <div className="container mx-auto px-4">
        <div className="bg-tech-navy backdrop-blur-sm p-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img 
                src="/lovable-uploads/ibk-logo-dark.png" 
                alt="IBK Digital Tech" 
                className="w-10 h-10 object-contain"
              />
              <h3 className="text-xl font-bold text-white">IBK DIGITAL TECH</h3>
            </div>
            <p className="text-tech-orange font-medium">Innovation & Technology</p>
            
            <p className="text-sm text-white/70 leading-relaxed">
              Transforming businesses through innovative web development, premium streaming solutions, and comprehensive digital services tailored for modern enterprises.
            </p>
            
            {/* Key Features */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center space-x-2 text-sm text-white/70">
                <Shield className="h-4 w-4 text-tech-orange" />
                <span>Secure & Reliable</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-white/70">
                <Zap className="h-4 w-4 text-tech-orange" />
                <span>24/7 Tech Support</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <div className="space-y-2">
              <a href="/#home" className="block text-white/70 hover:text-tech-orange transition-colors text-sm">
                Home
              </a>
              <a href="/#services" className="block text-white/70 hover:text-tech-orange transition-colors text-sm">
                Services
              </a>
              <a href="/#tools" className="block text-white/70 hover:text-tech-orange transition-colors text-sm">
                Tech Stack
              </a>
              <a href="/my-projects" className="block text-white/70 hover:text-tech-orange transition-colors text-sm">
                My Projects
              </a>
              <a href="/streaming" className="block text-white/70 hover:text-tech-orange transition-colors text-sm">
                Streaming Hub
              </a>
              <a href="/#faq" className="block text-white/70 hover:text-tech-orange transition-colors text-sm">
                FAQs
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white mb-4">Our Services</h3>
            <div className="space-y-2">
              <a href="/#services" className="block text-white/70 hover:text-tech-orange transition-colors text-sm">
                Website Development
              </a>
              <a href="/#services" className="block text-white/70 hover:text-tech-orange transition-colors text-sm">
                Mobile App Development
              </a>
              <a href="/#services" className="block text-white/70 hover:text-tech-orange transition-colors text-sm">
                E-Commerce Solutions
              </a>
              <a href="/#services" className="block text-white/70 hover:text-tech-orange transition-colors text-sm">
                Logo & Branding
              </a>
              <a href="/#services" className="block text-white/70 hover:text-tech-orange transition-colors text-sm">
                Marketing Materials
              </a>
              <a href="/streaming" className="block text-white/70 hover:text-tech-orange transition-colors text-sm">
                Streaming Services
              </a>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-white/80">
                <Phone className="h-4 w-4 text-tech-orange" />
                <a href="tel:+254757033657" className="text-sm hover:text-tech-orange transition-colors">+254 757 033 657</a>
              </div>
              <div className="flex items-center space-x-3 text-white/80">
                <Mail className="h-4 w-4 text-tech-orange" />
                <a href="mailto:ibrahktech@gmail.com" className="text-sm hover:text-tech-orange transition-colors">ibrahktech@gmail.com</a>
              </div>
              <div className="flex items-center space-x-3 text-white/80">
                <MapPin className="h-4 w-4 text-tech-orange" />
                <span className="text-sm">Kenya, Nairobi</span>
              </div>
              <div className="flex items-center space-x-3 text-white/80">
                <Clock className="h-4 w-4 text-tech-orange" />
                <span className="text-sm">24/7 Support</span>
              </div>
            </div>
            
            {/* Social Links */}
            <div className="space-y-2 pt-4">
              <h4 className="text-sm font-semibold text-white">Follow Me</h4>
              <div className="flex space-x-2">
                <a
                  href="https://wa.me/254757033657"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-300 hover:scale-110"
                >
                  <SiWhatsapp className="h-4 w-4 text-[hsl(var(--brand-whatsapp))]" />
                </a>
                <a
                  href="https://www.facebook.com/ibrahim.khazri.12"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-300 hover:scale-110"
                >
                  <Facebook className="h-4 w-4 text-[hsl(var(--brand-facebook))]" />
                </a>
                <a
                  href="https://www.instagram.com/officialahim11.ke"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-300 hover:scale-110"
                >
                  <Instagram className="h-4 w-4 text-[hsl(var(--brand-instagram))]" />
                </a>
                <a
                  href="https://x.com/ibrahim11_tech?t=bn-pq5i8wpm68RkwaI7cOg&s=09"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-300 hover:scale-110"
                >
                  <SiX className="h-4 w-4 text-[hsl(var(--brand-x))]" />
                </a>
                <a
                  href="https://www.linkedin.com/in/ibrah-k-tech-aa6866258"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-300 hover:scale-110"
                >
                  <Linkedin className="h-4 w-4 text-[hsl(var(--brand-linkedin))]" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright & Additional Info */}
        <div className="border-t border-white/20 mt-12 pt-8">
          <div className="grid md:grid-cols-2 gap-4 items-center">
            <div className="text-center md:text-left">
              <p className="text-white/70 text-sm">
                © 2025 IBK DIGITAL TECH. All rights reserved.
              </p>
              <p className="text-white/50 text-xs mt-1">
                Online services • Secure payments • Premium quality
              </p>
            </div>
            <div className="text-center md:text-right">
              <div className="flex justify-center md:justify-end space-x-4 text-xs text-white/60">
                <a href="/privacy-policy" className="hover:text-tech-orange transition-colors">Privacy Policy</a>
                <span>•</span>
                <a href="/terms-of-service" className="hover:text-tech-orange transition-colors">Terms of Service</a>
                <span>•</span>
                <a href="mailto:ibrahktech@gmail.com" className="hover:text-tech-orange transition-colors">Support</a>
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;