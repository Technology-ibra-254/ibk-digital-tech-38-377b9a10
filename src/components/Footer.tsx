import { Phone, Mail, Facebook, Instagram, MapPin, Clock, Linkedin, ArrowRight, Send } from "lucide-react";
import { SiWhatsapp, SiX } from "react-icons/si";
import { Link } from "react-router-dom";
import { useState } from "react";
import ibkLogo from "@/assets/ibk-logo-white.png";

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [message, setMessage] = useState("");
  const [sendVia, setSendVia] = useState<"whatsapp" | "email">("whatsapp");
  
  const services = [
    { name: "Website Development", href: "/services/personal-brand-website" },
    { name: "Mobile Apps", href: "/services/mobile-app-development" },
    { name: "E-Commerce", href: "/services/e-commerce-solutions" },
    { name: "Graphics Design", href: "/services/business-logo-branding" },
  ];

  const quickLinks = [
    { name: "Project Store", href: "/store" },
    { name: "Tech Tips", href: "/tech-tips" },
    { name: "Book a Service", href: "/send-message" },
  ];

  const handleSendMessage = () => {
    if (!message.trim()) return;
    if (sendVia === "whatsapp") {
      const encoded = encodeURIComponent(message);
      window.open(`https://wa.me/254757033657?text=${encoded}`, '_blank');
    } else {
      const encoded = encodeURIComponent(message);
      window.open(`mailto:ibrahktech@gmail.com?subject=Message from Website&body=${encoded}`, '_blank');
    }
    setMessage("");
  };

  return (
    <footer className="footer-tarmac relative overflow-hidden bg-[#1a1a1a]">

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <Link to="/" className="inline-block mb-6">
                <img src={ibkLogo} alt="iBK Digital Tech" className="h-16 w-auto" />
              </Link>
              <p className="text-white/70 text-sm leading-relaxed mb-6 font-medium">
                Transforming ideas into digital reality. Professional web development, creative design, and reliable tech solutions for businesses and individuals.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3">
                <a href="mailto:ibrahktech@gmail.com" className="flex items-center gap-3 text-white/70 hover:text-tech-yellow transition-colors group">
                  <Mail className="h-5 w-5 text-tech-red" />
                  <span className="text-sm font-semibold">ibrahktech@gmail.com</span>
                </a>
                <a href="tel:+254757033657" className="flex items-center gap-3 text-white/70 hover:text-tech-yellow transition-colors group">
                  <Phone className="h-5 w-5 text-[#25D366]" />
                  <span className="text-sm font-semibold">+254 757 033 657</span>
                </a>
                <div className="flex items-center gap-3 text-white/70">
                  <MapPin className="h-5 w-5 text-tech-yellow" />
                  <span className="text-sm font-semibold">Coast, Kenya</span>
                </div>
              </div>
            </div>

            {/* Services Column */}
            <div>
              <h4 className="text-white font-extrabold text-lg mb-6 font-poppins flex items-center gap-2">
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
                      <span className="text-sm font-semibold">{service.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links Column */}
            <div>
              <h4 className="text-white font-extrabold text-lg mb-6 font-poppins flex items-center gap-2">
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
                      <span className="text-sm font-semibold">{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Send a Message Column */}
            <div>
              <h4 className="text-white font-extrabold text-lg mb-6 font-poppins flex items-center gap-2">
                <span className="w-8 h-0.5 bg-tech-yellow"></span>
                Send a Message
              </h4>
              <p className="text-white/60 text-sm mb-4 font-medium">
                Have a question or project idea? Send us a quick message!
              </p>
              <div className="space-y-3">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your message..."
                  className="w-full bg-white/10 border border-white/15 rounded-lg px-3 py-2.5 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-tech-yellow/50 resize-none h-20 font-medium"
                />
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSendVia("whatsapp")}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold transition-all ${
                      sendVia === "whatsapp"
                        ? "bg-[#25D366] text-white"
                        : "bg-white/10 text-white/60 hover:bg-white/15"
                    }`}
                  >
                    <SiWhatsapp className="h-3.5 w-3.5" />
                    WhatsApp
                  </button>
                  <button
                    onClick={() => setSendVia("email")}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold transition-all ${
                      sendVia === "email"
                        ? "bg-tech-blue text-white"
                        : "bg-white/10 text-white/60 hover:bg-white/15"
                    }`}
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Email
                  </button>
                </div>
                <button
                  onClick={handleSendMessage}
                  disabled={!message.trim()}
                  className="w-full flex items-center justify-center gap-2 bg-tech-yellow text-tech-navy font-extrabold text-sm py-2.5 rounded-lg hover:bg-tech-yellow/90 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Bar */}
        <div className="bg-tech-navy">
          <div className="container mx-auto px-4 py-5">
            <div className="flex flex-col md:flex-row justify-between items-center gap-3">
              <p className="text-white text-sm text-center md:text-left font-extrabold">
                © {currentYear} <span className="text-white">iBK Digital Tech</span>. All rights reserved.
              </p>
              
              <div className="flex items-center gap-6 text-sm">
                <Link to="/privacy-policy" className="text-white/80 hover:text-white transition-colors font-bold">
                  Privacy Policy
                </Link>
                <span className="text-white/40 hidden sm:inline">•</span>
                <Link to="/terms-of-service" className="text-white/80 hover:text-white transition-colors font-bold">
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
