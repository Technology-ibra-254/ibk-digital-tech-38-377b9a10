import Navigation from "@/components/Navigation";
import SubpageFooter from "@/components/SubpageFooter";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MapPin, Mail, Phone, Briefcase, GraduationCap, Award, Code2, Heart, Globe } from "lucide-react";
import { SiWhatsapp, SiX, SiTiktok } from "react-icons/si";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import profileBackgroundImage from "@/assets/profile-hero.jpg.asset.json";
import profilePortraitImage from "@/assets/profile-founder.jpg.asset.json";

const Profile = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="fixed top-0 left-0 right-0 z-[100]">
        <Navigation />
      </div>

      <main className="pt-[10rem] md:pt-[7.5rem]">
        {/* Hero */}
        <section className="relative isolate overflow-hidden border-b border-border bg-band">
          <img
            src={profileBackgroundImage.url}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-[68%_55%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-tech-navy/95 via-tech-navy/85 to-tech-navy/60" />
          <div className="container relative mx-auto grid min-h-[38rem] items-center gap-8 px-6 py-12 md:min-h-[36rem] md:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.75fr)] md:px-10 md:py-16">
            <div className="max-w-2xl text-tech-white">
                <span className="inline-block bg-tech-white text-tech-navy text-xs font-bold uppercase tracking-widest px-3 py-1 mb-4 font-poppins">
                  Founder and Lead Developer
                </span>
                <h1 className="text-3xl md:text-4xl leading-tight mb-3">
                  K. Ibrahim
                </h1>
                <p className="font-nunito text-lg md:text-xl text-tech-white/90 mb-5 max-w-2xl">
                  Full-stack Software Engineer &amp; HCI specialist — building digital experiences that perform from day one at iBK Digital Tech.
                </p>
                <div className="flex flex-wrap gap-3 text-sm font-poppins">
                  <span className="inline-flex items-center gap-1.5 bg-tech-white text-tech-navy px-3 py-1.5">
                    <MapPin className="w-4 h-4" /> Coast, Kenya
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-tech-white text-tech-navy px-3 py-1.5">
                    <Globe className="w-4 h-4" /> Worldwide delivery
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-tech-white text-tech-navy px-3 py-1.5">
                    24/7 Tech Support
                  </span>
                </div>
            </div>
            <img
              src={profilePortraitImage.url}
              alt="K. Ibrahim, Founder and Lead Developer of iBK Digital Tech"
              className="mx-auto aspect-[4/5] w-full max-w-[17rem] border border-border object-cover object-center md:max-w-[21rem]"
            />
          </div>
        </section>

        {/* About */}
        <section className="py-14 md:py-20 bg-background">
          <div className="container mx-auto px-6 md:px-10 max-w-5xl">
            <h2 className="text-3xl mb-6 text-foreground">
              About the Founder
            </h2>
            <div className="font-nunito text-base md:text-lg text-muted-foreground space-y-4 leading-relaxed">
              <p>
                K. Ibrahim is a full-stack software engineer and Human-Computer Interaction specialist based on the coast of Kenya. He founded iBK Digital Tech to bring world-class digital products to founders, brands and businesses who deserve more than a template.
              </p>
              <p>
                Our focus is engineering websites, mobile apps and brand systems that load fast, rank on search, and convert visitors into customers — backed by 24/7 technical support and a personal commitment to every project we take on.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mt-10">
              {[
                { icon: Briefcase, label: "Years building", value: "5+" },
                { icon: Code2, label: "Projects shipped", value: "12+" },
                { icon: Heart, label: "Happy clients", value: "30+" },
              ].map((s) => (
                <div key={s.label} className="bg-card border border-border rounded-lg p-6">
                  <s.icon className="w-6 h-6 text-primary mb-2" />
                  <div className="font-syne text-3xl font-black text-foreground">{s.value}</div>
                  <div className="font-poppins text-xs uppercase tracking-wider text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills / Expertise */}
        <section className="py-14 md:py-20 bg-card">
          <div className="container mx-auto px-6 md:px-10 max-w-5xl">
            <h2 className="text-3xl mb-8 text-foreground">
              Expertise
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { icon: Code2, t: "Full-stack Engineering", d: "React, TypeScript, Node, Supabase, modern web architecture." },
                { icon: GraduationCap, t: "HCI &amp; UX Design", d: "Research-driven interfaces that feel intuitive on every device." },
                { icon: Award, t: "Brand Identity", d: "Logos, design systems, and brand voice that command attention." },
                { icon: Briefcase, t: "Product Strategy", d: "Launch playbooks for founders shipping their first MVP." },
              ].map((sk) => (
                <div key={sk.t} className="flex gap-4 p-5 bg-card border border-border rounded-lg">
                  <sk.icon className="w-7 h-7 text-primary shrink-0" />
                  <div>
                    <div className="font-poppins font-bold text-foreground mb-1" dangerouslySetInnerHTML={{ __html: sk.t }} />
                    <div className="font-nunito text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: sk.d }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Company */}
        <section className="py-14 md:py-20 bg-band text-foreground">
          <div className="container mx-auto px-6 md:px-10 max-w-5xl">
            <span className="inline-block bg-muted text-foreground text-xs font-bold uppercase tracking-widest px-3 py-1 mb-4 font-poppins">
              The Company
            </span>
            <h2 className="text-3xl mb-6">
              iBK Digital Tech
            </h2>
            <p className="font-nunito text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl mb-8">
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
                <div key={m.l} className="bg-card border border-border p-4">
                  <div className="font-poppins text-[11px] uppercase tracking-widest text-primary">{m.l}</div>
                  <div className="font-syne text-lg font-bold mt-1" dangerouslySetInnerHTML={{ __html: m.v }} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="py-14 md:py-20 bg-background">
          <div className="container mx-auto px-6 md:px-10 max-w-5xl">
            <h2 className="text-3xl mb-8 text-foreground">
              Get in touch
            </h2>
            <div className="grid md:grid-cols-3 gap-4 mb-8">
              <a href="https://wa.me/254757033657" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 p-5 bg-card rounded-lg border border-border hover:border-primary transition-colors">
                <Phone className="w-5 h-5 text-foreground" />
                <div>
                  <div className="font-poppins text-xs uppercase tracking-wider text-muted-foreground">WhatsApp</div>
                  <div className="font-syne font-bold text-foreground">+254 757 033657</div>
                </div>
              </a>
              <a href="mailto:ibrahktech@gmail.com"
                className="flex items-center gap-3 p-5 bg-card rounded-lg border border-border hover:border-primary transition-colors">
                <Mail className="w-5 h-5 text-foreground" />
                <div>
                  <div className="font-poppins text-xs uppercase tracking-wider text-muted-foreground">Email</div>
                  <div className="font-syne font-bold text-foreground">ibrahktech@gmail.com</div>
                </div>
              </a>
              <div className="flex items-center gap-3 p-5 bg-card rounded-lg border border-border">
                <MapPin className="w-5 h-5 text-foreground" />
                <div>
                  <div className="font-poppins text-xs uppercase tracking-wider text-muted-foreground">Location</div>
                  <div className="font-syne font-bold text-foreground">Coast, Kenya</div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-5">
              {[
                { icon: SiWhatsapp, href: 'https://wa.me/254757033657', color: 'text-primary', label: 'WhatsApp' },
                { icon: Facebook, href: 'https://www.facebook.com/share/1GGrTYQqWE/', color: 'text-primary', label: 'Facebook' },
                { icon: Instagram, href: 'https://www.instagram.com/officialahim11.ke', color: 'text-primary', label: 'Instagram' },
                { icon: SiX, href: 'https://x.com/ibrahim11_tech', color: 'text-foreground', label: 'X' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/ibrah-k-tech-aa6866258', color: 'text-primary', label: 'LinkedIn' },
                { icon: SiTiktok, href: 'https://www.tiktok.com/@ibkdigitaltech', color: 'text-primary', label: 'TikTok' },
              ].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                  className="hover:text-primary transition-colors">
                  <s.icon className={`w-6 h-6 ${s.color}`} />
                </a>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild className="rounded-sm"><Link to="/booking">
                Start a project
              </Link></Button>
              <Button asChild variant="outline" className="rounded-sm"><Link to="/store">
                View projects
              </Link></Button>
            </div>
          </div>
        </section>
      </main>

      <SubpageFooter />
    </div>
  );
};

export default Profile;
