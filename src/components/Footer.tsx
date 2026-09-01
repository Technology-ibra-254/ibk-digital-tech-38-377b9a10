import { Phone, Mail, Facebook, Instagram, MapPin, Clock, Linkedin, ArrowRight, Send } from "lucide-react";
import { SiWhatsapp, SiX, SiPaypal } from "react-icons/si";
import { Link } from "react-router-dom";
import { useState } from "react";
import ibkLogo from "@/assets/ibk-logo-white.png";
import payMpesa from "@/assets/payment-mpesa.png";
import payBinance from "@/assets/payment-binance.png";
import payCard from "@/assets/payment-card.png";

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
    { name: "Book a Service", href: "/booking" },
    { name: "Apply — Client Hunter", href: "/apply" },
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
    <footer
      className="footer-tarmac relative overflow-hidden bg-[#0a0a0a]"
      style={{
        backgroundImage: "url('/lovable-uploads/ibk-brand.png')",
        backgroundSize: "contain",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      {/* Black overlay covering the brand image */}
      <div className="absolute inset-0 z-0 bg-black/90" aria-hidden="true" />
      {/* Subtle white water-like bubbles background */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-10 -left-16 w-72 h-72 rounded-full bg-white/[0.035] blur-2xl" />
        <div className="absolute top-40 right-10 w-96 h-96 rounded-full bg-white/[0.03] blur-3xl" />
        <div className="absolute bottom-24 left-1/3 w-80 h-80 rounded-full bg-white/[0.025] blur-3xl" />
        <div className="absolute -bottom-16 -right-10 w-[28rem] h-[28rem] rounded-full bg-white/[0.03] blur-3xl" />
        <div className="absolute top-1/2 left-8 w-40 h-40 rounded-full bg-white/[0.04] blur-2xl" />
        <div className="absolute top-8 left-1/2 w-56 h-56 rounded-full bg-white/[0.025] blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="container mx-auto px-4 py-20">
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 lg:gap-10">
            
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <Link to="/home" className="inline-block mb-7">
                <img src={ibkLogo} alt="iBK Digital Tech" className="h-20 w-auto" />
              </Link>
              <p className="text-white/80 text-base leading-relaxed mb-7 font-medium tracking-wide">
                Transforming ideas into digital reality. Professional web development, creative design, and reliable tech solutions.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-4">
                <a href="mailto:ibrahktech@gmail.com" className="flex items-center gap-3 text-white/85 hover:text-tech-yellow transition-colors">
                  <Mail className="h-5 w-5 text-tech-red shrink-0" />
                  <span className="text-base font-semibold tracking-tight">ibrahktech@gmail.com</span>
                </a>
                <a href="tel:+254757033657" className="flex items-center gap-3 text-white/85 hover:text-tech-yellow transition-colors">
                  <Phone className="h-5 w-5 text-[#25D366] shrink-0" />
                  <span className="text-base font-semibold tracking-tight">+254 757 033 657</span>
                </a>
                <div className="flex items-center gap-3 text-white/85">
                  <MapPin className="h-5 w-5 text-tech-yellow shrink-0" />
                  <span className="text-base font-semibold tracking-tight">Coast, Kenya</span>
                </div>
              </div>
            </div>

            {/* Services Column */}
            <div>
              <h4 className="text-white font-black text-2xl md:text-[1.65rem] mb-7 font-poppins tracking-tight leading-none">
                Services
                <span className="block w-12 h-1 bg-tech-yellow mt-3 rounded-full"></span>
              </h4>
              <ul className="space-y-4">
                {services.map((service) => (
                  <li key={service.name}>
                    <Link 
                      to={service.href}
                      className="flex items-center gap-2 text-white/80 hover:text-tech-yellow transition-all duration-300 group"
                    >
                      <ArrowRight className="h-4 w-4 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300 text-tech-yellow" />
                      <span className="text-base font-semibold tracking-tight">{service.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links Column */}
            <div>
              <h4 className="text-white font-black text-2xl md:text-[1.65rem] mb-7 font-poppins tracking-tight leading-none">
                Quick Links
                <span className="block w-12 h-1 bg-tech-yellow mt-3 rounded-full"></span>
              </h4>
              <ul className="space-y-4">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link 
                      to={link.href}
                      className="flex items-center gap-2 text-white/80 hover:text-tech-yellow transition-all duration-300 group"
                    >
                      <ArrowRight className="h-4 w-4 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300 text-tech-yellow" />
                      <span className="text-base font-semibold tracking-tight">{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Send a Message Column */}
            <div>
              <h4 className="text-white font-black text-2xl md:text-[1.65rem] mb-7 font-poppins tracking-tight leading-none">
                Get in Touch
                <span className="block w-12 h-1 bg-tech-yellow mt-3 rounded-full"></span>
              </h4>
              <p className="text-white/70 text-base mb-5 font-medium leading-relaxed">
                Have a project idea? Drop us a message.
              </p>
              <div className="space-y-3">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your message..."
                  className="w-full bg-white/[0.07] border border-white/15 rounded-lg px-4 py-3 text-white text-base placeholder:text-white/40 focus:outline-none focus:border-tech-yellow/60 resize-none h-24 font-medium"
                />
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSendVia("whatsapp")}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold tracking-wide transition-all ${
                      sendVia === "whatsapp"
                        ? "bg-[#25D366] text-white"
                        : "bg-white/10 text-white/70 hover:bg-white/15"
                    }`}
                  >
                    <SiWhatsapp className="h-4 w-4" />
                    WhatsApp
                  </button>
                  <button
                    onClick={() => setSendVia("email")}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold tracking-wide transition-all ${
                      sendVia === "email"
                        ? "bg-tech-blue text-white"
                        : "bg-white/10 text-white/70 hover:bg-white/15"
                    }`}
                  >
                    <Mail className="h-4 w-4" />
                    Email
                  </button>
                </div>
                <button
                  onClick={handleSendMessage}
                  disabled={!message.trim()}
                  className="w-full flex items-center justify-center gap-2 bg-tech-yellow text-tech-navy font-black text-base tracking-wide py-3 rounded-lg hover:bg-tech-yellow/90 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Payment Methods Strip */}
        <div className="border-t border-white/10">
          <div className="container mx-auto px-4 py-7">
            <div className="flex flex-col md:flex-row items-center justify-between gap-5">
              <p className="text-white/70 text-sm font-bold uppercase tracking-[0.2em] font-poppins">
                Accepted Payments
              </p>
              <div className="flex items-center gap-5 md:gap-8 flex-wrap justify-center">
                <div className="flex flex-col items-center gap-1.5">
                  <img src={payMpesa} alt="M-PESA" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]" loading="lazy" />
                  <span className="text-[11px] md:text-xs font-black tracking-wider uppercase text-[#4CAF50]">M-PESA</span>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                  <img src={payBinance} alt="Binance" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]" loading="lazy" />
                  <span className="text-[11px] md:text-xs font-black tracking-wider uppercase text-[#F3BA2F]">Binance</span>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                  <img src={payCard} alt="Visa & Mastercard" className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]" loading="lazy" />
                  <span className="text-[11px] md:text-xs font-black tracking-wider uppercase">
                    <span className="text-[#1A1F71]">Visa</span>
                    <span className="text-white/40"> · </span>
                    <span className="text-[#EB001B]">Master</span><span className="text-[#F79E1B]">card</span>
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                  <div className="h-12 md:h-14 flex items-center justify-center drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]">
                    <SiPaypal className="h-10 md:h-12 w-auto text-[#00457C]" />
                  </div>
                  <span className="text-[11px] md:text-xs font-black tracking-wider uppercase">
                    <span className="text-[#003087]">Pay</span><span className="text-[#0070BA]">Pal</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="bg-tech-navy">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-3">
              <p className="text-white text-base text-center md:text-left font-black tracking-tight">
                © {currentYear} <span className="text-tech-yellow">iBK Digital Tech</span>. All rights reserved.
              </p>
              
              <div className="flex items-center gap-6 text-base">
                <Link to="/privacy-policy" className="text-white/85 hover:text-tech-yellow transition-colors font-bold tracking-tight">
                  Privacy Policy
                </Link>
                <span className="text-white/40 hidden sm:inline">•</span>
                <Link to="/terms-of-service" className="text-white/85 hover:text-tech-yellow transition-colors font-bold tracking-tight">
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
