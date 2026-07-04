import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Globe, Smartphone, Palette, ArrowRight } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import iconWebsite from "@/assets/svc-icon-website.png";
import iconMobile from "@/assets/svc-icon-mobile.png";
import iconEcommerce from "@/assets/svc-icon-ecommerce.png";
import iconResume from "@/assets/svc-icon-resume.png";
import iconBranding from "@/assets/svc-icon-branding.png";
import iconMarketing from "@/assets/svc-icon-marketing.png";
import iconGovt from "@/assets/svc-icon-govt.png";
import iconStream from "@/assets/svc-icon-stream.png";

interface BannerSlide {
  image: string;
  title: string;
  subtitle: string;
  href: string;
  icon: React.ComponentType<any>;
}

const bannerSlides: BannerSlide[] = [
  {
    image: "/lovable-uploads/home-banner-bg-1.jpg",
    title: "WEB DEVELOPMENT",
    subtitle: "Custom Websites & E-Commerce Solutions",
    href: "/services#service-web",
    icon: Globe,
  },
  {
    image: "/lovable-uploads/home-banner-bg-2.jpg",
    title: "MOBILE APPS",
    subtitle: "iOS & Android Development",
    href: "/services#service-mobile",
    icon: Smartphone,
  },
  {
    image: "/lovable-uploads/home-banner-bg-3.jpg",
    title: "GRAPHIC DESIGN",
    subtitle: "Logos, Branding & Marketing Materials",
    href: "/services#service-graphics",
    icon: Palette,
  },
  {
    image: "/lovable-uploads/home-banner-bg-4.jpg",
    title: "ONLINE SERVICES",
    subtitle: "KRA, eCitizen & IT Support",
    href: "/services#service-it",
    icon: Globe,
  },
  {
    image: "/lovable-uploads/home-banner-bg-5.jpg",
    title: "STREAMING PLATFORM",
    subtitle: "Premium Sports & Entertainment",
    href: "/streaming",
    icon: Smartphone,
  },
];

const ServicesSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);
  const services = [
    {
      icon: iconWebsite,
      title: "Personal Brand Website",
      description: "Build your digital presence with stunning, mobile-first websites that convert visitors into clients.",
      buttonText: "View Details",
      images: [
        "/lovable-uploads/personal-brand-website-display.jpg",
        "/lovable-uploads/3ad02aed-eb2d-4452-a90d-60aa8d6a7d07.png",
        "/lovable-uploads/52fd1f69-c460-4ae0-8992-4897140e601d.png",
        "/lovable-uploads/845bf925-4841-42fe-9c34-a4be988d588c.png"
      ]
    },
    {
      icon: iconMobile,
      title: "Mobile App Development",
      description: "Transform your ideas into powerful mobile apps with intuitive interfaces and smooth performance.",
      buttonText: "Explore More",
      images: [
        "/lovable-uploads/mobile-app-display.jpg",
        "/lovable-uploads/mobile-app-food-ui-new.png",
        "/lovable-uploads/f7e40f50-1c5d-4c76-9144-4884e1d92ff3.png",
        "/lovable-uploads/186db623-5bbc-4bd2-ba71-d5d972a3f379.png",
        "/lovable-uploads/2b147351-496c-4dcf-b302-f4025f81a4a7.png"
      ]
    },
    {
      icon: iconEcommerce,
      title: "E-Commerce Solutions",
      description: "Launch your online store with secure payment integration and seamless customer experience.",
      buttonText: "See Details",
      images: [
        "/lovable-uploads/ecommerce-display.jpg",
        "/lovable-uploads/7961d3c3-7412-43b9-9403-6de69377afaa.png",
        "/lovable-uploads/d8e09b11-25a4-4584-b585-d778a1c8bf9e.png",
        "/lovable-uploads/638b1116-4fd1-471a-b9dd-dce5ef49ac33.png",
        "/lovable-uploads/cf6e3bcf-02db-42cd-b747-c04e70ee669d.png",
        "/lovable-uploads/809a108d-fc7f-40f4-b91b-077f9b8e3770.png",
        "/lovable-uploads/9cb728d1-fa33-4b03-996b-f61cccf35997.png"
      ]
    },
    {
      icon: iconResume,
      title: "Professional Resume Design",
      description: "Get hired faster with ATS-friendly resumes that showcase your unique value and expertise.",
      buttonText: "Discover More",
      images: [
        "/lovable-uploads/resume-design-display.jpg",
        "/lovable-uploads/721bab05-c6ae-46f3-aed4-b89160a83a06.png",
        "/lovable-uploads/c70be61e-8d81-42a2-98a3-12ecbadff340.png",
        "/lovable-uploads/604c1831-5f7c-4ae1-ba49-9079deb00b55.png",
        "/lovable-uploads/bfcce9bf-ed8a-45d4-b783-cbe096192286.png"
      ]
    },
    {
      icon: iconBranding,
      title: "Business Logo & Branding",
      description: "Create a lasting impression with unique logos and cohesive brand identity that stands out.",
      buttonText: "Check It Out",
      images: [
        "/lovable-uploads/logo-branding-display.jpg",
        "/lovable-uploads/ebd6cf4c-ad01-468a-abd0-eee2743f305c.png",
        "/lovable-uploads/5433e737-ad07-4277-85f3-ac27a162b442.png",
        "/lovable-uploads/2f1227ec-d7bf-4149-b2cc-484019dca876.png",
        "/lovable-uploads/a623589c-f6d8-4b6f-889b-f5c3974209cb.png",
        "/lovable-uploads/629ba67f-6be2-42ee-b733-26e3b314f7c0.png",
        "/lovable-uploads/6d5e7483-c8fa-494d-b24a-a82609b4212b.png",
        "/lovable-uploads/a14c4bc7-09a7-4612-83e9-f064e66001f2.png"
      ]
    },
    {
      icon: iconMarketing,
      title: "Marketing Materials",
      description: "Elevate your brand with eye-catching posters, flyers, business cards and promotional designs.",
      buttonText: "View Samples",
      images: [
        "/lovable-uploads/327bc82f-c8b5-4a46-a7ee-5eb64fe161a3.png",
        "/lovable-uploads/70f64047-2774-4825-9ebc-eb89358aed3c.png",
        "/lovable-uploads/44f5a9ea-b5af-4953-a994-4156d8fb1282.png",
        "/lovable-uploads/921017d4-51f2-4104-94fc-a3db1aebc903.png",
        "/lovable-uploads/1d077a7d-65fb-4f75-9500-46c1b9f1fea8.png",
        "/lovable-uploads/6e28d49f-3f0f-45a7-b776-199e06001156.png",
        "/lovable-uploads/4e0eb110-0e0f-4c4c-962f-4ced04437e61.png"
      ]
    },
    {
      icon: iconGovt,
      title: "Online Services",
      description: "Fast, reliable government services: KRA PIN, eCitizen, company registration, AGPO, NCA licenses & tax compliance.",
      buttonText: "Get Started",
      images: [
        "/lovable-uploads/online-services-display.jpg",
        "/lovable-uploads/45fce9f4-dc13-46ef-bbcf-24e54047a58b.png",
        "/lovable-uploads/28c9adb2-d347-4180-beac-a6f844c16e21.png",
        "/lovable-uploads/4e378a88-a7ad-4d84-970e-ee2ba1425519.png",
        "/lovable-uploads/d29274fe-9308-460f-95d7-37deb7bdd5f9.png",
        "/lovable-uploads/fe6c0da9-6903-48de-a526-7822dd45ac5c.png"
      ]
    },
    {
      icon: iconStream,
      title: "Online Stream Service",
      description: "Enjoy premium sports and entertainment channels on my comprehensive streaming platform.",
      isSpecial: true,
      images: [],
      backgroundImage: "/lovable-uploads/online-stream-bg.jpg"
    }
];

  const priceByTitle: Record<string, string> = {
    "Personal Brand Website": "KES 20,000 – 35,000",
    "Mobile App Development": "KES 35,000 – 50,000",
    "E-Commerce Solutions": "KES 25,000 – 45,000",
    "Professional Resume Design": "KES 500",
    "Business Logo & Branding": "KES 1,000 – 1,500",
    "Marketing Materials": "KES 1,000",
    "Online Services": "KES 500 – 1,000",
  };

  return (
    <section id="services" className="pt-0 pb-8 bg-transparent relative overflow-hidden">
      {/* Title above carousel */}
      <div className="container mx-auto px-4 py-8 text-left md:text-center">
        <h2 className="text-3xl md:text-5xl font-black text-foreground font-archivo uppercase tracking-tight">
          What I Offer
        </h2>
        <p className="text-foreground/70 mt-2 text-base md:text-lg font-cormorant italic text-xl md:text-2xl">
          Digital solutions crafted to elevate your brand and grow your business
        </p>
      </div>

      {/* Sliding Banner Carousel */}
      <div className="relative mb-8 animate-slide-in w-screen -ml-[calc((100vw-100%)/2)] overflow-hidden">
        <div className="relative w-full h-56 md:h-72 lg:h-80 overflow-hidden bg-tech-navy">
          {bannerSlides.map((slide, index) => {
            const isActive = index === currentSlide;
            const Icon = slide.icon;
            return (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                  isActive ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full'
                }`}
              >
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                {/* Dark overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
                {/* Text content */}
                <div className="absolute inset-0 flex items-center">
                  <div className="container mx-auto px-6 md:px-12">
                    <div className="max-w-xl">
                      <div className="inline-flex items-center gap-2 bg-tech-red px-3 py-1 rounded-sm mb-3">
                        <Icon className="w-4 h-4 text-white" />
                        <span className="text-white text-xs font-bold uppercase tracking-wider">
                          {slide.title}
                        </span>
                      </div>
                      <h3 className="text-2xl md:text-4xl font-black text-white font-archivo uppercase tracking-tight mb-2">
                        {slide.subtitle}
                      </h3>
                      <Link to={slide.href}>
                        <Button
                          size="sm"
                          className="bg-white text-tech-navy hover:bg-tech-yellow hover:text-tech-navy font-bold uppercase text-xs tracking-wider mt-2"
                        >
                          Explore
                          <ArrowRight className="w-4 h-4 ml-1" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {/* Slide indicators */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
          {bannerSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? 'bg-tech-yellow w-6'
                  : 'bg-white/50 hover:bg-white/80'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Description below carousel */}
      <div className="container mx-auto px-4 mb-12 text-left md:text-center">
        <p className="text-lg lg:text-xl text-foreground/80 max-w-3xl mx-auto">
          From custom websites and mobile apps to stunning logos, professional resumes, and seamless online government services — I deliver end-to-end digital solutions tailored to your unique needs. My goal is to transform your ideas into reality while ensuring quality, affordability, and timely delivery.
        </p>
      </div>

      <div className="container mx-auto px-4 relative z-10">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
          {services.filter(s => !s.isSpecial).map((service, index) => {
            const price = priceByTitle[service.title as keyof typeof priceByTitle];
            const colors = ['red', 'yellow', 'blue', 'navy', 'red', 'blue', 'yellow'];
            return (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
                images={service.images}
                isSpecial={service.isSpecial}
                price={price}
                index={index}
                buttonColor={colors[index % colors.length]}
                buttonText={service.buttonText}
                backgroundImage={service.backgroundImage}
              />
            );
          })}
        </div>
        
        {/* Featured Service - Full Width */}
        <div className="mt-8">
          {services.filter(s => s.isSpecial).map((service, index) => (
            <ServiceCard
              key={`special-${index}`}
              icon={service.icon}
              title={service.title}
              description={service.description}
              images={service.images}
              isSpecial={service.isSpecial}
              index={7}
              buttonText={service.buttonText}
              backgroundImage={service.backgroundImage}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;