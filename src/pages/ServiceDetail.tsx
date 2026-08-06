import { useParams, useNavigate, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, CheckCircle, Zap, Shield, Star, Clock, Target, Layers, Users, Palette, Monitor } from "lucide-react";
import Navigation from "@/components/Navigation";
import SubpageFooter from "@/components/SubpageFooter";
import CrossfadeSlideshow from "@/components/CrossfadeSlideshow";
import { useScrollReveal } from "@/hooks/useScrollReveal";

interface ServiceInfo {
  title: string;
  fullDescription: string;
  features: string[];
  price: string;
  images: string[];
  heroImage: string;
  whatsappMessage: string;
  aboutTitle: string;
  featuresTitle: string;
  layoutStyle: 'default' | 'steps' | 'cards' | 'timeline' | 'split' | 'highlight' | 'checklist' | 'grid' | 'process';
  extraContent?: string;
}

const serviceData: Record<string, ServiceInfo> = {
  "personal-brand-website": {
    title: "Personal Brand Website",
    aboutTitle: "Build Your Digital Identity",
    featuresTitle: "Everything You Get",
    layoutStyle: "steps",
    fullDescription: "Create a stunning personal brand website that showcases your unique identity and professional presence. Our custom websites feature modern, responsive designs that adapt seamlessly across all devices, ensuring your brand looks perfect everywhere. We incorporate SEO optimization to boost your online visibility, integrated content management for easy updates, and professional layouts that highlight your skills and achievements. Each website includes domain setup, hosting configuration, and ongoing support to ensure your digital presence remains strong.",
    features: [
      "Modern responsive design that works on all devices",
      "Professional layouts tailored to your brand",
      "Mobile-optimized user experience",
      "SEO optimization for better search rankings",
      "Easy-to-use content management system",
      "Domain & hosting setup included",
      "SSL certificate for security",
      "Social media integration",
      "Contact forms and interactive elements",
      "Analytics integration to track visitors"
    ],
    price: "KES 20,000 – 35,000",
    images: [
      "/lovable-uploads/845bf925-4841-42fe-9c34-a4be988d588c.png",
      "/lovable-uploads/3ad02aed-eb2d-4452-a90d-60aa8d6a7d07.png",
      "/lovable-uploads/1172e4cb-d129-4b36-b48e-68c63f306d33.png",
      "/lovable-uploads/52fd1f69-c460-4ae0-8992-4897140e601d.png"
    ],
    heroImage: "/lovable-uploads/845bf925-4841-42fe-9c34-a4be988d588c.png",
    whatsappMessage: "Hi! I'm interested in the Personal Brand Website service. Can you provide more details and a custom quote?",
    extraContent: "Your website is your 24/7 salesperson. We make sure it represents you at your best — with fast load times, clean design, and clear messaging that converts visitors into clients."
  },
  "mobile-app-development": {
    title: "Mobile App Development",
    aboutTitle: "From Concept to App Store",
    featuresTitle: "The Development Process",
    layoutStyle: "timeline",
    fullDescription: "Transform your ideas into powerful mobile applications that engage users and drive results. Our mobile app development services cover both iOS and Android platforms using cutting-edge cross-platform technologies. We focus on creating intuitive, user-friendly interfaces combined with robust backend systems to deliver exceptional mobile experiences. From concept to deployment, We handle every aspect of your app development journey, including design, development, testing, and app store submission.",
    features: [
      "Discovery & Planning — Understanding your vision and goals",
      "UI/UX Design — Crafting intuitive, beautiful interfaces",
      "Cross-Platform Development — iOS and Android from one codebase",
      "Backend Integration — Secure APIs and cloud services",
      "User Authentication — Login, registration, and profiles",
      "Push Notifications — Keep users engaged in real-time",
      "Payment Integration — Seamless in-app transactions",
      "Quality Testing — Thorough testing across devices",
      "App Store Submission — Guided deployment to stores",
      "Ongoing Support — Maintenance and feature updates"
    ],
    price: "KES 35,000 – 50,000",
    images: [
      "/lovable-uploads/mobile-app-food-ui-new.png",
      "/lovable-uploads/2a6a51f5-c09f-4ea2-83db-bd4f6e151b77.png",
      "/lovable-uploads/f7e40f50-1c5d-4c76-9144-4884e1d92ff3.png",
      "/lovable-uploads/186db623-5bbc-4bd2-ba71-d5d972a3f379.png",
      "/lovable-uploads/2b147351-496c-4dcf-b302-f4025f81a4a7.png"
    ],
    heroImage: "/lovable-uploads/mobile-app-food-ui-new.png",
    whatsappMessage: "Hi! I'm interested in Mobile App Development services. Can you provide more details and a custom quote?",
    extraContent: "We build apps that users love — fast, reliable, and designed for real-world use. Every app goes through rigorous testing before launch."
  },
  "e-commerce-solutions": {
    title: "E-Commerce Solutions",
    aboutTitle: "Your Online Store, Built to Sell",
    featuresTitle: "Platform Capabilities",
    layoutStyle: "cards",
    fullDescription: "Launch your online store with our comprehensive e-commerce solutions designed to maximize sales and enhance customer experience. We build fully-featured online stores with secure payment processing, inventory management, and customer relationship tools. Our e-commerce platforms are optimized for conversions, mobile-friendly, and equipped with all the features you need to run a successful online business. From product catalogs to order fulfillment, We've got you covered.",
    features: [
      "Complete product catalog management",
      "Secure payment gateway integration (M-Pesa, cards, etc.)",
      "Inventory tracking and management",
      "Order processing and fulfillment system",
      "Customer account management",
      "Shopping cart and checkout optimization",
      "Mobile-responsive design",
      "SEO-optimized product pages",
      "Email notifications and receipts",
      "Analytics and sales reporting"
    ],
    price: "KES 25,000 – 45,000",
    images: [
      "/lovable-uploads/630fb8b0-f132-4b6c-8709-2eb3de957b62.png",
      "/lovable-uploads/7961d3c3-7412-43b9-9403-6de69377afaa.png",
      "/lovable-uploads/d8e09b11-25a4-4584-b585-d778a1c8bf9e.png",
      "/lovable-uploads/638b1116-4fd1-471a-b9dd-dce5ef49ac33.png",
      "/lovable-uploads/cf6e3bcf-02db-42cd-b747-c04e70ee669d.png"
    ],
    heroImage: "/lovable-uploads/ecommerce-hero.jpg",
    whatsappMessage: "Hi! I'm interested in E-Commerce Solutions. Can you provide more details and a custom quote?"
  },
  "professional-resume-design": {
    title: "Professional Resume Design",
    aboutTitle: "Stand Out from the Crowd",
    featuresTitle: "What's in Your Package",
    layoutStyle: "checklist",
    fullDescription: "Stand out from the competition with professionally designed resumes that showcase your skills and experience effectively. Our resume designs are ATS-friendly, ensuring they pass through applicant tracking systems while maintaining visual appeal. We offer modern templates tailored to your industry, with unlimited revisions to ensure your complete satisfaction. Whether you're a fresh graduate or an experienced professional, We'll create a resume that opens doors to opportunities.",
    features: [
      "Modern, professional templates",
      "ATS-friendly formatting",
      "Industry-specific designs",
      "Professional layouts that highlight key skills",
      "Quick 24-48 hour turnaround",
      "Unlimited revisions included",
      "Multiple format options (PDF, Word)",
      "Cover letter design available",
      "LinkedIn profile optimization tips",
      "Career consultation included"
    ],
    price: "KES 500",
    images: [
      "/lovable-uploads/c70be61e-8d81-42a2-98a3-12ecbadff340.png",
      "/lovable-uploads/604c1831-5f7c-4ae1-ba49-9079deb00b55.png",
      "/lovable-uploads/721bab05-c6ae-46f3-aed4-b89160a83a06.png",
      "/lovable-uploads/bfcce9bf-ed8a-45d4-b783-cbe096192286.png"
    ],
    heroImage: "/lovable-uploads/c70be61e-8d81-42a2-98a3-12ecbadff340.png",
    whatsappMessage: "Hi! I'm interested in Professional Resume Design. Can you provide more details?",
    extraContent: "A great resume gets you interviews. We design resumes that pass ATS filters AND impress human recruiters — the best of both worlds."
  },
  "business-logo-branding": {
    title: "Business Logo & Branding",
    aboutTitle: "Crafting Your Brand Story",
    featuresTitle: "Deliverables",
    layoutStyle: "highlight",
    fullDescription: "Create a memorable and impactful brand identity that resonates with your target audience. Our branding services go beyond just logo design – We develop comprehensive brand guidelines that ensure consistency across all your marketing materials. From color palettes to typography, We craft every element to reflect your brand's personality and values. Our designs are versatile, scalable, and timeless, ensuring your brand stands out in today's competitive market.",
    features: [
      "Custom logo design with multiple concepts",
      "Complete brand color scheme development",
      "Typography and font selection",
      "Brand style guidelines document",
      "Business card design",
      "Social media branding kit",
      "Letterhead and stationery design",
      "Multiple file formats (PNG, SVG, AI, etc.)",
      "Unlimited revisions until satisfied",
      "Brand usage guidelines"
    ],
    price: "KES 1,000 – 1,500",
    images: [
      "/lovable-uploads/5433e737-ad07-4277-85f3-ac27a162b442.png",
      "/lovable-uploads/ebd6cf4c-ad01-468a-abd0-eee2743f305c.png",
      "/lovable-uploads/2f1227ec-d7bf-4149-b2cc-484019dca876.png",
      "/lovable-uploads/a623589c-f6d8-4b6f-889b-f5c3974209cb.png"
    ],
    heroImage: "/lovable-uploads/5433e737-ad07-4277-85f3-ac27a162b442.png",
    whatsappMessage: "Hi! I'm interested in Business Logo & Branding services. Can you provide more details?",
    extraContent: "Your logo is the face of your business. We design logos that are memorable, scalable, and tell your brand's story at a glance."
  },
  "marketing-materials": {
    title: "Marketing Materials",
    aboutTitle: "Designs That Drive Action",
    featuresTitle: "What We Create for You",
    layoutStyle: "grid",
    fullDescription: "Promote your business effectively with professionally designed marketing materials that capture attention and drive action. From business cards to large-format banners, We create print-ready designs that maintain brand consistency while achieving your marketing goals. Our designs are optimized for both digital and print use, ensuring versatility across all your promotional channels. We understand the importance of first impressions and create materials that leave lasting impact.",
    features: [
      "Business card design and printing coordination",
      "Eye-catching posters and flyers",
      "Professional brochures and catalogues",
      "Social media graphics and templates",
      "Banner designs for events and stores",
      "Print-ready file formats with bleeds",
      "Digital versions for online use",
      "Brand-consistent designs",
      "Quick turnaround times",
      "Multiple size variations"
    ],
    price: "KES 1,000",
    images: [
      "/lovable-uploads/70f64047-2774-4825-9ebc-eb89358aed3c.png",
      "/lovable-uploads/327bc82f-c8b5-4a46-a7ee-5eb64fe161a3.png",
      "/lovable-uploads/44f5a9ea-b5af-4953-a994-4156d8fb1282.png",
      "/lovable-uploads/921017d4-51f2-4104-94fc-a3db1aebc903.png"
    ],
    heroImage: "/lovable-uploads/70f64047-2774-4825-9ebc-eb89358aed3c.png",
    whatsappMessage: "Hi! I'm interested in Marketing Materials design. Can you provide more details?"
  },
  "online-it-services": {
    title: "Online IT Services",
    aboutTitle: "Hassle-Free Government Services",
    featuresTitle: "Services We Handle",
    layoutStyle: "process",
    fullDescription: "Simplify your business registration and compliance needs with our comprehensive online IT services. We handle all government digital services including KRA registration, company formation, and various licensing requirements. We ensure fast, accurate processing of your documentation with professional guidance throughout the process. We understand Kenyan business requirements and navigate the bureaucracy efficiently, saving you time and hassle while ensuring full compliance.",
    features: [
      "KRA PIN registration and certificates",
      "Complete eCitizen services assistance",
      "24-hour company registration",
      "Business name registration and search",
      "Tax compliance certificates",
      "AGPO registration for government tenders",
      "NCA contractor licenses application",
      "Cyber cafe documentation services",
      "Professional guidance throughout",
      "Fast processing and delivery"
    ],
    price: "KES 500 – 1,000",
    images: [
      "/lovable-uploads/28c9adb2-d347-4180-beac-a6f844c16e21.png",
      "/lovable-uploads/45fce9f4-dc13-46ef-bbcf-24e54047a58b.png",
      "/lovable-uploads/4e378a88-a7ad-4d84-970e-ee2ba1425519.png",
      "/lovable-uploads/d29274fe-9308-460f-95d7-37deb7bdd5f9.png"
    ],
    heroImage: "/lovable-uploads/28c9adb2-d347-4180-beac-a6f844c16e21.png",
    whatsappMessage: "Hi! I'm interested in Online IT Services. Can you provide more details?",
    extraContent: "Don't waste hours navigating government portals. We handle the entire process — from application to delivery — so you can focus on running your business."
  },
  "online-services": {
    title: "Online Services",
    aboutTitle: "Hassle-Free Government Services",
    featuresTitle: "Services We Handle",
    layoutStyle: "process",
    fullDescription: "Simplify your business registration and compliance needs with our comprehensive online IT services. We handle all government digital services including KRA registration, company formation, and various licensing requirements. We ensure fast, accurate processing of your documentation with professional guidance throughout the process. We understand Kenyan business requirements and navigate the bureaucracy efficiently, saving you time and hassle while ensuring full compliance.",
    features: [
      "KRA PIN registration and certificates",
      "Complete eCitizen services assistance",
      "24-hour company registration",
      "Business name registration and search",
      "Tax compliance certificates",
      "AGPO registration for government tenders",
      "NCA contractor licenses application",
      "Cyber cafe documentation services",
      "Professional guidance throughout",
      "Fast processing and delivery"
    ],
    price: "KES 500 – 1,000",
    images: [
      "/lovable-uploads/28c9adb2-d347-4180-beac-a6f844c16e21.png",
      "/lovable-uploads/45fce9f4-dc13-46ef-bbcf-24e54047a58b.png",
      "/lovable-uploads/4e378a88-a7ad-4d84-970e-ee2ba1425519.png",
      "/lovable-uploads/d29274fe-9308-460f-95d7-37deb7bdd5f9.png"
    ],
    heroImage: "/lovable-uploads/28c9adb2-d347-4180-beac-a6f844c16e21.png",
    whatsappMessage: "Hi! I'm interested in Online IT Services. Can you provide more details?",
    extraContent: "Don't waste hours navigating government portals. We handle the entire process — from application to delivery — so you can focus on running your business."
  },
  "online-stream-service": {
    title: "Online Stream Service",
    aboutTitle: "Premium Entertainment Access",
    featuresTitle: "What You Enjoy",
    layoutStyle: "split",
    fullDescription: "Access premium sports channels and entertainment content with our comprehensive streaming platform. Enjoy high-quality streaming across multiple devices with 24/7 availability. Our service provides reliable access to live sports events, matches, and entertainment content, ensuring you never miss your favorite games and shows. We offer flexible subscription plans to match your viewing needs and budget.",
    features: [
      "Premium sports channels access",
      "Live streaming of major sports events",
      "High-quality video streaming",
      "Multi-device support (phone, tablet, PC, smart TV)",
      "24/7 availability and reliability",
      "Multiple sports categories coverage",
      "User-friendly streaming interface",
      "Flexible subscription plans",
      "Regular content updates",
      "Technical support available"
    ],
    price: "Visit Streaming Hub for Pricing",
    images: [
      "/lovable-uploads/845bf925-4841-42fe-9c34-a4be988d588c.png",
      "/lovable-uploads/3ad02aed-eb2d-4452-a90d-60aa8d6a7d07.png"
    ],
    heroImage: "/lovable-uploads/845bf925-4841-42fe-9c34-a4be988d588c.png",
    whatsappMessage: "Hi! I'm interested in the Online Stream Service. Can you provide more details about subscription plans?"
  }
};

