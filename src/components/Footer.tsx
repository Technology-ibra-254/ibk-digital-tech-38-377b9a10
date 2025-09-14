import { Phone, Mail, Facebook, Instagram, MapPin, Clock, Shield, Zap, Linkedin } from "lucide-react";
import { SiWhatsapp, SiX } from "react-icons/si";
import { useTheme } from "next-themes";

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 text-black dark:text-white group-hover:text-[#ff0050]" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const Footer = () => {
  const { theme } = useTheme();
  return (
    <footer className="bg-gradient-to-t from-tech-navy to-background border-t border-tech-violet/20 py-12">
      <div className="container mx-auto px-4">
        <div className="bg-card/80 backdrop-blur-sm rounded-xl shadow-2xl border border-border/20 p-8">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img 
                src={theme === 'dark' ? "/lovable-uploads/1e6654c0-d433-489e-aaa9-f0f56dd8789a.png" : "/lovable-uploads/85da8bc5-c341-457e-a927-8573c86724c7.png"} 
                alt="IBK Digital Tech" 
                className="w-10 h-10 object-contain"
              />
              <h3 className="text-xl font-bold text-foreground">IBK DIGITAL TECH</h3>
            </div>
            <p className="text-tech-accent font-medium">Innovation & Technology</p>
            
            {/* Social Links */}
            <div className="space-y-2">
              <h4 className="text-lg font-semibold text-foreground">Follow Me</h4>
              <div className="flex space-x-3">
                <a
                  href="https://wa.me/254757033657"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-foreground/5 hover:bg-foreground/10 transition-all duration-300 hover:scale-110 group"
                >
                  <SiWhatsapp className="h-4 w-4 text-[hsl(var(--brand-whatsapp))]" />
                </a>
                <a
                  href="https://www.facebook.com/ibrahim.khazri.12"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-foreground/5 hover:bg-foreground/10 transition-all duration-300 hover:scale-110 group"
                >
                  <Facebook className="h-4 w-4 text-[hsl(var(--brand-facebook))]" />
                </a>
                <a
                  href="https://www.instagram.com/officialahim11.ke"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-foreground/5 hover:bg-foreground/10 transition-all duration-300 hover:scale-110 group"
                >
                  <Instagram className="h-4 w-4 text-[hsl(var(--brand-instagram))]" />
                </a>
                <a
                  href="https://x.com/ibrahim11_tech?t=bn-pq5i8wpm68RkwaI7cOg&s=09"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-foreground/5 hover:bg-foreground/10 transition-all duration-300 hover:scale-110 group"
                >
                  <SiX className="h-4 w-4 text-[hsl(var(--brand-x))]" />
                </a>
                <a
                  href="https://tiktok.com/@ibkdigitaltech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-foreground/5 hover:bg-foreground/10 transition-all duration-300 hover:scale-110 group"
                >
                  <TikTokIcon />
                </a>
                <a
                  href="https://www.linkedin.com/in/ibrah-k-tech-aa6866258?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-foreground/5 hover:bg-foreground/10 transition-all duration-300 hover:scale-110 group"
                >
                  <Linkedin className="h-4 w-4 text-[hsl(var(--brand-linkedin))]" />
                </a>
                <a
                  href="mailto:ibrahktech@gmail.com"
                  className="p-2 rounded-lg bg-foreground/5 hover:bg-foreground/10 transition-all duration-300 hover:scale-110 group"
                >
                  <Mail className="h-4 w-4 text-[hsl(var(--accent))] dark:text-white" />
                </a>
              </div>
            </div>
            <p className="text-sm text-foreground/70 leading-relaxed">
              Transforming businesses through innovative web development, premium streaming solutions, and comprehensive digital services tailored for modern enterprises.
            </p>
            
            {/* Key Features */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center space-x-2 text-sm text-foreground/60">
                <Shield className="h-4 w-4 text-tech-accent" />
                <span>Secure & Reliable</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-foreground/60">
                <Zap className="h-4 w-4 text-tech-accent" />
                <span>24/7 Tech Support</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground mb-4">My Services</h3>
            <div className="space-y-2">
              <a href="/streaming" className="block text-foreground/70 hover:text-tech-accent transition-colors text-sm">
                Online streaming services
              </a>
              <a href="#" className="block text-foreground/70 hover:text-tech-accent transition-colors text-sm">
                Digital Solutions
              </a>
              <a href="#" className="block text-foreground/70 hover:text-tech-accent transition-colors text-sm">
                Tech Support
              </a>
              <a href="#" className="block text-foreground/70 hover:text-tech-accent transition-colors text-sm">
                Website development
              </a>
            </div>
          </div>


          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-foreground/80">
                <Phone className="h-4 w-4 text-tech-accent" />
                <span className="text-sm">+254 757 033 657</span>
              </div>
              <div className="flex items-center space-x-3 text-foreground/80">
                <Mail className="h-4 w-4 text-tech-accent dark:text-white" />
                <span className="text-sm">ibrahktech@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3 text-foreground/80">
                <MapPin className="h-4 w-4 text-tech-accent" />
                <span className="text-sm">Kenya, Nairobi</span>
              </div>
              <div className="flex items-center space-x-3 text-foreground/80">
                <Clock className="h-4 w-4 text-tech-accent" />
                <span className="text-sm">24/7 Support</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright & Additional Info */}
        <div className="border-t border-tech-violet/20 mt-12 pt-8">
          <div className="grid md:grid-cols-2 gap-4 items-center">
            <div className="text-center md:text-left">
              <p className="text-foreground/60 text-sm">
                © 2025 IBK DIGITAL TECH. All rights reserved.
              </p>
              <p className="text-foreground/50 text-xs mt-1">
                Online services • Secure payments • Premium quality
              </p>
            </div>
            <div className="text-center md:text-right">
              <div className="flex justify-center md:justify-end space-x-4 text-xs text-foreground/50">
                <span>Privacy Policy</span>
                <span>•</span>
                <span>Terms of Service</span>
                <span>•</span>
                <span>Support</span>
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