import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import SubpageFooter from "@/components/SubpageFooter";
import { useScrollReveal } from "@/hooks/useScrollReveal";

import CrossfadeSlideshow from "@/components/CrossfadeSlideshow";
import { useNavigate } from "react-router-dom";
import { 
  Tv, 
  Film, 
  Globe, 
  Wifi, 
  ArrowRight, 
  ArrowLeft,
  Play,
  Star,
  Users,
  Clock,
  ShoppingCart
} from "lucide-react";

const Streaming = () => {
  const navigate = useNavigate();
  useScrollReveal();
  
  const streamingServices = [
    {
      icon: Tv,
      title: "DStv Channels",
      description: "Enjoy live sports, shows, news & entertainment",
      features: ["Live Sports Coverage", "News & Current Affairs", "Entertainment Shows", "Kids Programming"],
      color: "from-tech-violet to-tech-accent",
      price: "KES 1,000",
      images: [
        "/lovable-uploads/da54bf4e-2860-4a61-b1e7-91e06c6432ca.png",
        "/lovable-uploads/a573d92f-8707-440d-8801-97e4bad319bf.png",
        "/lovable-uploads/aaa54bd4-ffdf-4b50-97f5-2bdf076211e5.png"
      ],
      whatsappMessage: "Hi! I'm interested in the DStv Channels package (KES 1,000). Can you provide more details?"
    },
    {
      icon: Globe,
      title: "Sports Channels",
      description: "Watch live sports from around the world",
      features: ["Premier League", "Rugby", "Tennis", "Live Commentary"],
      color: "from-tech-violet to-tech-accent",
      price: "KES 600",
      images: [
        "/lovable-uploads/855481f1-10fd-41a6-baa4-a1d75dc62a66.png",
        "/lovable-uploads/0115857e-4ee7-4a5b-8f57-bcd382754ed3.png",
        "/lovable-uploads/b73bc4f4-5bb6-4eba-a438-6f3b675506ce.png",
        "/lovable-uploads/10b15e08-8611-47ed-8b67-a1ef00140c85.png",
        "/lovable-uploads/6f0d058b-50f3-4e16-9a67-f4cf8570997e.png",
        "/lovable-uploads/0c84606d-dfd9-463b-8947-add46a3ca5a4.png"
      ],
      whatsappMessage: "Hi! I'm interested in the Sports Channels package (KES 600). Can you provide more details?"
    },
    {
      icon: Film,
      title: "Movies & Series",
      description: "Stream the latest films and trending series anytime",
      features: ["Latest Hollywood Movies", "Popular TV Series", "Local Content", "4K Quality Streaming"],
      color: "from-tech-violet to-tech-accent",
      price: "KES 500",
      images: [
        "/lovable-uploads/92ba6752-b9f8-4472-9c9c-4efbc17c0cb7.png",
        "/lovable-uploads/b4f38b5e-eaaa-492b-a56b-1092d9444a26.png",
        "/lovable-uploads/2381a748-4e01-4dd2-8e6d-99cd359e698a.png",
        "/lovable-uploads/c57b1d02-63ad-4621-b3c3-43bb0248d032.png",
        "/lovable-uploads/e9ddf61b-a628-4f4c-9b53-b83a0ae472ad.png"
      ],
      whatsappMessage: "Hi! I'm interested in the Movies & Series package (KES 500). Can you provide more details?"
    }
  ];

  return (
    <div className="min-h-screen bg-transparent dark:bg-[hsl(var(--background))]">
      <Navigation />
      
      {/* Back Button */}
      <div className="fixed top-24 left-4 z-40">
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate('/')}
          aria-label="Back"
          className="bg-transparent backdrop-blur-none border border-border hover:bg-foreground/5 transition-all duration-300"
        >
          <ArrowLeft className="h-5 w-5" strokeWidth={3} />
          <span className="sr-only">Back</span>
        </Button>
      </div>
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/lovable-uploads/streaming-hero-bg.jpg)' }}
        >
          <div className="absolute inset-0 bg-tech-navy/40"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto scroll-reveal stagger-1">
            <div className="inline-flex items-center space-x-2 text-tech-orange mb-6">
              <Play className="h-6 w-6" />
              <span className="text-sm font-medium tracking-wide uppercase font-nunito">Premium Streaming</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white font-poppins">
              Online Streaming Hub
            </h1>
            
            <p className="text-lg md:text-xl text-white/90 mb-6 leading-relaxed font-nunito">
              Access Premium Live & On-Demand Content Instantly
            </p>

            <div className="flex items-center justify-center space-x-8 text-sm text-white/80 mb-8">
              <div className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-tech-orange" />
                <span className="font-nunito">Thousands of Channels</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="h-5 w-5 text-tech-orange" />
                <span className="font-nunito">Premium Quality</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-tech-orange" />
                <span className="font-nunito">24/7 Access</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-transparent relative">
        {/* Background Elements */}

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12 scroll-reveal stagger-2">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              <span className="dark:bg-gradient-to-r dark:from-white dark:via-white dark:to-white dark:bg-clip-text dark:text-transparent">Choose Your Streaming Package</span>
            </h2>
            <p className="text-foreground/70 text-lg">
              Select the perfect package for your entertainment needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {streamingServices.map((service, index) => {
              const IconComponent = service.icon;
              const cardColors = ['bg-tech-navy', 'bg-tech-red', 'bg-black'];
              const cardColor = cardColors[index % cardColors.length];
              return (
                  <div 
                  key={index}
                  className={`${cardColor} border border-border overflow-hidden shadow-card hover:shadow-tech transition-all duration-300 group hover:scale-105 cursor-pointer hover:border-foreground/20 ${index % 2 === 0 ? 'scroll-reveal-left' : 'scroll-reveal-right'}`}
                >
                  {/* Service Header */}
                  <div className={`streaming-card-header ${cardColor} text-white p-6 relative overflow-hidden border-b border-white/10`}>
                    <div className="absolute top-0 right-0 w-32 h-32 opacity-5 transform rotate-12">
                      <IconComponent className="w-full h-full" />
                    </div>
                    <div className="relative z-10">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="p-3 bg-white/10 rounded-lg">
                          <IconComponent className="h-8 w-8 text-white" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white">{service.title}</h3>
                          <p className="text-white/90 text-sm">{service.description}</p>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-2xl font-bold text-white">{service.price}</span>
                      </div>
                    </div>
                  </div>

                  {/* Service Images */}
                  <div className="p-3">
                    <CrossfadeSlideshow 
                      images={service.images}
                      title={service.title}
                      autoplayDelay={4000}
                    />
                  </div>

                  {/* Service Features */}
                  <div className="p-6">
                    <div className="space-y-3 mb-6">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                          <span className="text-white/90 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Button 
                      className="w-full bg-white text-black hover:bg-white/90 transition-all duration-300 cursor-pointer hover-scale border border-border"
                      asChild
                    >
                      <a 
                        href={`https://wa.me/254757033657?text=${encodeURIComponent(service.whatsappMessage)}`}
                        target="_blank" 
                        rel="noopener noreferrer"
                      >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Get Package
                      </a>
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA Section */}
          <div className="text-center mt-16 scroll-reveal-fade stagger-4">
            <div className="bg-card rounded-2xl p-8 border border-border max-w-2xl mx-auto shadow-card hover:border-foreground/20 transition-all duration-300">
            <h2 className="text-3xl font-bold mb-4 text-foreground">
              <span className="dark:bg-gradient-to-r dark:from-foreground dark:via-foreground dark:to-foreground dark:bg-clip-text dark:text-transparent">Ready to Get Started?</span>
            </h2>
              <p className="text-foreground/70 mb-6 text-lg">
                Subscribe now and enjoy unlimited access to all my premium streaming content.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  className="bg-foreground text-background hover:bg-foreground/90 cursor-pointer hover-scale border border-border"
                  size="lg"
                  asChild
                >
                  <a href="https://wa.me/254757033657" target="_blank" rel="noopener noreferrer">
                    Subscribe Now on WhatsApp
                    <ArrowRight className="h-5 w-5" />
                  </a>
                </Button>
                
                <Button 
                  variant="outline" 
                  size="lg"
                  asChild
                  className="border-border text-foreground hover:bg-foreground/10 cursor-pointer hover-scale"
                >
                  <a href="mailto:ibrahktech@gmail.com">
                    Email for Inquiries
                    <ArrowRight className="h-5 w-5" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SubpageFooter />
    </div>
  );
};

export default Streaming;