// Unique feature rendering per layout style
const renderFeatures = (service: ServiceInfo, accentColor: string, layoutStyle: string) => {
  switch (layoutStyle) {
    case 'steps':
      return (
        <div className="space-y-4">
          {service.features.map((feature, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center font-bold text-white font-poppins" style={{ backgroundColor: accentColor }}>
                {index + 1}
              </div>
              <div className="pt-2">
                <span className="text-foreground/80 font-nunito">{feature}</span>
              </div>
            </div>
          ))}
        </div>
      );

    case 'timeline':
      return (
        <div className="relative pl-8 border-l-2" style={{ borderColor: accentColor }}>
          {service.features.map((feature, index) => {
            const parts = feature.split(' — ');
            return (
              <div key={index} className="mb-6 relative">
                <div className="absolute -left-[2.55rem] top-1 w-4 h-4 rounded-full border-2 bg-background" style={{ borderColor: accentColor }} />
                {parts.length > 1 ? (
                  <>
                    <h4 className="font-bold text-foreground font-poppins text-sm">{parts[0]}</h4>
                    <p className="text-foreground/70 font-nunito text-sm mt-1">{parts[1]}</p>
                  </>
                ) : (
                  <span className="text-foreground/80 font-nunito">{feature}</span>
                )}
              </div>
            );
          })}
        </div>
      );

    case 'cards':
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {service.features.map((feature, index) => (
            <div key={index} className="p-4 border border-border/30 bg-background hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3">
                <Zap className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: accentColor }} />
                <span className="text-foreground/80 font-nunito text-sm">{feature}</span>
              </div>
            </div>
          ))}
        </div>
      );

    case 'checklist':
      return (
        <div className="space-y-3">
          {service.features.map((feature, index) => (
            <div key={index} className="flex items-center gap-3 p-3 bg-background border-b border-border/10">
              <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: accentColor }} />
              <span className="text-foreground/80 font-nunito">{feature}</span>
            </div>
          ))}
        </div>
      );

    case 'highlight':
      return (
        <div className="space-y-3">
          {service.features.map((feature, index) => (
            <div key={index} className="flex items-start gap-3 p-3 border-l-3" style={{ borderLeftWidth: '3px', borderColor: index % 2 === 0 ? accentColor : `${accentColor}80`, backgroundColor: index % 2 === 0 ? `${accentColor}08` : 'transparent' }}>
              <Star className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: accentColor }} />
              <span className="text-foreground/80 font-nunito">{feature}</span>
            </div>
          ))}
        </div>
      );

    case 'grid':
      return (
        <div className="grid grid-cols-2 gap-4">
          {service.features.map((feature, index) => (
            <div key={index} className="text-center p-4 border border-border/20">
              <div className="w-8 h-8 mx-auto mb-2 flex items-center justify-center font-bold text-xs text-white" style={{ backgroundColor: accentColor }}>
                {String.fromCharCode(65 + index)}
              </div>
              <span className="text-foreground/80 font-nunito text-sm">{feature}</span>
            </div>
          ))}
        </div>
      );

    case 'process':
      return (
        <div className="space-y-4">
          {service.features.map((feature, index) => (
            <div key={index} className="flex items-start gap-4 p-3" style={{ backgroundColor: index % 2 === 0 ? `${accentColor}08` : 'transparent' }}>
              <div className="w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ backgroundColor: accentColor }}>
                {index + 1}
              </div>
              <div className="pt-1.5">
                <span className="text-foreground/80 font-nunito">{feature}</span>
              </div>
            </div>
          ))}
        </div>
      );

    case 'split':
      return (
        <div className="space-y-2">
          {service.features.map((feature, index) => (
            <div key={index} className="flex items-center gap-3 p-3 border border-border/10">
              <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: accentColor }} />
              <span className="text-foreground/80 font-nunito">{feature}</span>
            </div>
          ))}
        </div>
      );

    default:
      return (
        <ul className="space-y-3">
          {service.features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <div className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0" style={{ backgroundColor: accentColor }} />
              <span className="text-foreground/80 font-nunito">{feature}</span>
            </li>
          ))}
        </ul>
      );
  }
};

