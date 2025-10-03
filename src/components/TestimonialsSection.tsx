import { useEffect, useRef } from "react";
import { Quote } from "lucide-react";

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
    testimonial: "Outstanding work on our construction company website. The professional design perfectly showcases our projects and expertise. Highly recommended for anyone looking for quality web development!"
  },
  {
    id: 2,
    name: "Amason Kadenge",
    company: "Pokoloko Photography",
    projectType: "Photography Portfolio",
    testimonial: "Incredible portfolio website that beautifully displays my photography work. The design is elegant, user-friendly, and has helped attract more clients. Exceptional attention to detail!"
  },
  {
    id: 3,
    name: "Juma Kamah",
    company: "YB Printing Solutions",
    projectType: "E-commerce Platform",
    testimonial: "The e-commerce platform built for our printing business exceeded expectations. Modern UI, smooth functionality, and excellent customer experience. A true professional!"
  }
];

const TestimonialsSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let animationId: number;
    let scrollPosition = 0;
    const scrollSpeed = 0.5; // Adjust speed (lower = slower)

    const scroll = () => {
      scrollPosition += scrollSpeed;
      
      if (scrollContainer) {
        const maxScroll = scrollContainer.scrollWidth / 2;
        
        if (scrollPosition >= maxScroll) {
          scrollPosition = 0;
        }
        
        scrollContainer.scrollLeft = scrollPosition;
      }
      
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, []);

  // Double the testimonials for seamless loop
  const doubledTestimonials = [...testimonials, ...testimonials];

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

        {/* Scrolling Testimonials */}
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-hidden"
          style={{ 
            scrollBehavior: 'auto',
            WebkitOverflowScrolling: 'touch'
          }}
        >
          {doubledTestimonials.map((testimonial, index) => (
            <div
              key={`${testimonial.id}-${index}`}
              className="flex-shrink-0 w-[90%] sm:w-[450px] bg-gradient-card backdrop-blur-xl border-2 border-primary/10 rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300"
            >
              {/* Quote Icon */}
              <div className="mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Quote className="w-6 h-6 text-primary" />
                </div>
              </div>

              {/* Testimonial Text */}
              <p className="text-foreground/90 text-lg leading-relaxed mb-6 min-h-[120px]">
                "{testimonial.testimonial}"
              </p>

              {/* Client Info */}
              <div className="flex items-center gap-4 pt-6 border-t border-border/50">
                {/* Avatar Placeholder */}
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-xl">
                  {testimonial.name.charAt(0)}
                </div>
                
                <div className="flex-1">
                  <h4 className="font-bold text-foreground text-lg">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.company}
                  </p>
                  <p className="text-xs text-muted-foreground/70 mt-1">
                    {testimonial.projectType}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Gradient Overlays for fade effect */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent pointer-events-none"></div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
