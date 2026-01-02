import { Phone, Mail, Facebook, Instagram, MapPin, Clock, Linkedin } from "lucide-react";
import { SiWhatsapp, SiX } from "react-icons/si";

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 text-black dark:text-white group-hover:text-[#ff0050]" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const Footer = () => {
  return (
    <footer className="text-white border-t border-white/20 py-16 scroll-reveal relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/lovable-uploads/ibi-digital-tech-hero.jpg)' }}
      >
        <div className="absolute inset-0 bg-black/90 dark:bg-gradient-to-r dark:from-black/95 dark:via-black/85 dark:to-black/95"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        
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
                  className="group hover:scale-110 transition-all duration-300"
                  aria-label="WhatsApp"
                >
                  <SiWhatsapp className="h-5 w-5 text-[hsl(var(--brand-whatsapp))] group-hover:text-white transition-colors" />
                </a>
                <a
                  href="https://www.facebook.com/share/1GGrTYQqWE/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group hover:scale-110 transition-all duration-300"
                  aria-label="Facebook"
                >
                  <Facebook className="h-5 w-5 text-[hsl(var(--brand-facebook))] group-hover:text-white transition-colors" />
                </a>
                <a
                  href="https://www.instagram.com/officialahim11.ke?igsh=MXdhNjZ2aWNtdW5jYQ=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group hover:scale-110 transition-all duration-300"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5 text-[hsl(var(--brand-instagram))] group-hover:text-white transition-colors" />
                </a>
                <a
                  href="https://x.com/ibrahim11_tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group hover:scale-110 transition-all duration-300"
                  aria-label="X (Twitter)"
                >
                  <SiX className="h-5 w-5 text-white group-hover:text-gray-300 transition-colors" />
                </a>
                <a
                  href="https://www.linkedin.com/in/ibrah-k-tech-aa6866258?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group hover:scale-110 transition-all duration-300"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5 text-[hsl(var(--brand-linkedin))] group-hover:text-white transition-colors" />
                </a>
                <a
                  href="https://www.tiktok.com/@ibkdigitaltech?_r=1&_t=ZM-92jjN0JfzrQ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group hover:scale-110 transition-all duration-300"
                  aria-label="TikTok"
                >
                  <TikTokIcon />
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