import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import CrossfadeSlideshow from "@/components/CrossfadeSlideshow";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ArrowRight, LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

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
  // Define color schemes for each card
  const colorSchemes = [
    { bg: 'bg-tech-orange', border: 'border-tech-orange', text: 'text-white', icon: 'bg-white/20', iconColor: 'text-white' },
    { bg: 'bg-black', border: 'border-black', text: 'text-white', icon: 'bg-tech-orange/30', iconColor: 'text-tech-orange' },
    { bg: 'bg-tech-red', border: 'border-tech-red', text: 'text-white', icon: 'bg-white/20', iconColor: 'text-white' },
    { bg: 'bg-tech-navy', border: 'border-tech-navy', text: 'text-white', icon: 'bg-tech-orange/30', iconColor: 'text-tech-orange' },
  ];
  
  const colorScheme = colorSchemes[index % colorSchemes.length];
  
  // Create URL-friendly service ID
  const serviceId = title.toLowerCase().replace(/\s+/g, '-').replace(/&/g, '');

  return (
    <div className="w-full aspect-square scroll-reveal" style={{ animationDelay: `${index * 0.1}s` }}>
      <Card
        className={`group relative border h-full flex flex-col transition-all duration-300 hover:scale-105 ${colorScheme.bg} ${colorScheme.border}`}
      >
        {isSpecial && (
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/10 opacity-20 animate-glow"></div>
        )}
        
        <CardContent className="p-4 relative z-10 flex flex-col h-full">
          <div className={`inline-flex items-center justify-center w-10 h-10 mb-3 ${colorScheme.icon} transition-all duration-300`}>
            <IconComponent className={`h-5 w-5 ${colorScheme.iconColor}`} />
          </div>
          
          <h3 className={`text-base font-bold mb-2 transition-colors line-clamp-2 ${colorScheme.text} font-poppins`}>
            {title}
          </h3>
          
          {images.length > 0 && (
            <div className="mb-2 border border-border overflow-hidden flex-shrink-0 rounded-lg">
              <CrossfadeSlideshow 
                images={images} 
                title={title}
                autoplayDelay={3000}
              />
            </div>
          )}

          <div className="relative mb-2 flex-grow">
            <p className={`text-xs font-normal leading-relaxed p-3 border relative z-10 ${colorScheme.text} bg-white/10 border-white/30 font-nunito`}>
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
                      className="gap-1 text-xs px-2 h-7 border-white bg-white/10 text-white hover:bg-white/30 font-nunito font-semibold"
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
                className="flex items-center gap-1 transition-colors text-xs px-2 h-7 border-white bg-white/10 text-white hover:bg-white/30 font-nunito font-semibold"
              >
                <Link to={`/service/${serviceId}`}>
                  Learn More
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </Button>

              {isSpecial && (
                <Button 
                  size="sm" 
                  className="text-xs px-2 h-7 bg-white text-tech-navy hover:bg-white/90 font-nunito"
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
