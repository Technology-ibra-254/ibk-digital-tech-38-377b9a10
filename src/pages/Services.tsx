import Navigation from "@/components/Navigation";
import SubpageFooter from "@/components/SubpageFooter";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Link } from "react-router-dom";
import { Globe, Smartphone, Palette, Server, ArrowRight, Monitor, Code2, Brush, Database } from "lucide-react";
import { Button } from "@/components/ui/button";

const Services = () => {
  useScrollReveal();

  const services = [
    {
      title: "Website Development",
      description: "Professional, responsive websites built with modern technologies. From business sites to e-commerce platforms, I deliver solutions that drive results.",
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
      <section className="pt-28 pb-16 bg-tech-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,193,7,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(33,150,243,0.1),transparent_50%)]" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-4 py-2 bg-tech-yellow/20 text-tech-yellow text-sm font-bold uppercase tracking-widest rounded-full mb-6">
              PROFESSIONAL SERVICES
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Digital Solutions
              <span className="block text-tech-yellow">That Deliver Results</span>
            </h1>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              From web development to graphics design, I offer comprehensive digital services 
              tailored to help your business grow and succeed online.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div 
                  key={index}
                  className="group bg-card border border-border rounded-xl overflow-hidden hover:border-tech-yellow/50 transition-all duration-300 hover:shadow-lg scroll-zoom-in"
                >
                  {/* Card Header */}
                  <div className={`p-6 border-b border-border bg-gradient-to-r from-${service.accent}/10 to-transparent`}>
                    <div className="flex items-start gap-4">
                      <div className={`w-14 h-14 rounded-xl bg-${service.accent}/20 flex items-center justify-center flex-shrink-0`}>
                        <IconComponent className={`w-7 h-7 text-${service.accent}`} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-foreground mb-2">{service.title}</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Features */}
                  <div className="p-6">
                    <div className="grid grid-cols-2 gap-3 mb-6">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm text-foreground/80">
                          <span className={`w-1.5 h-1.5 rounded-full bg-${service.accent}`} />
                          {feature}
                        </div>
                      ))}
                    </div>
                    
                    <Link to={service.href}>
                      <Button 
                        variant="outline" 
                        className="w-full group-hover:bg-tech-yellow group-hover:text-tech-navy group-hover:border-tech-yellow transition-all duration-300 font-semibold"
                      >
                        VIEW DETAILS
                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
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
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">ADDITIONAL SERVICES</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Beyond our core offerings, I provide specialized solutions to meet your unique needs.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div 
                  key={index}
                  className="bg-card border border-border rounded-lg p-6 text-center hover:border-tech-yellow/50 transition-all duration-300 hover:shadow-md scroll-zoom-in"
                >
                  <div className="w-12 h-12 rounded-lg bg-tech-navy/10 dark:bg-white/10 flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-6 h-6 text-tech-navy dark:text-tech-yellow" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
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
            Let's discuss how I can help bring your ideas to life with professional digital solutions.
          </p>
          <Link to="/send-message">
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