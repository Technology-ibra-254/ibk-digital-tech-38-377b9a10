import { Button } from "@/components/ui/button";
import promoBanner from "@/assets/promo-banner-website.jpg";
import slideWebsite from "@/assets/popup-slide-website.png";
import slideMobile from "@/assets/popup-slide-mobile.png";
import slideEcommerce from "@/assets/popup-slide-ecommerce.png";
import slideBranding from "@/assets/popup-slide-branding.png";
import slideMarketing from "@/assets/popup-slide-marketing.png";
import slideStreaming from "@/assets/popup-slide-streaming.png";
import laptopServices from "@/assets/popup-laptop-services.png";
import iconWebsite from "@/assets/svc-icon-website.png";
import iconMobile from "@/assets/svc-icon-mobile.png";
import iconEcommerce from "@/assets/svc-icon-ecommerce.png";
import iconResume from "@/assets/svc-icon-resume.png";
import iconBranding from "@/assets/svc-icon-branding.png";
import iconMarketing from "@/assets/svc-icon-marketing.png";
import iconGovt from "@/assets/svc-icon-govt.png";
import iconStream from "@/assets/svc-icon-stream.png";
import { ArrowRight } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import { Link } from "react-router-dom";


import { useState, useEffect } from "react";

const ServicesSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroImages = [
    "/lovable-uploads/website-development-hero.jpg",
    "/lovable-uploads/ecommerce-development-hero.jpg",
    "/lovable-uploads/graphic-design-hero-new.jpg",
    "/lovable-uploads/technical-support-hero.jpg",
    promoBanner
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [heroImages.length]);
  const services = [
    {
      icon: iconWebsite,
      title: "Personal Brand Website",
      description: "Build your digital presence with stunning, mobile-first websites that convert visitors into clients.",
      buttonText: "View Details",
      images: [slideWebsite]
    },
    {
      icon: iconMobile,
      title: "Mobile App Development",
      description: "Transform your ideas into powerful mobile apps with intuitive interfaces and smooth performance.",
      buttonText: "Explore More",
      images: [slideMobile]
    },
    {
      icon: iconEcommerce,
      title: "E-Commerce Solutions",
      description: "Launch your online store with secure payment integration and seamless customer experience.",
      buttonText: "See Details",
      images: [slideEcommerce]
    },
    {
      icon: iconResume,
      title: "Professional Resume Design",
      description: "Get hired faster with ATS-friendly resumes that showcase your unique value and expertise.",
      buttonText: "Discover More",
      images: [laptopServices]
    },
    {
      icon: iconBranding,
      title: "Business Logo & Branding",
      description: "Create a lasting impression with unique logos and cohesive brand identity that stands out.",
      buttonText: "Check It Out",
      images: [slideBranding]
    },
    {
      icon: iconMarketing,
      title: "Marketing Materials",
      description: "Elevate your brand with eye-catching posters, flyers, business cards and promotional designs.",
      buttonText: "View Samples",
      images: [slideMarketing]
    },
    {
      icon: iconGovt,
      title: "Online Services",
      description: "Fast, reliable government services: KRA PIN, eCitizen, company registration, AGPO, NCA licenses & tax compliance.",
      buttonText: "Get Started",
      images: [laptopServices]
    },
    {
      icon: iconStream,
      title: "Online Stream Service",
      description: "Enjoy premium sports and entertainment channels on our comprehensive streaming platform.",
      isSpecial: true,
      images: [],
      backgroundImage: slideStreaming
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
    <section id="services" className="py-16 md:py-20">
      <div className="container mx-auto px-4 mb-10 grid lg:grid-cols-2 gap-10 items-center">
        <div className="scroll-reveal-up">
          <p className="text-sm font-semibold text-primary mb-2">Services</p>
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-4">What we offer</h2>
          <p className="text-lg text-muted-foreground">
            From custom websites and mobile apps to logos, resumes and online government services — we deliver end-to-end digital solutions with quality, affordability and timely delivery.
          </p>
        </div>
        <div className="scroll-zoom-settle relative h-56 md:h-72 overflow-hidden rounded-lg">
          {heroImages.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`Service ${index + 1}`}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
          {services.filter(s => !s.isSpecial).map((service, index) => {
            const price = priceByTitle[service.title as keyof typeof priceByTitle];
            const colors = ['red', 'yellow', 'blue', 'navy', 'red', 'blue', 'yellow'];
            return (
              <div key={index} className="scroll-reveal-card w-full" style={{ transitionDelay: `${Math.min(index * 0.08, 0.4)}s` }}>
              <ServiceCard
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
              </div>
            );
          })}
        </div>
        
        {/* Featured Service - Full Width */}
        <div className="mt-8">
          {services.filter(s => s.isSpecial).map((service, index) => (
            <div key={`special-${index}`} className="scroll-zoom-in-strong">
              <ServiceCard
                icon={service.icon}
                title={service.title}
                description={service.description}
                images={service.images}
                isSpecial={service.isSpecial}
                index={7}
                buttonText={service.buttonText}
                backgroundImage={service.backgroundImage}
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;