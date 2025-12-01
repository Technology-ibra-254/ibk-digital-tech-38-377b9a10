import { Button } from "@/components/ui/button";
import {
  Globe,
  Server,
  ShoppingCart,
  FileText,
  Palette,
  Layout,
  Play,
  Shield,
  ArrowRight
} from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import { Link } from "react-router-dom";

const ServicesSection = () => {
  const services = [
    {
      icon: Globe,
      title: "Personal Brand Website",
      description: "Custom websites that showcase your personal brand with modern design and responsive layouts.",
      buttonText: "View Details",
      images: [
        "/lovable-uploads/845bf925-4841-42fe-9c34-a4be988d588c.png",
        "/lovable-uploads/3ad02aed-eb2d-4452-a90d-60aa8d6a7d07.png",
        "/lovable-uploads/1172e4cb-d129-4b36-b48e-68c63f306d33.png",
        "/lovable-uploads/52fd1f69-c460-4ae0-8992-4897140e601d.png"
      ]
    },
    {
      icon: Server,
      title: "Mobile App Development",
      description: "Custom mobile applications and web apps with modern UI/UX design and seamless functionality.",
      buttonText: "Explore More",
      images: [
        "/lovable-uploads/mobile-app-food-ui-new.png",
        "/lovable-uploads/2a6a51f5-c09f-4ea2-83db-bd4f6e151b77.png",
        "/lovable-uploads/f7e40f50-1c5d-4c76-9144-4884e1d92ff3.png",
        "/lovable-uploads/186db623-5bbc-4bd2-ba71-d5d972a3f379.png",
        "/lovable-uploads/2b147351-496c-4dcf-b302-f4025f81a4a7.png"
      ]
    },
    {
      icon: ShoppingCart,
      title: "E-Commerce Solutions",
      description: "Complete online store development with payment integration and inventory management.",
      buttonText: "See Details",
      images: [
        "/lovable-uploads/7961d3c3-7412-43b9-9403-6de69377afaa.png",
        "/lovable-uploads/shein-ecommerce-new.jpg",
        "/lovable-uploads/d8e09b11-25a4-4584-b585-d778a1c8bf9e.png",
        "/lovable-uploads/638b1116-4fd1-471a-b9dd-dce5ef49ac33.png",
        "/lovable-uploads/cf6e3bcf-02db-42cd-b747-c04e70ee669d.png",
        "/lovable-uploads/809a108d-fc7f-40f4-b91b-077f9b8e3770.png",
        "/lovable-uploads/9cb728d1-fa33-4b03-996b-f61cccf35997.png",
        "/lovable-uploads/d65717d5-67a1-487c-9598-3a0fc9a7a7d9.png",
        "/lovable-uploads/63b2649f-4dea-47cc-a9eb-bdbcc3162d3a.png",
        "/lovable-uploads/4ecee9b5-01e7-4d3f-aab9-fea7bd22e992.png",
        "/lovable-uploads/9f37e290-5178-4a65-9799-e9c9ab333071.png"
      ]
    },
    {
      icon: FileText,
      title: "Professional Resume Design",
      description: "Stand out with professionally designed resumes that highlight your skills and experience.",
      buttonText: "Discover More",
      images: [
        "/lovable-uploads/c70be61e-8d81-42a2-98a3-12ecbadff340.png",
        "/lovable-uploads/604c1831-5f7c-4ae1-ba49-9079deb00b55.png",
        "/lovable-uploads/721bab05-c6ae-46f3-aed4-b89160a83a06.png",
        "/lovable-uploads/bfcce9bf-ed8a-45d4-b783-cbe096192286.png"
      ]
    },
    {
      icon: Palette,
      title: "Business Logo & Branding",
      description: "Create a memorable brand identity with custom logos and comprehensive branding packages.",
      buttonText: "Check It Out",
      images: [
        "/lovable-uploads/5433e737-ad07-4277-85f3-ac27a162b442.png",
        "/lovable-uploads/ebd6cf4c-ad01-468a-abd0-eee2743f305c.png",
        "/lovable-uploads/2f1227ec-d7bf-4149-b2cc-484019dca876.png",
        "/lovable-uploads/a623589c-f6d8-4b6f-889b-f5c3974209cb.png",
        "/lovable-uploads/629ba67f-6be2-42ee-b733-26e3b314f7c0.png",
        "/lovable-uploads/6d5e7483-c8fa-494d-b24a-a82609b4212b.png",
        "/lovable-uploads/a14c4bc7-09a7-4612-83e9-f064e66001f2.png",
        "/lovable-uploads/d89a2699-79ea-4a88-a2a8-5ee762cdc4a0.png",
        "/lovable-uploads/245b189c-8294-4439-a41d-8ccd50e2c64d.png",
        "/lovable-uploads/7fba7bfc-1b55-4ef5-b655-f7726d6c61bc.png",
        "/lovable-uploads/c580e90c-2645-492a-8467-26113dbc5392.png",
        "/lovable-uploads/822b3f37-bdfc-49ee-b7b9-bee27f4e268f.png"
      ]
    },
    {
      icon: Layout,
      title: "Marketing Materials",
      description: "Business cards, posters, flyers, catalogues, and brochures designed to promote your business.",
      buttonText: "View Samples",
      images: [
        "/lovable-uploads/70f64047-2774-4825-9ebc-eb89358aed3c.png",
        "/lovable-uploads/327bc82f-c8b5-4a46-a7ee-5eb64fe161a3.png",
        "/lovable-uploads/44f5a9ea-b5af-4953-a994-4156d8fb1282.png",
        "/lovable-uploads/921017d4-51f2-4104-94fc-a3db1aebc903.png",
        "/lovable-uploads/1d077a7d-65fb-4f75-9500-46c1b9f1fea8.png",
        "/lovable-uploads/6e28d49f-3f0f-45a7-b776-199e06001156.png",
        "/lovable-uploads/4e0eb110-0e0f-4c4c-962f-4ced04437e61.png",
        "/lovable-uploads/16c3ad7a-d219-42cf-aa2c-663666dc709b.png",
        "/lovable-uploads/2e53ba30-316a-4b6e-a4ee-30dfdae78924.png",
        "/lovable-uploads/e47e1514-5d29-4e6f-a312-c1705995b8d5.png",
        "/lovable-uploads/2223dbf3-2739-4c10-b104-33f971f878bc.png",
        "/lovable-uploads/3d63f8a8-a27b-4afd-80de-42d6c4271943.png",
        "/lovable-uploads/00b037fc-9786-4929-a288-30472f45d783.png",
        "/lovable-uploads/f2b33064-1016-42f0-acb7-295e778374a2.png",
        "/lovable-uploads/64fc0bd2-639a-4204-bf55-5016f9687f70.png",
        "/lovable-uploads/12bffaeb-c75a-4ca2-9412-21dad34e49aa.png",
        "/lovable-uploads/62350c08-57bd-46a1-8b50-b5e0ade3244a.png",
        "/lovable-uploads/9f77fc59-dfcd-4951-915e-3b5cf5dd3e88.png",
        "/lovable-uploads/bf5ca918-97fe-41ad-9945-ad4d067c90a1.png",
        "/lovable-uploads/3544c1bb-5872-4347-ac70-94e74904a253.png"
      ]
    },
    {
      icon: Shield,
      title: "Online IT Services",
      description: "Government digital services including KRA PIN certificates, eCitizen services, company registration (24 hours), AGPO registration, NCA contractor licenses, tax compliance, and comprehensive cyber services for business documentation.",
      buttonText: "Get Started",
      images: [
        "/lovable-uploads/28c9adb2-d347-4180-beac-a6f844c16e21.png",
        "/lovable-uploads/45fce9f4-dc13-46ef-bbcf-24e54047a58b.png",
        "/lovable-uploads/4e378a88-a7ad-4d84-970e-ee2ba1425519.png",
        "/lovable-uploads/d29274fe-9308-460f-95d7-37deb7bdd5f9.png",
        "/lovable-uploads/fe6c0da9-6903-48de-a526-7822dd45ac5c.png",
        "/lovable-uploads/7c02e25a-7833-4c9d-afe3-4598bdf19ccb.png",
        "/lovable-uploads/988595d7-e845-4a1c-a6ad-f72cb0cf36dd.png"
      ]
    },
    {
      icon: Play,
      title: "Online Stream Service",
      description: "Access premium Sports channels with my comprehensive entertainment platform.",
      isSpecial: true,
      images: []
    }
];

  const priceByTitle: Record<string, string> = {
    "Personal Brand Website": "KES 20,000 – 35,000",
    "Mobile App Development": "KES 35,000 – 50,000",
    "E-Commerce Solutions": "KES 25,000 – 45,000",
    "Professional Resume Design": "KES 500",
    "Business Logo & Branding": "KES 1,000 – 1,500",
    "Marketing Materials": "KES 1,000",
    "Online IT Services": "KES 500 – 1,000",
  };

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-background via-background/95 to-tech-navy/5 relative overflow-hidden">
      {/* Enhanced Professional Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-gradient-to-br from-tech-navy/30 via-tech-blue/20 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-[700px] h-[700px] bg-gradient-to-tl from-tech-yellow/20 via-tech-navy/20 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-radial from-tech-blue/10 to-transparent rounded-full blur-2xl"></div>
      </div>

      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(rgba(0, 31, 63, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 31, 63, 0.5) 1px, transparent 1px)`,
        backgroundSize: '50px 50px'
      }}></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20 animate-slide-in max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-tech-navy/10 border border-tech-navy/20 rounded-full mb-6">
            <span className="text-sm font-semibold text-tech-navy uppercase tracking-wider">Professional Services</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 font-poppins">
            What I <span className="text-tech-navy">Offer</span>
          </h2>
          <p className="text-lg md:text-xl text-foreground/70 leading-relaxed font-nunito">
            Comprehensive digital solutions designed to elevate your business and personal brand in the digital landscape.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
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
              />
            );
          })}
        </div>

        <div className="text-center mt-16 pt-12 border-t border-border/30">
          <Button 
            size="lg"
            className="bg-tech-navy text-white hover:bg-tech-navy/90 hover:scale-105 transition-all duration-300 shadow-xl shadow-tech-navy/20 px-8 py-6 text-base rounded-full"
            asChild
          >
            <Link to="/send-message">
              Book a Service
              <ArrowRight className="h-5 w-5 ml-2" />
            </Link>
          </Button>
          <p className="text-sm text-foreground/50 mt-4 font-nunito">
            Let's bring your vision to life with professional solutions
          </p>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;