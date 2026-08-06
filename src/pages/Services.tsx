import Navigation from "@/components/Navigation";
import SubpageFooter from "@/components/SubpageFooter";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Link } from "react-router-dom";
import { Globe, Smartphone, Palette, Server, ArrowRight, Monitor, Code2, Brush, Database, ChevronLeft, ChevronRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

const Services = () => {
  useScrollReveal();

  const banners = [
    { img: "/lovable-uploads/service-ad-web.jpg", href: "#service-web", alt: "Website Development" },
    { img: "/lovable-uploads/service-ad-mobile.jpg", href: "#service-mobile", alt: "Mobile App Development" },
    { img: "/lovable-uploads/service-ad-graphics.jpg", href: "#service-graphics", alt: "Graphics Design" },
    { img: "/lovable-uploads/service-ad-it.jpg", href: "#service-it", alt: "Online IT Services" },
  ];
  const [bIdx, setBIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setBIdx((i) => (i + 1) % banners.length), 4500);
    return () => clearInterval(t);
  }, [banners.length]);


  const services = [
    {
      title: "Website Development",
      description: "Professional, responsive websites built with modern technologies. From business sites to e-commerce platforms, We deliver solutions that drive results.",
      icon: Globe,
      features: ["Custom Design", "Mobile Responsive", "SEO Optimized", "Fast Loading"],
      href: "/service/personal-brand-website",
      accent: "tech-yellow"
    },
    {
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications for iOS and Android. User-friendly interfaces with powerful functionality.",
      icon: Smartphone,
      features: ["iOS & Android", "Cross-Platform", "App Store Ready", "Push Notifications"],
      href: "/service/mobile-app-development",
      accent: "tech-blue"
    },
    {
      title: "Graphics Design",
      description: "Creative visual solutions including logos, branding, marketing materials, and digital graphics that make your brand stand out.",
      icon: Palette,
      features: ["Logo Design", "Brand Identity", "Marketing Materials", "Social Media Graphics"],
      href: "/service/business-logo-branding",
      accent: "tech-red"
    },
    {
      title: "Online IT Services",
      description: "Comprehensive digital services including domain registration, hosting setup, email configuration, and technical support.",
      icon: Server,
      features: ["Domain & Hosting", "Email Setup", "Tech Support", "Cloud Services"],
      href: "/service/online-it-services",
      accent: "tech-orange"
    }
  ];

  const additionalServices = [
    { icon: Monitor, title: "UI/UX Design", description: "User-centered interface design" },
    { icon: Code2, title: "Web Maintenance", description: "Regular updates and support" },
    { icon: Brush, title: "Digital Marketing", description: "Social media and SEO services" },
    { icon: Database, title: "Database Solutions", description: "Data management and optimization" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-[10rem] md:pt-[8.5rem] pb-20 bg-tech-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,193,7,0.08)_0%,transparent_50%,rgba(33,150,243,0.08)_100%)]" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-tech-yellow/10 border border-tech-yellow/30 text-tech-yellow text-sm font-bold uppercase tracking-widest rounded-full mb-8">
              <span className="w-2 h-2 rounded-full bg-tech-yellow animate-pulse" />
              Professional Services
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight font-poppins">
              Digital Solutions
              <span className="block text-tech-yellow mt-2">That Deliver Results</span>
            </h1>
            <p className="text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
              From web development to graphics design, We offer comprehensive digital services 
              tailored to help your business grow and succeed online.
            </p>
          </div>
        </div>
      </section>

      {/* Sliding service banners */}
      <section className="py-10 md:py-14 bg-muted/30">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex items-end justify-between mb-4">
            <div>
              <div className="inline-flex items-center gap-2 text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] text-tech-red mb-2">
                <span className="w-6 h-px bg-tech-red" />
                Featured Services
              </div>
              <h2 className="font-poppins text-2xl md:text-3xl font-bold text-foreground">What we build for you</h2>
            </div>
            <a
              href="https://wa.me/254757033657"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 text-sm font-bold text-tech-navy dark:text-tech-yellow"
            >
              <Phone className="w-4 h-4" />
              +254 757 033 657
            </a>
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-[0_20px_60px_-20px_rgba(0,0,0,0.4)] ring-1 ring-border">
            <div className="relative aspect-[5/2] md:aspect-[16/5] bg-black">
              {banners.map((b, i) => (
                <a
                  key={b.alt}
                  href={b.href}
                  className={`absolute inset-0 transition-opacity duration-700 ${i === bIdx ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                >
                  <img src={b.img} alt={b.alt} className="w-full h-full object-cover" loading="lazy" />
                </a>
              ))}
              <button
                onClick={() => setBIdx((i) => (i - 1 + banners.length) % banners.length)}
                className="absolute left-2 md:left-3 top-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition-colors"
                aria-label="Previous banner"
              >
                <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
              </button>
              <button
                onClick={() => setBIdx((i) => (i + 1) % banners.length)}
                className="absolute right-2 md:right-3 top-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition-colors"
                aria-label="Next banner"
              >
                <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
              </button>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {banners.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setBIdx(i)}
                    className={`h-1.5 rounded-full transition-all ${i === bIdx ? 'w-6 bg-tech-yellow' : 'w-1.5 bg-white/60'}`}
                    aria-label={`Go to banner ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Services Grid */}

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              const colorMap: Record<string, { bg: string; text: string; border: string }> = {
                "tech-yellow": { bg: "bg-tech-yellow", text: "text-tech-navy", border: "border-tech-yellow" },
                "tech-blue": { bg: "bg-tech-blue", text: "text-white", border: "border-tech-blue" },
                "tech-red": { bg: "bg-tech-red", text: "text-white", border: "border-tech-red" },
                "tech-orange": { bg: "bg-orange-500", text: "text-white", border: "border-orange-500" },
              };
              const colors = colorMap[service.accent] || colorMap["tech-yellow"];
              
              const ids = ["service-web", "service-mobile", "service-graphics", "service-it"];
              return (
                <div 
                  key={index}
                  id={ids[index]}
                  className="group bg-card border-2 border-border rounded-2xl overflow-hidden hover:border-tech-yellow transition-all duration-500 hover:shadow-2xl scroll-zoom-in scroll-mt-28"
                >
                  {/* Card Header with Icon */}
                  <div className="p-8 border-b border-border">
                    <div className="flex items-start gap-5">
                      <div className={`w-16 h-16 rounded-2xl ${colors.bg} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className={`w-8 h-8 ${colors.text}`} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-foreground mb-3 font-poppins">{service.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Features */}
                  <div className="p-8 bg-muted/30">
                    <div className="grid grid-cols-2 gap-4 mb-8">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-3 text-sm font-medium text-foreground">
                          <span className={`w-2 h-2 rounded-full ${colors.bg}`} />
                          {feature}
                        </div>
                      ))}
                    </div>
                    
                    <Link to={service.href}>
                      <Button 
                        className={`w-full ${colors.bg} ${colors.text} hover:opacity-90 transition-all duration-300 font-bold text-base py-6 rounded-xl`}
                      >
                        VIEW DETAILS
                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-poppins">Additional Services</h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg">
              Beyond our core offerings, We provide specialized solutions to meet your unique needs.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div 
                  key={index}
                  className="bg-card border-2 border-border rounded-2xl p-8 text-center hover:border-tech-yellow hover:shadow-xl transition-all duration-300 group scroll-zoom-in"
                >
                  <div className="w-16 h-16 rounded-2xl bg-tech-navy dark:bg-tech-yellow/20 flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-8 h-8 text-white dark:text-tech-yellow" />
                  </div>
                  <h3 className="font-bold text-lg text-foreground mb-2 font-poppins">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-tech-navy">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-white/70 max-w-xl mx-auto mb-8">
            Let's discuss how We can help bring your ideas to life with professional digital solutions.
          </p>
          <Link to="/booking">
            <Button size="lg" className="bg-tech-yellow text-tech-navy hover:bg-tech-yellow/90 font-bold uppercase tracking-wide px-8">
              GET IN TOUCH
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      <SubpageFooter />
    </div>
  );
};

export default Services;