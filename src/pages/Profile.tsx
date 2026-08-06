import Navigation from "@/components/Navigation";
import SubpageFooter from "@/components/SubpageFooter";
import { Link } from "react-router-dom";
import { MapPin, Mail, Phone, Briefcase, GraduationCap, Award, Code2, Heart, Globe } from "lucide-react";
import { SiWhatsapp, SiX, SiTiktok } from "react-icons/si";
import { Facebook, Instagram, Linkedin } from "lucide-react";

const profileHeroImage = "/lovable-uploads/ibk-badge-hero.jpg";
const founderPortraitImage = "/lovable-uploads/founder-portrait.jpg";

const Profile = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="fixed top-0 left-0 right-0 z-[100]">
        <Navigation />
      </div>

      <main className="pt-[10rem] md:pt-[7.5rem]">
        {/* Hero */}
        <section className="relative bg-tech-navy text-white overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${profileHeroImage})` }}
            aria-hidden
          />
          <div className="absolute inset-0 bg-gradient-to-r from-tech-navy/95 via-tech-navy/80 to-tech-navy/55" aria-hidden />
          <div className="absolute inset-0 opacity-20"
            style={{ backgroundImage: 'radial-gradient(circle at 20% 20%, hsl(var(--tech-blue)), transparent 50%), radial-gradient(circle at 80% 80%, hsl(var(--tech-red)), transparent 50%)' }}
            aria-hidden
          />
          <div className="container mx-auto px-6 md:px-10 py-12 md:py-20 relative">
            <div className="grid md:grid-cols-[auto_1fr] gap-8 md:gap-12 items-center max-w-5xl">
              <div className="w-40 h-40 md:w-56 md:h-56 rounded-2xl overflow-hidden ring-4 ring-tech-yellow shadow-2xl bg-white/10">
                <img
                  src={founderPortraitImage}
                  alt="K. Ibrahim"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="inline-block bg-tech-yellow text-tech-navy text-xs font-bold uppercase tracking-widest px-3 py-1 mb-4 font-poppins">
                  Founder &amp; CEO
                </span>
                <h1 className="font-syne text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-3">
                  K. Ibrahim
                </h1>
                <p className="font-nunito text-lg md:text-xl text-white/90 mb-5 max-w-2xl">
                  Full-stack Software Engineer &amp; HCI specialist — building digital experiences that perform from day one at iBK Digital Tech.
                </p>
                <div className="flex flex-wrap gap-3 text-sm font-poppins">
                  <span className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1.5">
                    <MapPin className="w-4 h-4" /> Coast, Kenya
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1.5">
                    <Globe className="w-4 h-4" /> Worldwide delivery
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-tech-red px-3 py-1.5">
                    24/7 Tech Support
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section className="py-14 md:py-20 bg-[#f5f1ea]">
          <div className="container mx-auto px-6 md:px-10 max-w-5xl">
            <h2 className="font-archivo text-3xl md:text-4xl uppercase tracking-tight mb-6 text-tech-navy">
              About the Founder
            </h2>
            <div className="font-nunito text-base md:text-lg text-tech-navy/85 space-y-4 leading-relaxed">
              <p>
                We're K. Ibrahim, a full-stack software engineer and Human-Computer Interaction specialist based on the coast of Kenya. We founded iBK Digital Tech to bring world-class digital products to founders, brands and businesses who deserve more than a template.
              </p>
              <p>
                Our focus is engineering websites, mobile apps and brand systems that load fast, rank on search, and convert visitors into customers — backed by 24/7 technical support and a personal commitment to every project We take on.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mt-10">
              {[
                { icon: Briefcase, label: "Years building", value: "5+" },
                { icon: Code2, label: "Projects shipped", value: "12+" },
                { icon: Heart, label: "Happy clients", value: "30+" },
              ].map((s) => (
                <div key={s.label} className="bg-white border-l-4 border-tech-red p-5 shadow-sm">
                  <s.icon className="w-6 h-6 text-tech-blue mb-2" />
                  <div className="font-syne text-3xl font-black text-tech-navy">{s.value}</div>
                  <div className="font-poppins text-xs uppercase tracking-wider text-tech-navy/70">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills / Expertise */}
        <section className="py-14 md:py-20 bg-white">
          <div className="container mx-auto px-6 md:px-10 max-w-5xl">
            <h2 className="font-archivo text-3xl md:text-4xl uppercase tracking-tight mb-8 text-tech-navy">
              Expertise
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { icon: Code2, t: "Full-stack Engineering", d: "React, TypeScript, Node, Supabase, modern web architecture." },
                { icon: GraduationCap, t: "HCI &amp; UX Design", d: "Research-driven interfaces that feel intuitive on every device." },
                { icon: Award, t: "Brand Identity", d: "Logos, design systems, and brand voice that command attention." },
                { icon: Briefcase, t: "Product Strategy", d: "Launch playbooks for founders shipping their first MVP." },
              ].map((sk) => (
                <div key={sk.t} className="flex gap-4 p-5 bg-[#f5f1ea] border-t-4 border-tech-blue">
                  <sk.icon className="w-7 h-7 text-tech-red shrink-0" />
                  <div>
                    <div className="font-poppins font-bold text-tech-navy mb-1" dangerouslySetInnerHTML={{ __html: sk.t }} />
                    <div className="font-nunito text-sm text-tech-navy/75" dangerouslySetInnerHTML={{ __html: sk.d }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Company */}
        <section className="py-14 md:py-20 bg-tech-navy text-white">
          <div className="container mx-auto px-6 md:px-10 max-w-5xl">
            <span className="inline-block bg-tech-red text-white text-xs font-bold uppercase tracking-widest px-3 py-1 mb-4 font-poppins">
              The Company
            </span>
            <h2 className="font-archivo text-3xl md:text-4xl uppercase tracking-tight mb-6">
              iBK Digital Tech
            </h2>
            <p className="font-nunito text-base md:text-lg text-white/85 leading-relaxed max-w-3xl mb-8">
              iBK Digital Tech is an independent digital studio delivering custom websites, mobile apps, brand systems and online IT services. We work with startups, SMEs and creators across Kenya and beyond — combining engineering depth with brand thinking to ship products that actually move the needle.
            </p>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
              {[
                { l: "Founded", v: "Coast, Kenya" },
                { l: "Response time", v: "Under 10 minutes" },
                { l: "Support", v: "24/7" },
                { l: "Currency", v: "KES &amp; USD" },
                { l: "Delivery", v: "Worldwide" },
                { l: "Specialty", v: "Web · Apps · Brand" },
              ].map((m) => (
                <div key={m.l} className="bg-white/5 border border-white/10 p-4">
                  <div className="font-poppins text-[11px] uppercase tracking-widest text-tech-yellow">{m.l}</div>
                  <div className="font-syne text-lg font-bold mt-1" dangerouslySetInnerHTML={{ __html: m.v }} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="py-14 md:py-20 bg-[#f5f1ea]">
          <div className="container mx-auto px-6 md:px-10 max-w-5xl">
            <h2 className="font-archivo text-3xl md:text-4xl uppercase tracking-tight mb-8 text-tech-navy">
              Get in touch
            </h2>
            <div className="grid md:grid-cols-3 gap-4 mb-8">
              <a href="https://wa.me/254757033657" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 p-5 bg-white border-l-4 border-[#25D366] hover:shadow-lg transition-shadow">
                <Phone className="w-5 h-5 text-tech-navy" />
                <div>
                  <div className="font-poppins text-xs uppercase tracking-wider text-tech-navy/70">WhatsApp</div>
                  <div className="font-syne font-bold text-tech-navy">+254 757 033657</div>
                </div>
              </a>
              <a href="mailto:ibrahktech@gmail.com"
                className="flex items-center gap-3 p-5 bg-white border-l-4 border-tech-blue hover:shadow-lg transition-shadow">
                <Mail className="w-5 h-5 text-tech-navy" />
                <div>
                  <div className="font-poppins text-xs uppercase tracking-wider text-tech-navy/70">Email</div>
                  <div className="font-syne font-bold text-tech-navy">ibrahktech@gmail.com</div>
                </div>
              </a>
              <div className="flex items-center gap-3 p-5 bg-white border-l-4 border-tech-red">
                <MapPin className="w-5 h-5 text-tech-navy" />
                <div>
                  <div className="font-poppins text-xs uppercase tracking-wider text-tech-navy/70">Location</div>
                  <div className="font-syne font-bold text-tech-navy">Coast, Kenya</div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-5">
              {[
                { icon: SiWhatsapp, href: 'https://wa.me/254757033657', color: 'text-[#25D366]', label: 'WhatsApp' },
                { icon: Facebook, href: 'https://www.facebook.com/share/1GGrTYQqWE/', color: 'text-[#1877F2]', label: 'Facebook' },
                { icon: Instagram, href: 'https://www.instagram.com/officialahim11.ke', color: 'text-[#E4405F]', label: 'Instagram' },
                { icon: SiX, href: 'https://x.com/ibrahim11_tech', color: 'text-tech-navy', label: 'X' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/ibrah-k-tech-aa6866258', color: 'text-[#0A66C2]', label: 'LinkedIn' },
                { icon: SiTiktok, href: 'https://www.tiktok.com/@ibkdigitaltech', color: 'text-[#ff0050]', label: 'TikTok' },
              ].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                  className="hover:scale-125 transition-transform">
                  <s.icon className={`w-6 h-6 ${s.color}`} />
                </a>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/booking" className="inline-flex items-center px-7 py-3.5 bg-tech-blue text-white font-poppins font-bold uppercase tracking-wider hover:bg-tech-navy transition-colors">
                Start a project
              </Link>
              <Link to="/store" className="inline-flex items-center px-7 py-3.5 bg-tech-navy text-white font-poppins font-bold uppercase tracking-wider hover:bg-tech-red transition-colors">
                View projects
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SubpageFooter />
    </div>
  );
};

export default Profile;
