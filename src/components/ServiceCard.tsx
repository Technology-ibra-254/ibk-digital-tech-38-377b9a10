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
}

const ServiceCard = ({ icon: IconComponent, title, description, images, isSpecial, price, index, buttonColor = 'red', buttonText = 'Learn More' }: ServiceCardProps) => {
  // Create URL-friendly service ID
  const serviceId = title.toLowerCase().replace(/&/g, '').replace(/\s+/g, '-').replace(/-+/g, '-');

  const scrollClass = index % 2 === 0 ? 'scroll-reveal-left' : 'scroll-reveal-right';
  
  return (
    <div className={`${isSpecial ? 'w-full md:w-3/4 lg:w-2/3 mx-auto' : 'w-full'} aspect-square ${scrollClass}`} style={{ transitionDelay: `${index * 0.1}s` }}>
      <Card
        className={`group relative border-2 h-full flex flex-col transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl overflow-hidden backdrop-blur-sm ${
          isSpecial 
            ? 'border-tech-yellow/30 bg-gradient-to-br from-tech-navy/95 to-black/95 hover:border-tech-yellow/50 hover:shadow-tech-yellow/20' 
            : 'border-border/50 bg-card/95 hover:border-tech-navy/30 hover:shadow-tech-navy/10 rounded-2xl'
        }`}
      >
        {/* Enhanced Background Image with Professional Overlay */}
        {images.length > 0 && (
          <div className="absolute inset-0 z-0">
            <img 
              src={images[0]} 
              alt={`${title} background`}
              className="w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-background/85 via-background/80 to-background/75"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent"></div>
          </div>
        )}
        
        {isSpecial && (
          <>
            <div className="absolute inset-0 bg-gradient-to-br from-tech-navy/40 via-tech-blue/20 to-transparent opacity-50 z-[1]"></div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-tech-yellow/20 rounded-full blur-3xl z-[1]"></div>
          </>
        )}
        
        <CardContent className="p-6 relative z-10 flex flex-col h-full">
          {/* Professional Icon Badge */}
          <div className={`inline-flex items-center justify-center w-12 h-12 mb-4 transition-all duration-500 ${
            isSpecial 
              ? 'bg-gradient-to-br from-tech-yellow/30 to-tech-yellow/10 border-2 border-tech-yellow/40 rounded-2xl shadow-lg shadow-tech-yellow/20' 
              : 'bg-gradient-to-br from-tech-navy/10 to-tech-blue/5 border-2 border-tech-navy/20 rounded-xl group-hover:scale-110 group-hover:border-tech-navy/40'
          }`}>
            <IconComponent className={`h-6 w-6 ${isSpecial ? 'text-tech-yellow' : 'text-tech-navy'}`} />
          </div>
          
          {/* Title with Enhanced Typography */}
          <h3 className={`text-lg font-bold mb-3 transition-colors line-clamp-2 font-poppins ${
            isSpecial ? 'text-white' : 'text-foreground group-hover:text-tech-navy'
          }`}>
            {title}
          </h3>
          
          {/* Premium Preview Image */}
          {images.length > 1 && (
            <div className="mb-4 border-2 overflow-hidden flex-shrink-0 rounded-2xl shadow-lg transition-all duration-500 group-hover:shadow-xl ${
              isSpecial ? 'border-tech-yellow/30' : 'border-border/50 group-hover:border-tech-navy/30'
            }">
              <img 
                src={images[1] || images[0]} 
                alt={`${title} preview`}
                className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          )}

          {/* Description with Enhanced Styling */}
          <div className="relative mb-4 flex-grow">
            <p className={`text-sm leading-relaxed p-4 border-2 relative z-10 font-nunito transition-all duration-300 ${
              isSpecial 
                ? 'text-white/90 bg-white/5 border-white/20 backdrop-blur-sm rounded-2xl' 
                : 'text-foreground/80 bg-gradient-to-br from-foreground/5 to-transparent border-border/30 rounded-xl group-hover:bg-foreground/10 group-hover:border-tech-navy/20'
            }`}>
              {description}
            </p>
          </div>

          {/* Premium Action Buttons */}
          <div className="flex items-center justify-end mt-auto gap-2">
            {!isSpecial && (
              <Button 
                variant="outline" 
                size="sm" 
                asChild
                className={`flex items-center gap-2 transition-all duration-300 text-sm px-4 h-9 border-2 font-nunito font-bold rounded-full shadow-lg hover:scale-105 ${
                  buttonColor === 'red' ? 'bg-tech-red border-tech-red text-white hover:bg-tech-red/90 hover:shadow-tech-red/20' :
                  buttonColor === 'yellow' ? 'bg-tech-yellow border-tech-yellow text-black hover:bg-tech-yellow/90 hover:shadow-tech-yellow/30' :
                  buttonColor === 'blue' ? 'bg-tech-blue border-tech-blue text-white hover:bg-tech-blue/90 hover:shadow-tech-blue/20' :
                  buttonColor === 'navy' ? 'bg-tech-navy border-tech-navy text-white hover:bg-tech-navy/90 hover:shadow-tech-navy/20' :
                  'bg-black border-black text-white hover:bg-black/90 hover:shadow-black/20'
                }`}
              >
                <Link to={`/services/${serviceId}`} className="flex items-center gap-2">
                  {buttonText}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            )}

            {isSpecial && (
              <Button 
                size="sm" 
                className="text-sm px-4 h-9 bg-tech-yellow text-black hover:bg-tech-yellow/90 font-nunito font-bold rounded-full shadow-lg shadow-tech-yellow/30 hover:scale-105 transition-all duration-300"
                asChild
              >
                <Link to="/streaming" className="flex items-center gap-2">
                  Hub
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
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
