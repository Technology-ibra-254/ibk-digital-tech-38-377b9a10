import { Phone, Mail, Facebook, Instagram, MapPin, Clock, Linkedin } from "lucide-react";
import { SiWhatsapp, SiX } from "react-icons/si";

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 text-black dark:text-white group-hover:text-[#ff0050]" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const Footer = () => {
  return (
    <footer className="bg-black text-white border-t border-white/20 py-16 scroll-reveal">
      <div className="container mx-auto px-4">
        
        {/* Main Footer Content */}
        <div className="max-w-4xl mx-auto">
          
          {/* Contact Information Section */}
          <div className="bg-gradient-to-br from-tech-navy/30 to-tech-blue/20 backdrop-blur-sm border border-white/20 rounded-2xl p-8 mb-8">
            <h3 className="text-2xl font-bold text-white mb-6 font-poppins text-center">Get In Touch</h3>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Contact Details */}
              <div className="space-y-4">
                <a 
                  href="tel:+254757033657" 
                  className="flex items-center space-x-4 p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-300 hover:scale-105 group"
                >
                  <div className="p-3 bg-tech-red rounded-lg group-hover:bg-tech-red/80 transition-colors">
                    <Phone className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-white/60 font-nunito">Phone</p>
                    <p className="text-base font-semibold text-white font-nunito">+254 757 033 657</p>
                  </div>
                </a>
                
                <a 
                  href="mailto:ibrahktech@gmail.com" 
                  className="flex items-center space-x-4 p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-300 hover:scale-105 group"
                >
                  <div className="p-3 bg-tech-blue rounded-lg group-hover:bg-tech-blue/80 transition-colors">
                    <Mail className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-white/60 font-nunito">Email</p>
                    <p className="text-base font-semibold text-white font-nunito">ibrahktech@gmail.com</p>
                  </div>
                </a>
              </div>
              
              {/* Location & Support */}
              <div className="space-y-4">
                <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl">
                  <div className="p-3 bg-tech-yellow rounded-lg">
                    <MapPin className="h-5 w-5 text-black" />
                  </div>
                  <div>
                    <p className="text-xs text-white/60 font-nunito">Location</p>
                    <p className="text-base font-semibold text-white font-nunito">Nairobi, Kenya</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl">
                  <div className="p-3 bg-tech-navy rounded-lg">
                    <Clock className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-white/60 font-nunito">Support</p>
                    <p className="text-base font-semibold text-white font-nunito">24/7 Available</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Social Media Links */}
            <div className="border-t border-white/10 pt-6">
              <h4 className="text-base font-bold text-white mb-4 text-center font-poppins">Connect With Me</h4>
              <div className="flex justify-center space-x-3">
                <a
                  href="https://wa.me/254757033657"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-4 bg-white/10 hover:bg-[hsl(var(--brand-whatsapp))] rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-lg"
                  aria-label="WhatsApp"
                >
                  <SiWhatsapp className="h-6 w-6 text-[hsl(var(--brand-whatsapp))] group-hover:text-white transition-colors" />
                </a>
                <a
                  href="https://www.facebook.com/ibrahim.khazri.12"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-4 bg-white/10 hover:bg-[hsl(var(--brand-facebook))] rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-lg"
                  aria-label="Facebook"
                >
                  <Facebook className="h-6 w-6 text-[hsl(var(--brand-facebook))] group-hover:text-white transition-colors" />
                </a>
                <a
                  href="https://www.instagram.com/officialahim11.ke"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-4 bg-white/10 hover:bg-[hsl(var(--brand-instagram))] rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-lg"
                  aria-label="Instagram"
                >
                  <Instagram className="h-6 w-6 text-[hsl(var(--brand-instagram))] group-hover:text-white transition-colors" />
                </a>
                <a
                  href="https://x.com/ibrahim11_tech?t=bn-pq5i8wpm68RkwaI7cOg&s=09"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-4 bg-white/10 hover:bg-white rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-lg"
                  aria-label="X (Twitter)"
                >
                  <SiX className="h-6 w-6 text-white group-hover:text-black transition-colors" />
                </a>
                <a
                  href="https://www.linkedin.com/in/ibrah-k-tech-aa6866258"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-4 bg-white/10 hover:bg-[hsl(var(--brand-linkedin))] rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-lg"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-6 w-6 text-[hsl(var(--brand-linkedin))] group-hover:text-white transition-colors" />
                </a>
              </div>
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