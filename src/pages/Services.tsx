import SlideGradients, { DEEP_GRADIENTS } from "@/components/SlideGradients";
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
    },
    {
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications for iOS and Android. User-friendly interfaces with powerful functionality.",
      icon: Smartphone,
      features: ["iOS & Android", "Cross-Platform", "App Store Ready", "Push Notifications"],
      href: "/service/mobile-app-development",
    },
    {
      title: "Graphics Design",
      description: "Creative visual solutions including logos, branding, marketing materials, and digital graphics that make your brand stand out.",
      icon: Palette,
      features: ["Logo Design", "Brand Identity", "Marketing Materials", "Social Media Graphics"],
      href: "/service/business-logo-branding",
    },
    {
      title: "Online IT Services",
      description: "Comprehensive digital services including domain registration, hosting setup, email configuration, and technical support.",
      icon: Server,
      features: ["Domain & Hosting", "Email Setup", "Tech Support", "Cloud Services"],
      href: "/service/online-it-services",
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
      <section className="pt-[8.75rem] md:pt-[7.25rem] pb-16 md:pb-20 win-blue relative isolate border-b border-border">
        <SlideGradients gradients={DEEP_GRADIENTS} active={bIdx} />
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-primary uppercase tracking-wide mb-3">Services</p>
            <h1 className="text-4xl md:text-5xl font-semibold text-foreground mb-5 leading-tight">
              Digital solutions that deliver results
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed mb-8">
              From web development to graphics design, We offer comprehensive digital services 
              tailored to help your business grow and succeed online.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/booking">
                <Button className="px-6">Book a service</Button>
              </Link>
              <a
                href="https://wa.me/254757033657"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline underline-offset-4"
              >
                <Phone className="w-4 h-4" />
                +254 757 033 657
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Sliding service banners */}
      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="mb-6">
            <p className="text-sm font-semibold text-primary uppercase tracking-wide mb-2">Featured</p>
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground">What we build for you</h2>
          </div>

          <div className="relative rounded-lg overflow-hidden border border-border shadow-sm">
            <div className="relative aspect-[5/2] md:aspect-[16/5] bg-muted">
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
                className="absolute left-2 md:left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-sm bg-background/90 hover:bg-background text-foreground border border-border flex items-center justify-center transition-colors"
                aria-label="Previous banner"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setBIdx((i) => (i + 1) % banners.length)}
                className="absolute right-2 md:right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-sm bg-background/90 hover:bg-background text-foreground border border-border flex items-center justify-center transition-colors"
                aria-label="Next banner"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {banners.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setBIdx(i)}
                    className={`h-1.5 rounded-full transition-all ${i === bIdx ? 'w-6 bg-primary' : 'w-1.5 bg-white/70'}`}
                    aria-label={`Go to banner ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Services Grid */}
      <section className="py-16 md:py-20 bg-band/60 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              const ids = ["service-web", "service-mobile", "service-graphics", "service-it"];
              return (
                <div 
                  key={index}
                  id={ids[index]}
                  className="group bg-card border border-border rounded-lg overflow-hidden hover:shadow-md hover:border-primary/40 transition-all duration-300 scroll-mt-28 flex flex-col"
                >
                  {/* Card Header with Icon */}
                  <div className="p-6 md:p-8 flex-1">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
                        <IconComponent className="w-8 h-8 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">{service.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                      </div>
                    </div>
                  
                    {/* Features */}
                    <div className="grid grid-cols-2 gap-3 mt-6">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2.5 text-sm text-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="px-6 md:px-8 pb-6 md:pb-8">
                    <Link to={service.href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4">
                      View details
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="mb-10">
              <p className="text-sm font-semibold text-primary uppercase tracking-wide mb-2">More</p>
              <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-3">Additional services</h2>
              <p className="text-muted-foreground max-w-xl">
                Beyond our core offerings, We provide specialized solutions to meet your unique needs.
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {additionalServices.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div 
                    key={index}
                    className="bg-card border border-border rounded-lg p-6 hover:shadow-md hover:border-primary/40 transition-all duration-300 group"
                  >
                    <div className="mb-4">
                      <IconComponent className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-1.5">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-band border-t border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
              Ready to start your project?
            </h2>
            <p className="text-muted-foreground mb-8">
              Let's discuss how We can help bring your ideas to life with professional digital solutions.
            </p>
            <Link to="/booking">
              <Button className="px-6">
                Get in touch
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <SubpageFooter />
    </div>
  );
};

export default Services;
