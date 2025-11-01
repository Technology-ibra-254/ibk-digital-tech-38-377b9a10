import { useRef } from "react";
import { Quote } from "lucide-react";
import { useScrollZoom } from "@/hooks/useScrollZoom";

interface TestimonialCardProps {
  name: string;
  company: string;
  projectType: string;
  testimonial: string;
  avatar?: string;
}

const TestimonialCard = ({ name, company, projectType, testimonial, avatar }: TestimonialCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  useScrollZoom(cardRef, { startScale: 0.85, endScale: 1 });

  return (
    <div ref={cardRef} className="w-full aspect-square p-2">
      <div className="bg-card border border-border/50 rounded-xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)] transition-all duration-300 h-full flex flex-col">
        {/* Quote Icon */}
        <div className="mb-3 flex-shrink-0">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <Quote className="w-5 h-5 text-primary" />
          </div>
        </div>

        {/* Testimonial Text - scrollable if needed */}
        <div className="flex-grow overflow-hidden mb-3">
          <p className="text-foreground/90 text-sm leading-relaxed line-clamp-6">
            "{testimonial}"
          </p>
        </div>

        {/* Client Info */}
        <div className="flex items-center gap-3 pt-3 border-t border-border/50 flex-shrink-0">
          {/* Avatar */}
          {avatar ? (
            <img 
              src={avatar} 
              alt={name}
              className="w-10 h-10 rounded-full object-cover flex-shrink-0"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-base flex-shrink-0">
              {name.charAt(0)}
            </div>
          )}
          
          <div className="flex-1 min-w-0">
            <h4 className="font-bold text-foreground text-sm truncate">
              {name}
            </h4>
            <p className="text-xs text-muted-foreground truncate">
              {company}
            </p>
            <p className="text-xs text-muted-foreground/70 mt-0.5 truncate">
              {projectType}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
