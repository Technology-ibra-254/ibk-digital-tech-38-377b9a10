import { useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import CrossfadeSlideshow from "@/components/CrossfadeSlideshow";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ArrowRight, LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { useScrollZoom } from "@/hooks/useScrollZoom";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  images: string[];
  isSpecial?: boolean;
  price?: string;
  index: number;
}

const ServiceCard = ({ icon: IconComponent, title, description, images, isSpecial, price, index }: ServiceCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  useScrollZoom(cardRef, { startScale: 0.85, endScale: 1 });

  return (
    <div ref={cardRef} className="w-full aspect-square">
      <Card
        className={`group relative border h-full flex flex-col transition-all duration-300 shadow-3d-card hover:shadow-3d-card-hover hover:border-border/60 animate-slide-in bg-white/80 dark:bg-white/5 backdrop-blur-md ${
          isSpecial 
            ? 'border-border/50' 
            : 'border-border/30'
        }`}
        style={{ animationDelay: `${index * 0.1}s` }}
      >
        {isSpecial && (
          <div className="absolute inset-0 bg-gradient-to-br from-foreground/5 to-foreground/10 rounded-2xl opacity-20 animate-glow"></div>
        )}
        
        <CardContent className="p-4 relative z-10 flex flex-col h-full">
          <div className={`inline-flex items-center justify-center w-10 h-10 rounded-lg mb-3 ${
            isSpecial 
              ? 'bg-foreground/10' 
              : 'bg-tech-violet/10 group-hover:bg-tech-violet/20'
          } transition-all duration-300`}>
            <IconComponent className={`h-5 w-5 ${
              isSpecial ? 'text-foreground' : 'text-tech-violet'
            }`} />
          </div>
          
          <h3 className="text-base font-semibold mb-2 text-foreground group-hover:text-tech-accent transition-colors line-clamp-2">
            {title}
          </h3>
          
          {images.length > 0 && (
            <div className="mb-2 rounded-lg border border-border overflow-hidden shadow-sm flex-shrink-0">
              <CrossfadeSlideshow 
                images={images} 
                title={title}
                autoplayDelay={3000}
              />
            </div>
          )}

          <div className="relative mb-2 flex-grow">
            <p className="text-foreground/70 text-xs leading-relaxed bg-white/40 dark:bg-black/20 p-2 rounded-lg border border-white/20 dark:border-white/10 relative z-10 line-clamp-3">
              {description}
            </p>
          </div>

          <div className="flex items-center justify-between mt-auto gap-2">
            <div>
              {price && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="gap-1 text-xs px-2 h-7"
                    >
                      Pricing
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="z-[500] min-w-[220px]">
                    <DropdownMenuItem className="pointer-events-none">
                      {price}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>
            <div className="flex items-center gap-1">
              <Button 
                variant="outline" 
                size="sm" 
                asChild
                className="flex items-center gap-1 hover:bg-foreground/10 hover:text-foreground transition-colors text-xs px-2 h-7"
              >
                <a 
                  href={`https://wa.me/254757033657?text=Hi! I'm interested in learning more about ${title}. Can you provide more details?`}
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  Learn
                  <ArrowRight className="h-3 w-3" />
                </a>
              </Button>

              {isSpecial && (
                <Button 
                  size="sm" 
                  className="bg-foreground text-background hover:bg-foreground/90 text-xs px-2 h-7"
                  asChild
                >
                  <Link to="/streaming">
                    Hub
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ServiceCard;
