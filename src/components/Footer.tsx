import { Phone, Mail, Facebook, Instagram, MapPin, Clock, Linkedin, ArrowRight, Globe, Code, Palette, Smartphone } from "lucide-react";
import { SiWhatsapp, SiX } from "react-icons/si";
import { Link } from "react-router-dom";
import ibkLogo from "@/assets/ibk-logo-white.png";

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const services = [
    { name: "Website Development", href: "/services/personal-brand-website", icon: Globe },
    { name: "Mobile Apps", href: "/services/mobile-app-development", icon: Smartphone },
    { name: "E-Commerce", href: "/services/e-commerce-solutions", icon: Code },
    { name: "Graphics Design", href: "/services/business-logo-branding", icon: Palette },
  ];

  const quickLinks = [
    { name: "My Projects", href: "/my-projects" },
    { name: "Tech Tips", href: "/tech-tips" },
    { name: "Book a Service", href: "/send-message" },
    { name: "FAQ", href: "/faq" },
  ];

  return (
    <footer className="relative overflow-hidden">
      {/* Background Image with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/lovable-uploads/ibi-digital-tech-hero.jpg)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-tech-navy/95 via-black/90 to-black"></div>
      </div>

      {/* Decorative top accent */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-tech-red via-tech-yellow to-tech-blue"></div>
      
      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <Link to="/" className="inline-block mb-6">
                <img src={ibkLogo} alt="iBK Digital Tech" className="h-16 w-auto" />
              </Link>
              <p className="text-white/70 text-sm leading-relaxed mb-6 font-nunito">
                Transforming ideas into digital reality. Professional web development, creative design, and reliable tech solutions for businesses and individuals.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3">
                <a href="mailto:ibrahktech@gmail.com" className="flex items-center gap-3 text-white/70 hover:text-tech-yellow transition-colors group">
                  <Mail className="h-5 w-5 text-tech-red" />
                  <span className="text-sm font-nunito">ibrahktech@gmail.com</span>
                </a>
                <a href="tel:+254757033657" className="flex items-center gap-3 text-white/70 hover:text-tech-yellow transition-colors group">
                  <Phone className="h-5 w-5 text-[#25D366]" />
                  <span className="text-sm font-nunito">+254 757 033 657</span>
                </a>
                <div className="flex items-center gap-3 text-white/70">
                  <MapPin className="h-5 w-5 text-tech-yellow" />
                  <span className="text-sm font-nunito">Coast, Kenya</span>
                </div>
              </div>
            </div>

            {/* Services Column */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6 font-poppins flex items-center gap-2">
                <span className="w-8 h-0.5 bg-tech-yellow"></span>
                Services
              </h4>
              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service.name}>
                    <Link 
                      to={service.href}
                      className="flex items-center gap-3 text-white/70 hover:text-tech-yellow transition-all duration-300 group"
                    >
                      <service.icon className="h-4 w-4 text-tech-yellow/60 group-hover:text-tech-yellow transition-colors" />
                      <span className="text-sm font-nunito group-hover:translate-x-1 transition-transform">{service.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links Column */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6 font-poppins flex items-center gap-2">
                <span className="w-8 h-0.5 bg-tech-yellow"></span>
                Quick Links
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link 
                      to={link.href}
                      className="flex items-center gap-2 text-white/70 hover:text-tech-yellow transition-all duration-300 group"
                    >
                      <ArrowRight className="h-3 w-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300 text-tech-yellow" />
                      <span className="text-sm font-nunito">{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect Column */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6 font-poppins flex items-center gap-2">
                <span className="w-8 h-0.5 bg-tech-yellow"></span>
                Stay Connected
              </h4>
              
              {/* Working Hours */}
              <div className="flex items-start gap-3 mb-6">
                <Clock className="h-5 w-5 text-tech-blue flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-white text-sm font-semibold font-poppins">Working Hours</p>
                  <p className="text-white/60 text-xs font-nunito">Mon - Sat: 8AM - 8PM</p>
                  <p className="text-white/60 text-xs font-nunito">Sunday: By Appointment</p>
                </div>
              </div>

              {/* Social Links - Original colored icons */}
              <p className="text-white/70 text-sm mb-4 font-nunito">Follow me on social media</p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="https://wa.me/254757033657"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:scale-125 transition-transform duration-300"
                  aria-label="WhatsApp"
                >
                  <SiWhatsapp className="h-6 w-6 text-[#25D366]" />
                </a>
                <a
                  href="https://www.facebook.com/share/1GGrTYQqWE/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:scale-125 transition-transform duration-300"
                  aria-label="Facebook"
                >
                  <Facebook className="h-6 w-6 text-[#1877F2]" />
                </a>
                <a
                  href="https://www.instagram.com/officialahim11.ke?igsh=MXdhNjZ2aWNtdW5jYQ=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:scale-125 transition-transform duration-300"
                  aria-label="Instagram"
                >
                  <Instagram className="h-6 w-6 text-[#E4405F]" />
                </a>
                <a
                  href="https://x.com/ibrahim11_tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:scale-125 transition-transform duration-300"
                  aria-label="X"
                >
                  <SiX className="h-5 w-5 text-white" />
                </a>
                <a
                  href="https://www.linkedin.com/in/ibrah-k-tech-aa6866258"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:scale-125 transition-transform duration-300"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-6 w-6 text-[#0A66C2]" />
                </a>
                <a
                  href="https://www.tiktok.com/@ibkdigitaltech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:scale-125 transition-transform duration-300"
                  aria-label="TikTok"
                >
                  <TikTokIcon className="h-6 w-6 text-[#ff0050]" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-white/60 text-sm font-nunito text-center md:text-left">
                © {currentYear} <span className="text-white font-semibold">iBK Digital Tech</span>. All rights reserved.
              </p>
              
              <div className="flex items-center gap-6 text-sm font-nunito">
                <Link to="/privacy-policy" className="text-white/60 hover:text-tech-yellow transition-colors">
                  Privacy Policy
                </Link>
                <span className="text-white/30 hidden sm:inline">•</span>
                <Link to="/terms-of-service" className="text-white/60 hover:text-tech-yellow transition-colors">
                  Terms of Service
                </Link>
              </div>

              <div className="hidden md:flex items-center gap-2 text-white/40 text-xs">
                <span className="font-nunito">Crafted with</span>
                <span className="text-tech-red">❤</span>
                <span className="font-nunito">in Kenya</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
