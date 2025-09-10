import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Code, Lightbulb, Users, ArrowRight } from "lucide-react";

const AboutSection = () => {
  const highlights = [
    {
      icon: Code,
      title: "Technical Expertise",
      description: "Modern web technologies and cutting-edge solutions"
    },
    {
      icon: Lightbulb,
      title: "Creative Innovation",
      description: "Unique designs that make your brand stand out"
    },
    {
      icon: Users,
      title: "Client-Focused",
      description: "Dedicated to delivering exceptional results"
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-background to-secondary/20 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-10 w-px h-32 bg-gradient-to-b from-transparent via-tech-violet to-transparent transform rotate-12"></div>
        <div className="absolute top-1/2 right-16 w-px h-40 bg-gradient-to-b from-transparent via-tech-accent to-transparent transform -rotate-12"></div>
        <div className="absolute bottom-1/4 left-1/3 w-24 h-24 bg-gradient-glow rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8 animate-slide-in">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-white via-tech-accent to-tech-violet bg-clip-text text-transparent">
                  Meet the Face Behind
                </span>
                <br />
                <span className="text-foreground">IBK DIGITAL TECH</span>
              </h2>
              
              <div className="space-y-4 text-lg text-foreground/80 leading-relaxed">
                <p>
                  Driven by passion for digital transformation, I bring technical expertise 
                  with a creative edge—crafting innovative solutions for startups, brands, and 
                  businesses alike.
                </p>
                <p>
                  With a focus on modern technology and user-centric design, I help businesses 
                  establish a strong digital presence and achieve their goals through cutting-edge 
                  web solutions and creative services.
                </p>
              </div>
            </div>

            {/* Highlights */}
            <div className="space-y-4">
              {highlights.map((highlight, index) => {
                const IconComponent = highlight.icon;
                return (
                  <div
                    key={index}
                    className="flex items-start space-x-4 p-4 rounded-lg bg-card/50 border border-tech-violet/20 hover:border-tech-violet/40 transition-all duration-300 hover:bg-card/70"
                  >
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-tech-violet/10">
                      <IconComponent className="h-5 w-5 text-tech-violet" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{highlight.title}</h3>
                      <p className="text-sm text-foreground/70">{highlight.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <Button 
              variant="gradient" 
              size="lg"
              asChild
            >
              <a href="https://wa.me/254757033657" target="_blank" rel="noopener noreferrer">
                Let's Work Together
                <ArrowRight className="h-5 w-5" />
              </a>
            </Button>
          </div>

          {/* Image */}
          <div className="relative animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-tech-violet/20 to-tech-glow/20 rounded-2xl transform scale-105"></div>
              
              {/* Image container */}
              <Card className="relative bg-card/40 border-border/30 shadow-card overflow-hidden">
                <CardContent className="p-0">
                  <img
                    src="/lovable-uploads/051699b6-abfd-4bab-9db9-29644e06a8af.png"
                    alt="IBK Digital Tech Founder"
                    className="w-full h-auto"
                  />
                </CardContent>
              </Card>

              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-tech-accent rounded-full animate-float opacity-80"></div>
              <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-tech-violet rounded-full animate-glow"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;