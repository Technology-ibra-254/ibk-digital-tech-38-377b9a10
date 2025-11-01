import { Card, CardContent } from "@/components/ui/card";
import { useRef } from "react";
import { useScrollZoom } from "@/hooks/useScrollZoom";

const ToolCard = ({ title, description, imageSrc, imageAlt }: { title: string; description: string; imageSrc: string; imageAlt: string }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  useScrollZoom(cardRef, { startScale: 0.85, endScale: 1 });
  
  return (
    <div ref={cardRef} className="w-full aspect-square">
      <Card className="group relative overflow-hidden bg-card/40 border border-border/30 hover:border-border/60 transition-all duration-500 shadow-3d-card hover:shadow-3d-card-hover h-full flex flex-col">
        <div className="absolute inset-0 bg-gradient-to-br from-tech-violet/5 to-tech-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <CardContent className="p-6 relative z-10 flex flex-col h-full">
          <div className="relative mb-4 flex-shrink-0">
            <div className="shining-frame">
              <img 
                src={imageSrc} 
                alt={imageAlt}
                loading="lazy"
                className="w-full h-32 object-contain rounded-lg bg-transparent p-2"
              />
            </div>
          </div>
          <h3 className="text-xl font-bold text-foreground mb-3 flex-shrink-0">{title}</h3>
          <p className="text-foreground/80 leading-relaxed text-sm line-clamp-6 flex-grow">
            {description}
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

const ToolsSection = () => {
  return (
    <section className="py-20 bg-transparent relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-30">
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            <span className="dark:bg-gradient-to-r dark:from-white dark:via-white dark:to-white dark:bg-clip-text dark:text-transparent">My working tools</span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto leading-relaxed">
            Mastering industry-leading tools and programming languages to deliver 
            exceptional digital solutions tailored to your needs.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Design Tools */}
          <ToolCard 
            title="Design Excellence"
            description="I leverage powerful design tools like Webflow for responsive web development, Figma for collaborative UI/UX design, and Adobe's creative suite including InDesign and Illustrator for professional graphics. Canva rounds out my toolkit for quick, impactful visual content creation."
            imageSrc="/lovable-uploads/9aeeb950-de51-47da-8a1d-923f197ed8b9.png"
            imageAlt="Tools Covered - Webflow, Figma, Adobe InDesign, Adobe Illustrator, Canva"
          />

          {/* Programming Languages */}
          <ToolCard 
            title="Development Mastery"
            description="I build robust full-stack websites and applications using HTML, CSS, and JavaScript as the foundation. I specialize in React.JS for dynamic frontends, Node.JS and Express.JS for scalable backends, and MongoDB for flexible database solutions."
            imageSrc="/lovable-uploads/c1986773-fe62-42cf-9a3e-1bc7e9114627.png"
            imageAlt="Master Technologies - Express.JS, React.JS, Node.JS, MongoDB, HTML, CSS, JavaScript"
          />
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;
