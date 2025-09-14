import { useState } from "react";
import { ExternalLink, Eye } from "lucide-react";

interface ProjectCardProps {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  tools?: Array<{ name: string; icon: React.ComponentType<any>; color: string }>;
  link?: string;
  onClick?: () => void;
}

const ProjectCard = ({ 
  id, 
  title, 
  description, 
  image, 
  category, 
  tools = [], 
  link, 
  onClick 
}: ProjectCardProps) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else if (link) {
      window.open(link, '_blank', 'noopener,noreferrer');
    }
  };

  const handleImageClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (tools.length > 0) {
      setIsFlipped(!isFlipped);
    }
  };

  return (
    <div className="group relative rounded-2xl overflow-hidden bg-card border border-border hover:border-border/80 transition-all duration-500 shadow-3d-card hover:shadow-3d-card-hover hover:scale-[1.02]">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
      
      {/* Image with flip animation for tools */}
      <div className="perspective-1000 relative">
        <div 
          className={`relative w-full h-56 transform-style-preserve-3d transition-transform duration-700 ${
            tools.length > 0 ? 'cursor-pointer' : ''
          } ${isFlipped ? 'rotate-y-180' : ''}`}
          onClick={handleImageClick}
        >
          {/* Front Side - Project Image */}
          <figure className="absolute inset-0 backface-hidden overflow-hidden">
            <img
              src={image}
              alt={`${title} preview`}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
              <div className="w-10 h-10 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center border border-border/50">
                {link ? (
                  <ExternalLink className="w-5 h-5 text-primary" />
                ) : (
                  <Eye className="w-5 h-5 text-primary" />
                )}
              </div>
            </div>
          </figure>
          
          {/* Back Side - Tools Information */}
          {tools.length > 0 && (
            <div className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-foreground/10 to-foreground/15 border border-foreground/20 flex flex-col justify-center items-center p-6">
              <h4 className="text-lg font-bold text-foreground mb-4">Tools & Technologies</h4>
              <div className="grid grid-cols-2 gap-3 w-full">
                {tools.map((tool, index) => {
                  const IconComponent = tool.icon;
                  return (
                    <div key={index} className="bg-background/50 backdrop-blur-sm rounded-lg p-2 text-center">
                      <IconComponent className={`${tool.color} w-5 h-5 mx-auto mb-1`} />
                      <span className="text-xs font-medium">{tool.name}</span>
                    </div>
                  );
                })}
              </div>
              <p className="text-xs text-center mt-3 text-foreground/70">Tap image again to flip back</p>
            </div>
          )}
        </div>
      </div>
      
      {/* Card Content */}
      <div className="p-6 relative z-10">
        <div className="flex items-start justify-between mb-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
            <span className="text-xs font-medium text-primary">{category}</span>
          </div>
        </div>
        
        <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-foreground/80 transition-colors leading-tight">
          {title}
        </h3>
        
        <p className="text-foreground/70 text-sm leading-relaxed mb-4">
          {description}
        </p>
        
        {(link || onClick) && (
          <button 
            onClick={handleClick}
            className="flex items-center text-foreground hover:text-foreground/80 transition-colors cursor-pointer"
          >
            <span className="text-sm font-medium">
              {link ? 'View Live Project' : 'View Details'}
            </span>
            <ExternalLink className="w-4 h-4 ml-2 transition-transform hover:translate-x-1" />
          </button>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;