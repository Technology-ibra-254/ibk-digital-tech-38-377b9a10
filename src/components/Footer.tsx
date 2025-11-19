import { Phone, Mail, Facebook, Instagram, MapPin, Clock, Linkedin } from "lucide-react";
import { SiWhatsapp, SiX } from "react-icons/si";

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 text-black dark:text-white group-hover:text-[#ff0050]" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const Footer = () => {
  return (
    <footer className="bg-tech-navy/90 text-white border-t border-white/20 py-16 scroll-reveal" style={{ backgroundColor: 'rgba(0, 31, 63, 0.95)' }}>
      <div className="container mx-auto px-4">
        
        {/* Main Footer Content */}
        <div className="max-w-4xl mx-auto">
          
          {/* Social Media Links */}
          <div className="mb-8">
            <h4 className="text-base font-bold text-white mb-4 text-center font-poppins">Connect With Me</h4>
            <div className="flex justify-center space-x-3">
                <a
                  href="https://wa.me/254757033657"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3 bg-white/10 hover:bg-[hsl(var(--brand-whatsapp))] transition-all duration-300 hover:scale-110 hover:shadow-lg"
                  aria-label="WhatsApp"
                >
                  <SiWhatsapp className="h-5 w-5 text-[hsl(var(--brand-whatsapp))] group-hover:text-white transition-colors" />
                </a>
                <a
                  href="https://www.facebook.com/ibrahim.khazri.12"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3 bg-white/10 hover:bg-[hsl(var(--brand-facebook))] transition-all duration-300 hover:scale-110 hover:shadow-lg"
                  aria-label="Facebook"
                >
                  <Facebook className="h-5 w-5 text-[hsl(var(--brand-facebook))] group-hover:text-white transition-colors" />
                </a>
                <a
                  href="https://www.instagram.com/officialahim11.ke"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3 bg-white/10 hover:bg-[hsl(var(--brand-instagram))] transition-all duration-300 hover:scale-110 hover:shadow-lg"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5 text-[hsl(var(--brand-instagram))] group-hover:text-white transition-colors" />
                </a>
                <a
                  href="https://x.com/ibrahim11_tech?t=bn-pq5i8wpm68RkwaI7cOg&s=09"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3 bg-white/10 hover:bg-white transition-all duration-300 hover:scale-110 hover:shadow-lg"
                  aria-label="X (Twitter)"
                >
                  <SiX className="h-5 w-5 text-white group-hover:text-black transition-colors" />
                </a>
                <a
                  href="https://www.linkedin.com/in/ibrah-k-tech-aa6866258"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3 bg-white/10 hover:bg-[hsl(var(--brand-linkedin))] transition-all duration-300 hover:scale-110 hover:shadow-lg"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5 text-[hsl(var(--brand-linkedin))] group-hover:text-white transition-colors" />
                </a>
              </div>
            </div>

        {/* Copyright Section */}
        <div className="border-t border-white/10 pt-8">
          <div className="text-center space-y-3">
            <p className="text-white text-base font-semibold font-poppins">
              © 2025 IBK DIGITAL TECH. All rights reserved.
            </p>
            <p className="text-white/60 text-sm font-nunito">
              Innovation & Technology | Online Services | Secure Payments | Premium Quality
            </p>
            <div className="flex justify-center space-x-6 text-sm text-white/70 font-nunito pt-2">
              <a href="/privacy-policy" className="hover:text-tech-yellow transition-colors">Privacy Policy</a>
              <span className="text-white/30">•</span>
              <a href="/terms-of-service" className="hover:text-tech-yellow transition-colors">Terms of Service</a>
              <span className="text-white/30">•</span>
              <a href="mailto:ibrahktech@gmail.com" className="hover:text-tech-yellow transition-colors">Support</a>
            </div>
          </div>
        </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;