import { useRef } from "react";
import { Quote } from "lucide-react";
import { useScrollZoom } from "@/hooks/useScrollZoom";

interface TestimonialCardProps {
  name: string;
  company: string;
  projectType: string;
  testimonial: string;
  avatar?: string;
  index: number;
}

const TestimonialCard = ({ name, company, projectType, testimonial, avatar, index }: TestimonialCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  useScrollZoom(cardRef, { startScale: 0.85, endScale: 1 });

  return (
    <div ref={cardRef} className="w-full aspect-square p-2">
      <div className={`border rounded-xl p-5 shadow-3d-card transition-all duration-300 h-full flex flex-col ${
        index % 2 === 0
          ? 'bg-tech-navy border-tech-navy'
          : 'bg-tech-orange border-tech-orange'
      }`}>
        {/* Quote Icon */}
        <div className="mb-3 flex-shrink-0">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
            index % 2 === 0 ? 'bg-tech-orange/20' : 'bg-tech-navy/20'
          }`}>
            <Quote className={`w-5 h-5 ${
              index % 2 === 0 ? 'text-tech-orange' : 'text-tech-navy'
            }`} />
          </div>
        </div>

        {/* Testimonial Text - scrollable if needed */}
        <div className="flex-grow overflow-hidden mb-3">
          <p className={`text-sm leading-relaxed line-clamp-6 ${
            index % 2 === 0 ? 'text-white' : 'text-tech-navy'
          }`}>
            "{testimonial}"
          </p>
        </div>

        {/* Client Info */}
        <div className={`flex items-center gap-3 pt-3 border-t flex-shrink-0 ${
          index % 2 === 0 ? 'border-white/20' : 'border-tech-navy/20'
        }`}>
          {/* Avatar */}
          {avatar ? (
            <img 
              src={avatar} 
              alt={name}
              className="w-10 h-10 rounded-full object-cover flex-shrink-0"
            />
          ) : (
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-base flex-shrink-0 ${
              index % 2 === 0
                ? 'bg-tech-orange text-tech-navy'
                : 'bg-tech-navy text-white'
            }`}>
              {name.charAt(0)}
            </div>
          )}
          
          <div className="flex-1 min-w-0">
            <h4 className={`font-bold text-sm truncate ${
              index % 2 === 0 ? 'text-white' : 'text-tech-navy'
            }`}>
              {name}
            </h4>
            <p className={`text-xs truncate ${
              index % 2 === 0 ? 'text-white/70' : 'text-tech-navy/70'
            }`}>
              {company}
            </p>
            <p className={`text-xs mt-0.5 truncate ${
              index % 2 === 0 ? 'text-white/60' : 'text-tech-navy/60'
            }`}>
              {projectType}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