const ServiceDetail = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const navigate = useNavigate();
  useScrollReveal();

  const serviceColors: Record<string, string> = {
    "personal-brand-website": "#8B0000",
    "mobile-app-development": "#B8860B",
    "e-commerce-solutions": "#1E3A8A",
    "professional-resume-design": "rgba(0, 31, 63, 0.95)",
    "business-logo-branding": "#8B0000",
    "marketing-materials": "#1E3A8A",
    "online-it-services": "#B8860B",
    "online-services": "#B8860B",
    "online-stream-service": "#8B0000",
  };

  const accentColor = serviceId ? serviceColors[serviceId] || "#8B0000" : "#8B0000";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [serviceId]);

  const service = serviceId ? serviceData[serviceId] : null;

  if (!service) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Service Not Found</h1>
          <Button onClick={() => {
            navigate('/');
            setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
          }}>
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-[10rem] md:pt-[8.5rem] pb-16 relative overflow-hidden scroll-reveal-up">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${service.heroImage})` }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white font-poppins">
              {service.title}
            </h1>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-10 md:py-14 scroll-reveal-up" style={{ backgroundColor: accentColor }}>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
              <div>
                <p className="text-white/80 text-sm uppercase tracking-widest mb-2 font-bold">Starting From</p>
                <p className="text-3xl md:text-4xl font-bold text-white font-poppins">
                  {service.price}
                </p>
              </div>
              <div className="hidden md:block w-px h-16 bg-white/30" />
              <div className="text-left max-w-md">
                <p className="text-white/90 text-sm leading-relaxed mb-2">
                  <strong>Flexible Payment Options:</strong> Pay via M-Pesa, bank transfer, or card. Deposits accepted to start your project.
                </p>
                <p className="text-white/70 text-xs">
                  Contact us for custom quotes and payment plans tailored to your needs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-background scroll-reveal-up">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Images */}
              {service.images.length > 0 && (
                <div className="scroll-reveal stagger-2">
                  <div className="rounded-lg overflow-hidden shadow-card">
                    <CrossfadeSlideshow 
                      images={service.images}
                      title={service.title}
                      autoplayDelay={4000}
                    />
                  </div>
                </div>
              )}

              {/* Description & Features */}
              <div className="scroll-reveal stagger-3">
                <h2 className="text-3xl font-bold mb-6 text-foreground font-poppins">{service.aboutTitle}</h2>
                <p className="text-lg text-foreground/80 mb-8 leading-relaxed font-nunito">
                  {service.fullDescription}
                </p>

                {service.extraContent && (
                  <div className="p-4 mb-8 border-l-4 bg-muted/30" style={{ borderColor: accentColor }}>
                    <p className="text-foreground/70 font-nunito italic text-sm">{service.extraContent}</p>
                  </div>
                )}

                <h3 className="text-2xl font-bold mb-4 text-foreground font-poppins">{service.featuresTitle}</h3>
                {renderFeatures(service, accentColor, service.layoutStyle)}

                <div className="mt-8 p-6 border-2" style={{ backgroundColor: accentColor, borderColor: `${accentColor}80` }}>
                  {serviceId === 'online-stream-service' ? (
                    <div className="space-y-3">
                      <Button 
                        size="lg"
                        className="w-full text-white font-bold font-poppins"
                        style={{ backgroundColor: accentColor, filter: 'brightness(1.2)' }}
                        asChild
                      >
                        <Link to="/streaming">
                          Visit Streaming Hub
                          <ArrowRight className="h-5 w-5 ml-2" />
                        </Link>
                      </Button>
                      <Button 
                        size="lg"
                        variant="outline"
                        className="w-full border-white text-white hover:bg-white/10 font-bold font-poppins"
                        asChild
                      >
                        <a 
                          href={`https://wa.me/254757033657?text=${encodeURIComponent(service.whatsappMessage)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Contact on WhatsApp
                          <ArrowRight className="h-5 w-5 ml-2" />
                        </a>
                      </Button>
                    </div>
                  ) : (
                    <Button 
                      size="lg"
                      className="w-full text-white font-bold font-poppins"
                      style={{ backgroundColor: accentColor, filter: 'brightness(1.1)' }}
                      onClick={() => navigate('/booking')}
                    >
                      Book This Service
                      <ArrowRight className="h-5 w-5 ml-2" />
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="scroll-reveal-up">
        <SubpageFooter />
      </section>
    </div>
  );
};

export default ServiceDetail;
