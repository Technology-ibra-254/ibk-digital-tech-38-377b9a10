import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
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
  // Create URL-friendly service ID
  const serviceId = title.toLowerCase().replace(/\s+/g, '-').replace(/&/g, '');

  return (
    <div className="w-full aspect-square scroll-reveal" style={{ animationDelay: `${index * 0.1}s` }}>
      <Card
        className="group relative border border-border bg-card h-full flex flex-col transition-all duration-300 hover:scale-105 hover:border-foreground/20 hover:shadow-card rounded-none"
      >
        {isSpecial && (
          <div className="absolute inset-0 bg-gradient-to-br from-foreground/5 to-foreground/10 opacity-20 animate-glow"></div>
        )}
        
        <CardContent className="p-4 relative z-10 flex flex-col h-full">
          <div className="inline-flex items-center justify-center w-10 h-10 mb-3 bg-foreground/10 transition-all duration-300 rounded-lg">
            <IconComponent className="h-5 w-5 text-foreground" />
          </div>
          
          <h3 className="text-base font-bold mb-2 transition-colors line-clamp-2 text-foreground font-poppins">
            {title}
          </h3>
          
          {images.length > 0 && (
            <div className="mb-2 border border-border overflow-hidden flex-shrink-0 rounded-xl">
              <img 
                src={images[0]} 
                alt={`${title} preview`}
                className="w-full h-32 object-cover"
              />
            </div>
          )}

          <div className="relative mb-2 flex-grow">
            <p className="text-xs font-bold leading-relaxed p-3 border relative z-10 text-foreground bg-foreground/5 border-border font-nunito rounded-lg">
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
                      className="gap-1 text-xs px-2 h-7 border-border bg-foreground/5 text-foreground hover:bg-foreground/10 font-nunito font-bold rounded-lg"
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
                className="flex items-center gap-1 transition-colors text-xs px-2 h-7 border-border bg-foreground/5 text-foreground hover:bg-foreground/10 font-nunito font-bold rounded-lg"
              >
                <Link to={`/service/${serviceId}`}>
                  Learn More
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </Button>

              {isSpecial && (
                <Button 
                  size="sm" 
                  className="text-xs px-2 h-7 bg-foreground text-background hover:bg-foreground/90 font-nunito font-bold rounded-lg"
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
