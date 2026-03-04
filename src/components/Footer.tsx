import { Phone, Mail, Facebook, Instagram, MapPin, Clock, Linkedin, ArrowRight } from "lucide-react";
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
    { name: "Website Development", href: "/services/personal-brand-website" },
    { name: "Mobile Apps", href: "/services/mobile-app-development" },
    { name: "E-Commerce", href: "/services/e-commerce-solutions" },
    { name: "Graphics Design", href: "/services/business-logo-branding" },
  ];

  const quickLinks = [
    { name: "My Projects", href: "/my-projects" },
    { name: "Tech Tips", href: "/tech-tips" },
    { name: "Book a Service", href: "/send-message" },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#0a1628]">

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <Link to="/" className="inline-block mb-6">
                <img src={ibkLogo} alt="iBK Digital Tech" className="h-16 w-auto" />
              </Link>
              <p className="text-white/70 text-sm leading-relaxed mb-6">
                Transforming ideas into digital reality. Professional web development, creative design, and reliable tech solutions for businesses and individuals.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3">
                <a href="mailto:ibrahktech@gmail.com" className="flex items-center gap-3 text-white/70 hover:text-tech-yellow transition-colors group">
                  <Mail className="h-5 w-5 text-tech-red" />
                  <span className="text-sm">ibrahktech@gmail.com</span>
                </a>
                <a href="tel:+254757033657" className="flex items-center gap-3 text-white/70 hover:text-tech-yellow transition-colors group">
                  <Phone className="h-5 w-5 text-[#25D366]" />
                  <span className="text-sm">+254 757 033 657</span>
                </a>
                <div className="flex items-center gap-3 text-white/70">
                  <MapPin className="h-5 w-5 text-tech-yellow" />
                  <span className="text-sm">Coast, Kenya</span>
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
                      className="flex items-center gap-2 text-white/70 hover:text-tech-yellow transition-all duration-300 group"
                    >
                      <ArrowRight className="h-3 w-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300 text-tech-yellow" />
                      <span className="text-sm">{service.name}</span>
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
                      <span className="text-sm">{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom Bar - Hero Blue */}
        <div className="bg-tech-blue">
          <div className="container mx-auto px-4 py-5">
            <div className="flex flex-col md:flex-row justify-between items-center gap-3">
              <p className="text-white text-sm text-center md:text-left font-semibold">
                © {currentYear} <span className="text-white">iBK Digital Tech</span>. All rights reserved.
              </p>
              
              <div className="flex items-center gap-6 text-sm">
                <Link to="/privacy-policy" className="text-white/80 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
                <span className="text-white/40 hidden sm:inline">•</span>
                <Link to="/terms-of-service" className="text-white/80 hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;