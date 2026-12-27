import { DEEP_GRADIENTS } from "@/components/SlideGradients";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Minus, Square, X } from "lucide-react";
import Navigation from "@/components/Navigation";
import SubpageFooter from "@/components/SubpageFooter";
import CrossfadeSlideshow from "@/components/CrossfadeSlideshow";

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
const renderFeatures = (features: string[]) => (
  <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {features.map((feature, index) => {
      const [title, ...rest] = feature.split(" — ");
      return (
        <li key={feature} className="bg-card border border-border rounded-2xl p-5 shadow-sm">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-primary-foreground mb-3">
            {index + 1}
          </span>
          <p className="font-semibold text-foreground leading-snug">{title}</p>
          {rest.length > 0 && <p className="mt-1 text-sm text-muted-foreground">{rest.join(" — ")}</p>}
        </li>
      );
    })}
  </ol>
);

const ServiceDetail = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const navigate = useNavigate();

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

  const [lead, ...more] = service.fullDescription.split(/(?<=\.)\s+/);
  const isStream = serviceId === "online-stream-service";
  const whatsappUrl = `https://wa.me/254757033657?text=${encodeURIComponent(service.whatsappMessage)}`;

  const actions = (
    <div className="flex flex-wrap gap-3">
      <Button size="lg" asChild>
        <Link to={isStream ? "/streaming" : "/booking"}>
          {isStream ? "Visit Streaming Hub" : "Book this service"}
          <ArrowRight className="h-4 w-4 ml-2" />
        </Link>
      </Button>
      <Button size="lg" variant="outline" asChild>
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section
        className="win-blue pt-[8.75rem] md:pt-[6.25rem]"
        style={{ "--hero-grad": DEEP_GRADIENTS[Math.max(0, Object.keys(serviceData).indexOf(serviceId ?? "")) % DEEP_GRADIENTS.length] } as React.CSSProperties}
      >
        <div className="container mx-auto px-4 py-10 md:py-16 grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <Link to="/services" className="inline-flex items-center gap-2 text-sm font-semibold mb-5 hover:underline">
              <ArrowLeft className="h-4 w-4" /> All services
            </Link>
            <h1 className="text-white font-semibold mb-4">{service.title}</h1>
            <p className="text-lg leading-relaxed mb-6 max-w-xl">{lead}</p>
            <div className="bg-card rounded-lg px-5 py-4 mb-6 inline-block shadow-md">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{isStream ? "Pricing" : "Starting from"}</p>
              <p className="text-2xl md:text-3xl font-semibold text-foreground">{service.price}</p>
            </div>
            {actions}
          </div>

          <div className="bg-white rounded-lg overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
            <div className="flex items-center justify-between gap-3 h-9 px-3 bg-[#f3f3f3] border-b border-[#ddd] text-[#1a1a1a]">
              <span className="text-xs truncate">{service.title}</span>
              <span className="flex gap-4" aria-hidden="true">
                <Minus className="h-3.5 w-3.5" />
                <Square className="h-3 w-3 self-center" />
                <X className="h-3.5 w-3.5" />
              </span>
            </div>
            <img src={service.heroImage} alt={service.title} className="w-full aspect-[4/3] object-contain bg-white" />
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-background">
        <div className="container mx-auto px-4 grid gap-10 md:grid-cols-2 items-center">
          <div>
            <h2 className="text-3xl font-semibold mb-5 text-foreground">{service.aboutTitle}</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">{more.join(" ")}</p>
            {service.extraContent && (
              <p className="mt-6 rounded-lg border-l-4 border-primary bg-secondary p-4 text-foreground">{service.extraContent}</p>
            )}
          </div>
          {service.images.length > 0 && (
            <div className="rounded-2xl overflow-hidden border border-border shadow-sm">
              <CrossfadeSlideshow images={service.images} title={service.title} autoplayDelay={4000} />
            </div>
          )}
        </div>
      </section>

      <section className="py-14 md:py-20 bg-band border-y border-border">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-semibold mb-8 text-foreground">{service.featuresTitle}</h2>
          {renderFeatures(service.features)}
        </div>
      </section>

      <section className="win-blue py-14 md:py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-white text-3xl font-semibold mb-3">Ready to get started?</h2>
          <p className="mb-6">Pay via M-Pesa, bank transfer, or card. Deposits accepted to start your project. Contact us for custom quotes and payment plans.</p>
          {actions}
        </div>
      </section>

      <SubpageFooter />
    </div>
  );
};

export default ServiceDetail;
