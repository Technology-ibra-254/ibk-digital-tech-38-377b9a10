import { useEffect, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import type { CarouselApi } from "@/components/ui/carousel";
import TestimonialCard from "@/components/TestimonialCard";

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
    testimonial: "Incredible portfolio website that beautifully displays our photography work. The design is elegant, user-friendly, and has helped attract more clients. Exceptional attention to detail!",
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
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="scroll-reveal-up max-w-3xl mb-10">
          <p className="text-sm font-semibold text-primary mb-2">Testimonials</p>
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-3">What clients say</h2>
          <p className="text-lg text-muted-foreground">Trusted by businesses to deliver dependable digital solutions.</p>
        </div>

        {/* Testimonials Carousel */}
        <Carousel
          setApi={setApi}
          opts={{
            align: "center",
            loop: true,
          }}
          className="reveal-left-to-right w-full max-w-5xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/2 xl:basis-1/3">
                <TestimonialCard
                  name={testimonial.name}
                  company={testimonial.company}
                  projectType={testimonial.projectType}
                  testimonial={testimonial.testimonial}
                  avatar={testimonial.avatar}
                  index={index}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
};

export default TestimonialsSection;
