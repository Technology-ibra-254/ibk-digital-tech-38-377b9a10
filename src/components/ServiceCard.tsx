import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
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
  buttonColor?: string;
  buttonText?: string;
  backgroundImage?: string;
}

const ServiceCard = ({ icon: IconComponent, title, description, images, isSpecial, price, index, buttonColor = 'red', buttonText = 'Learn More', backgroundImage }: ServiceCardProps) => {
  // Create URL-friendly service ID
  const serviceId = title.toLowerCase().replace(/&/g, '').replace(/\s+/g, '-').replace(/-+/g, '-');

  const scrollClass = index % 2 === 0 ? 'scroll-reveal-left' : 'scroll-reveal-right';
  
  return (
    <div className={`${isSpecial ? 'w-full md:w-3/4 lg:w-2/3 mx-auto' : 'w-full'} aspect-square ${scrollClass}`} style={{ transitionDelay: `${index * 0.1}s` }}>
      <Card
        className={`group relative border-0 h-full flex flex-col transition-all duration-300 hover:scale-105 hover:shadow-lg rounded-none overflow-hidden ${
          isSpecial 
            ? 'bg-black/90' 
            : 'bg-card'
        }`}
      >
        {/* Background Image */}
        {(images.length > 0 || backgroundImage) && (
          <div className="absolute inset-0 z-0">
            <img 
              src={backgroundImage || images[0]} 
              alt={`${title} background`}
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-background/75"></div>
          </div>
        )}
        
        {isSpecial && backgroundImage && (
          <div className="absolute inset-0 z-0">
            <img 
              src={backgroundImage} 
              alt={`${title} background`}
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-black/60"></div>
          </div>
        )}
        
        <CardContent className="p-4 relative z-10 flex flex-col h-full">
          <div className={`inline-flex items-center justify-center w-10 h-10 mb-3 transition-all duration-300 rounded-lg ${
            isSpecial ? 'bg-white/20' : 'bg-foreground/10'
          }`}>
            <IconComponent className={`h-5 w-5 ${
              isSpecial ? 'text-white' : 
              buttonColor === 'red' ? 'text-tech-red' :
              buttonColor === 'yellow' ? 'text-tech-yellow' :
              buttonColor === 'blue' ? 'text-tech-blue' :
              buttonColor === 'navy' ? 'text-tech-navy' :
              'text-foreground'
            }`} />
          </div>
          
          <h3 className={`text-base font-bold mb-2 transition-colors line-clamp-2 font-poppins ${
            isSpecial ? 'text-white' : 'text-foreground'
          }`}>
            {title}
          </h3>
          
          {images.length > 1 && (
            <div className="mb-3 border border-border overflow-hidden flex-shrink-0 rounded-xl bg-background/90">
              <img 
                src={images[1] || images[0]} 
                alt={`${title} preview`}
                className="w-full h-44 object-cover"
              />
            </div>
          )}

          <div className="relative mb-2 flex-grow">
            <p className={`text-xs font-bold leading-relaxed p-3 border relative z-10 font-nunito rounded-lg ${
              isSpecial 
                ? 'text-white bg-white/10 border-white/30' 
                : 'text-foreground bg-foreground/5 border-border'
            }`}>
              {description}
            </p>
          </div>

          <div className="flex items-center justify-end mt-auto gap-1">
            {!isSpecial && (
              <Button 
                variant="outline" 
                size="sm" 
                asChild
                className={`flex items-center gap-1 transition-colors text-xs px-2 h-7 border font-nunito font-bold rounded-lg ${
                  buttonColor === 'red' ? 'bg-tech-red border-tech-red text-white hover:bg-tech-red/90' :
                  buttonColor === 'yellow' ? 'bg-tech-yellow border-tech-yellow text-black hover:bg-tech-yellow/90' :
                  buttonColor === 'blue' ? 'bg-tech-blue border-tech-blue text-white hover:bg-tech-blue/90' :
                  buttonColor === 'navy' ? 'bg-tech-navy border-tech-navy text-white hover:bg-tech-navy/90' :
                  'bg-black border-black text-white hover:bg-black/90'
                }`}
              >
                <Link to={`/services/${serviceId}`} className="flex items-center gap-1">
                  {buttonText}
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </Button>
            )}

            {isSpecial && (
              <Button 
                size="sm" 
                className="text-xs px-2 h-7 bg-tech-yellow text-black hover:bg-tech-yellow/90 font-nunito font-bold rounded-lg"
                asChild
              >
                <Link to="/streaming">
                  Hub
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ServiceCard;
