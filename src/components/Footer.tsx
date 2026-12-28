import { Phone, Mail, Facebook, Instagram, MapPin, Linkedin, Send } from "lucide-react";
import { SiWhatsapp, SiX, SiPaypal, SiTiktok } from "react-icons/si";
import { Link } from "react-router-dom";
import { useState } from "react";
import payMpesa from "@/assets/payment-mpesa.png";
import payBinance from "@/assets/payment-binance.png";
import payCard from "@/assets/payment-card.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [message, setMessage] = useState("");
  const [sendVia, setSendVia] = useState<"whatsapp" | "email">("whatsapp");

  const groups = [
    {
      title: "Services",
      links: [
        { name: "Website Development", href: "/services/personal-brand-website" },
        { name: "Mobile Apps", href: "/services/mobile-app-development" },
        { name: "E-Commerce", href: "/services/e-commerce-solutions" },
        { name: "Graphics Design", href: "/services/business-logo-branding" },
      ],
    },
    {
      title: "Explore",
      links: [
        { name: "Project Store", href: "/store" },
        { name: "Tech Tips", href: "/tech-tips" },
        { name: "Streaming Hub", href: "/streaming" },
        { name: "Profile", href: "/profile" },
      ],
    },
    {
      title: "Work with us",
      links: [
        { name: "Book a Service", href: "/booking" },
        { name: "Apply — Client Hunter", href: "/apply" },
        { name: "FAQs", href: "/faq" },
        { name: "Terms of Service", href: "/terms-of-service" },
      ],
    },
  ];

  const socials = [
    { icon: SiWhatsapp, href: "https://wa.me/254757033657", label: "WhatsApp" },
    { icon: Facebook, href: "https://www.facebook.com/share/1GGrTYQqWE/", label: "Facebook" },
    { icon: Instagram, href: "https://www.instagram.com/officialahim11.ke", label: "Instagram" },
    { icon: SiX, href: "https://x.com/ibrahim11_tech", label: "X" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/ibrah-k-tech-aa6866258", label: "LinkedIn" },
    { icon: SiTiktok, href: "https://www.tiktok.com/@ibkdigitaltech", label: "TikTok" },
  ];

  const handleSendMessage = () => {
    if (!message.trim()) return;
    const encoded = encodeURIComponent(message);
    if (sendVia === "whatsapp") {
      window.open(`https://wa.me/254757033657?text=${encoded}`, "_blank");
    } else {
      window.open(`mailto:ibrahktech@gmail.com?subject=Message from Website&body=${encoded}`, "_blank");
    }
    setMessage("");
  };

  return (
    <footer className="bg-[#f2f2f2] text-foreground">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          {groups.map((g) => (
            <div key={g.title}>
              <h4 className="font-sans text-sm font-semibold mb-4 text-foreground">{g.title}</h4>
              <ul className="space-y-3">
                {g.links.map((l) => (
                  <li key={l.name}>
                    <Link to={l.href} className="text-[13px] text-muted-foreground hover:text-primary hover:underline">
                      {l.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="font-sans text-sm font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-[13px] text-muted-foreground">
              <li><a href="mailto:ibrahktech@gmail.com" className="flex items-center gap-2 break-all hover:text-primary hover:underline"><Mail className="h-4 w-4" />ibrahktech@gmail.com</a></li>
              <li><a href="tel:+254757033657" className="flex items-center gap-2 hover:text-primary hover:underline"><Phone className="h-4 w-4" />+254 757 033 657</a></li>
              <li className="flex items-center gap-2"><MapPin className="h-4 w-4" />Coast, Kenya</li>
              <li>24/7 Tech Support · &lt;10 min response</li>
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <h4 className="font-sans text-sm font-semibold mb-4">Send us a message</h4>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message..."
              className="w-full bg-background border border-border rounded-sm px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none h-20"
            />
            <div className="flex gap-2 mt-2">
              {(["whatsapp", "email"] as const).map((v) => (
                <button
                  key={v}
                  onClick={() => setSendVia(v)}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-sm text-xs font-semibold border transition-colors ${
                    sendVia === v ? "bg-primary text-primary-foreground border-primary" : "bg-background text-foreground border-border hover:bg-accent/10"
                  }`}
                >
                  {v === "whatsapp" ? <SiWhatsapp className="h-3.5 w-3.5" /> : <Mail className="h-3.5 w-3.5" />}
                  {v === "whatsapp" ? "WhatsApp" : "Email"}
                </button>
              ))}
            </div>
            <button
              onClick={handleSendMessage}
              disabled={!message.trim()}
              className="mt-2 w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground text-sm font-semibold py-2 rounded-sm hover:opacity-90 disabled:opacity-40"
            >
              <Send className="h-4 w-4" /> Send
            </button>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-6 flex-wrap">
            <span className="text-xs text-muted-foreground">We accept</span>
            <img src={payMpesa} alt="M-PESA" className="h-8 w-auto object-contain bg-white rounded-sm px-1" loading="lazy" />
            <img src={payBinance} alt="Binance" className="h-8 w-auto object-contain bg-white rounded-sm px-1" loading="lazy" />
            <img src={payCard} alt="Visa & Mastercard" className="h-8 w-auto object-contain bg-white rounded-sm px-1" loading="lazy" />
            <SiPaypal className="h-6 w-6 text-foreground" aria-label="PayPal" />
          </div>
          <div className="flex items-center gap-4">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="text-muted-foreground hover:text-primary">
                <s.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col md:flex-row justify-between gap-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5" /> English (Kenya)
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/privacy-policy" className="hover:underline">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:underline">Terms of Use</Link>
            <Link to="/booking" className="hover:underline">Contact us</Link>
            <span>© iBK Digital Tech {currentYear}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
