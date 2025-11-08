import { Quote } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  company: string;
  projectType: string;
  testimonial: string;
  avatar?: string;
  index: number;
}

const TestimonialCard = ({ name, company, projectType, testimonial, avatar, index }: TestimonialCardProps) => {
  const scrollClass = index % 2 === 0 ? 'scroll-reveal-left' : 'scroll-reveal-right';
  
  return (
    <div className={`w-full aspect-square p-2 ${scrollClass}`} style={{ transitionDelay: `${index * 0.15}s` }}>
      <div className="border border-white/30 bg-black/90 p-5 transition-all duration-300 h-full flex flex-col hover:border-white/40 hover:shadow-lg">
        {/* Quote Icon */}
        <div className="mb-3 flex-shrink-0">
          <div className="w-10 h-10 flex items-center justify-center bg-white/20">
            <Quote className="w-5 h-5 text-white" />
          </div>
        </div>

        {/* Testimonial Text - scrollable if needed */}
        <div className="flex-grow overflow-hidden mb-3">
          <p className="text-sm font-normal leading-relaxed line-clamp-6 text-white">
            "{testimonial}"
          </p>
        </div>

        {/* Client Info */}
        <div className="flex items-center gap-3 pt-3 border-t border-white/20 flex-shrink-0">
          {/* Avatar */}
          {avatar ? (
            <img 
              src={avatar} 
              alt={name}
              className="w-10 h-10 object-cover flex-shrink-0"
            />
          ) : (
            <div className="w-10 h-10 flex items-center justify-center font-normal text-base flex-shrink-0 bg-white/20 text-white">
              {name.charAt(0)}
            </div>
          )}
          
          <div className="flex-1 min-w-0">
            <h4 className="font-normal text-sm truncate text-white">
              {name}
            </h4>
            <p className="text-xs font-normal truncate text-white/80">
              {company}
            </p>
            <p className="text-xs font-normal mt-0.5 truncate text-white/70">
              {projectType}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
