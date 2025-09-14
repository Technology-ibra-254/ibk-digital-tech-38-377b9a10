import { Facebook, Instagram, Linkedin, Mail } from "lucide-react";
import { SiWhatsapp, SiX } from "react-icons/si";

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const SocialFooter = () => {
  const socialLinks = [
    { icon: SiWhatsapp, url: "https://wa.me/254757033657", label: "WhatsApp", color: "text-[hsl(var(--brand-whatsapp))]" },
    { icon: Facebook, url: "https://www.facebook.com/ibrahim.khazri.12", label: "Facebook", color: "text-[hsl(var(--brand-facebook))]" },
    { icon: Instagram, url: "https://www.instagram.com/officialahim11.ke", label: "Instagram", color: "text-[hsl(var(--brand-instagram))]" },
    { icon: SiX, url: "https://x.com/ibrahim11_tech?t=bn-pq5i8wpm68RkwaI7cOg&s=09", label: "X", color: "text-[hsl(var(--brand-x))]" },
    { icon: TikTokIcon, url: "https://tiktok.com/@ibkdigitaltech", label: "TikTok", color: "text-[hsl(var(--brand-tiktok))]" },
    { icon: Linkedin, url: "https://www.linkedin.com/in/ibrah-k-tech-aa6866258?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", label: "LinkedIn", color: "text-[hsl(var(--brand-linkedin))]" },
    { icon: Mail, url: "mailto:ibrahktech@gmail.com", label: "Email", color: "text-tech-accent dark:text-white" }
  ];

  return (
    <section className="py-12 bg-white/5 dark:bg-black/20 backdrop-blur-md border-t border-white/10 dark:border-white/5">
      <div className="container mx-auto px-4">
        {/* Follow Me Section */}
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold mb-6 text-foreground">
            Follow me, Lets connect
          </h3>
          
          <div className="flex justify-center items-center space-x-4 mb-8">
            {socialLinks.map((social, index) => {
              const IconComponent = social.icon;
              return (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-full bg-white/10 dark:bg-black/30 border border-white/20 dark:border-white/10 hover:bg-white/20 dark:hover:bg-black/50 transition-all duration-300 hover:scale-110 ${social.color} hover:shadow-lg`}
                  title={social.label}
                >
                  <IconComponent className="h-6 w-6" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Copyright and Legal */}
        <div className="text-center space-y-4">
          <div className="text-foreground/80">
            <p className="font-semibold">© 2025 IBK DIGITAL TECH. All rights reserved.</p>
            <p className="text-sm text-foreground/60">
              Online services • Secure payments • Premium quality
            </p>
          </div>
          
          <div className="flex justify-center items-center space-x-6 text-sm text-foreground/70">
            <a href="/privacy-policy" className="hover:text-tech-accent transition-colors">
              Privacy Policy
            </a>
            <span>•</span>
            <a href="/terms-of-service" className="hover:text-tech-accent transition-colors">
              Terms of Service
            </a>
            <span>•</span>
            <a href="mailto:ibrahktech@gmail.com" className="hover:text-tech-accent transition-colors">
              Support
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialFooter;