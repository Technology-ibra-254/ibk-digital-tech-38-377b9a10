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
        className={`group relative border h-full flex flex-col transition-all duration-300 shadow-3d-card animate-slide-in backdrop-blur-md ${
          index % 2 === 0
            ? 'bg-tech-navy border-tech-navy'
            : 'bg-tech-orange border-tech-orange'
        }`}
        style={{ animationDelay: `${index * 0.1}s` }}
      >
        {isSpecial && (
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/10 rounded-2xl opacity-20 animate-glow"></div>
        )}
        
        <CardContent className="p-4 relative z-10 flex flex-col h-full">
          <div className={`inline-flex items-center justify-center w-10 h-10 rounded-lg mb-3 ${
            index % 2 === 0
              ? 'bg-tech-orange/20'
              : 'bg-tech-navy/20'
          } transition-all duration-300`}>
            <IconComponent className={`h-5 w-5 ${
              index % 2 === 0 ? 'text-tech-orange' : 'text-tech-navy'
            }`} />
          </div>
          
          <h3 className={`text-base font-semibold mb-2 transition-colors line-clamp-2 ${
            index % 2 === 0 ? 'text-tech-orange' : 'text-tech-navy'
          }`}>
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
            <p className={`text-xs leading-relaxed p-2 rounded-lg border relative z-10 line-clamp-3 ${
              index % 2 === 0
                ? 'text-white bg-white/10 border-white/20'
                : 'text-tech-navy bg-tech-navy/10 border-tech-navy/20'
            }`}>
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
                      className={`gap-1 text-xs px-2 h-7 ${
                        index % 2 === 0
                          ? 'border-white/30 text-white hover:bg-white/10'
                          : 'border-tech-navy/30 text-tech-navy hover:bg-tech-navy/10'
                      }`}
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
                className={`flex items-center gap-1 transition-colors text-xs px-2 h-7 ${
                  index % 2 === 0
                    ? 'border-white/30 text-white hover:bg-white/10'
                    : 'border-tech-navy/30 text-tech-navy hover:bg-tech-navy/10'
                }`}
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
                  className={`text-xs px-2 h-7 ${
                    index % 2 === 0
                      ? 'bg-tech-orange text-tech-navy hover:bg-tech-orange/90'
                      : 'bg-tech-navy text-white hover:bg-tech-navy/90'
                  }`}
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
