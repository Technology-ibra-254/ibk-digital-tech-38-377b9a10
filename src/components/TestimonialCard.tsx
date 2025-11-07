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
  return (
    <div className="w-full aspect-square p-2">
      <div className="border border-border bg-black/80 p-5 transition-all duration-300 h-full flex flex-col hover:border-foreground/20 hover:shadow-lg">
        {/* Quote Icon */}
        <div className="mb-3 flex-shrink-0">
          <div className="w-10 h-10 flex items-center justify-center bg-foreground/10">
            <Quote className="w-5 h-5 text-foreground" />
          </div>
        </div>

        {/* Testimonial Text - scrollable if needed */}
        <div className="flex-grow overflow-hidden mb-3">
          <p className="text-sm font-normal leading-relaxed line-clamp-6 text-foreground">
            "{testimonial}"
          </p>
        </div>

        {/* Client Info */}
        <div className="flex items-center gap-3 pt-3 border-t border-border flex-shrink-0">
          {/* Avatar */}
          {avatar ? (
            <img 
              src={avatar} 
              alt={name}
              className="w-10 h-10 object-cover flex-shrink-0"
            />
          ) : (
            <div className="w-10 h-10 flex items-center justify-center font-normal text-base flex-shrink-0 bg-foreground/10 text-foreground">
              {name.charAt(0)}
            </div>
          )}
          
          <div className="flex-1 min-w-0">
            <h4 className="font-normal text-sm truncate text-foreground">
              {name}
            </h4>
            <p className="text-xs font-normal truncate text-foreground/70">
              {company}
            </p>
            <p className="text-xs font-normal mt-0.5 truncate text-foreground/60">
              {projectType}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
