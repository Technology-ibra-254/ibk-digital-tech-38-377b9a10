import { useEffect, useState } from "react";
import { Quote } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import type { CarouselApi } from "@/components/ui/carousel";

interface Testimonial {
  id: number;
  name: string;
  company: string;
  projectType: string;
  testimonial: string;
  avatar?: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Salim Lecqay",
    company: "Lecqay Ventures",
    projectType: "Construction Website",
    testimonial: "Outstanding work on our construction company website. The professional design perfectly showcases our projects and expertise. Highly recommended for anyone looking for quality web development!",
    avatar: "/lovable-uploads/salim-lecqay.jpg"
  },
  {
    id: 2,
    name: "Amason Kadenge",
    company: "Pokoloko Photography",
    projectType: "Photography Portfolio",
    testimonial: "Incredible portfolio website that beautifully displays my photography work. The design is elegant, user-friendly, and has helped attract more clients. Exceptional attention to detail!",
    avatar: "/lovable-uploads/amason-kadenge.jpg"
  },
  {
    id: 3,
    name: "Juma Kamah",
    company: "YB Printing Solutions",
    projectType: "E-commerce Platform",
    testimonial: "The e-commerce platform built for our printing business exceeded expectations. Modern UI, smooth functionality, and excellent customer experience. A true professional!",
    avatar: "/lovable-uploads/juma-kamah.jpg"
  },
  {
    id: 4,
    name: "Mr. Daniel Musimbi, Principal",
    company: "Kirewe Hybrid Senior School",
    projectType: "Educational Website",
    testimonial: "Our school website is now a powerful tool for communication with parents and students. The design is professional, easy to navigate, and perfectly represents our institution. Excellent work!",
    avatar: "/lovable-uploads/daniel-musimbi.jpg"
  }
];

const TestimonialsSection = () => {
  const [api, setApi] = useState<CarouselApi>();

  useEffect(() => {
    if (!api) return;

    // Auto-play functionality - slide every 8 seconds
    const intervalId = setInterval(() => {
      api.scrollNext();
    }, 8000);

    return () => clearInterval(intervalId);
  }, [api]);

  return (
    <section className="py-20 bg-gradient-to-br from-background via-background to-muted/20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-secondary rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block p-1 rounded-full bg-gradient-to-r from-primary via-secondary to-accent mb-6">
            <div className="bg-background rounded-full px-6 py-2">
              <span className="text-sm font-medium bg-gradient-primary bg-clip-text text-transparent">
                Client Success Stories
              </span>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            What Clients Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Trusted by businesses to deliver exceptional digital solutions
          </p>
        </div>

        {/* Testimonials Carousel */}
        <Carousel
          setApi={setApi}
          opts={{
            align: "center",
            loop: true,
          }}
          className="w-full max-w-5xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial) => (
              <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/3">
                <div className="bg-card border border-border/50 rounded-xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)] transition-all duration-300">
                  {/* Quote Icon */}
                  <div className="mb-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Quote className="w-5 h-5 text-primary" />
                    </div>
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-foreground/90 text-sm leading-relaxed mb-4 min-h-[90px]">
                    "{testimonial.testimonial}"
                  </p>

                  {/* Client Info */}
                  <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                    {/* Avatar */}
                    {testimonial.avatar ? (
                      <img 
                        src={testimonial.avatar} 
                        alt={testimonial.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-base">
                        {testimonial.name.charAt(0)}
                      </div>
                    )}
                    
                    <div className="flex-1">
                      <h4 className="font-bold text-foreground text-sm">
                        {testimonial.name}
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        {testimonial.company}
                      </p>
                      <p className="text-xs text-muted-foreground/70 mt-0.5">
                        {testimonial.projectType}
                      </p>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
};

export default TestimonialsSection;
