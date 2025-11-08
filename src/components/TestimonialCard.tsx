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
  
  // Define 4 different color schemes with visible text
  const colorSchemes = [
    { bg: 'bg-black/90', border: 'border-white/30', hoverBorder: 'hover:border-white/40', text: 'text-white', iconBg: 'bg-white/20' },
    { bg: 'bg-[#001f3f]', border: 'border-blue-300/30', hoverBorder: 'hover:border-blue-300/40', text: 'text-white', iconBg: 'bg-blue-300/20' },
    { bg: 'bg-red-900', border: 'border-red-300/30', hoverBorder: 'hover:border-red-300/40', text: 'text-white', iconBg: 'bg-red-300/20' },
    { bg: 'bg-yellow-600', border: 'border-yellow-200/30', hoverBorder: 'hover:border-yellow-200/40', text: 'text-white', iconBg: 'bg-yellow-200/20' },
  ];
  
  const colorScheme = colorSchemes[index % 4];
  
  return (
    <div className={`w-full aspect-square p-2 ${scrollClass}`} style={{ transitionDelay: `${index * 0.15}s` }}>
      <div className={`border ${colorScheme.border} ${colorScheme.bg} p-5 transition-all duration-300 h-full flex flex-col ${colorScheme.hoverBorder} hover:shadow-lg`}>
        {/* Quote Icon */}
        <div className="mb-3 flex-shrink-0">
          <div className={`w-10 h-10 flex items-center justify-center ${colorScheme.iconBg} rounded-lg`}>
            <Quote className={`w-5 h-5 ${colorScheme.text}`} />
          </div>
        </div>

        {/* Testimonial Text - scrollable if needed */}
        <div className="flex-grow overflow-hidden mb-3">
          <p className={`text-sm font-normal leading-relaxed line-clamp-6 ${colorScheme.text}`}>
            "{testimonial}"
          </p>
        </div>

        {/* Client Info */}
        <div className={`flex items-center gap-3 pt-3 border-t ${colorScheme.border} flex-shrink-0`}>
          {/* Avatar */}
          {avatar ? (
            <img 
              src={avatar} 
              alt={name}
              className="w-10 h-10 object-cover flex-shrink-0 rounded-lg"
            />
          ) : (
            <div className={`w-10 h-10 flex items-center justify-center font-normal text-base flex-shrink-0 ${colorScheme.iconBg} ${colorScheme.text} rounded-lg`}>
              {name.charAt(0)}
            </div>
          )}
          
          <div className="flex-1 min-w-0">
            <h4 className={`font-normal text-sm truncate ${colorScheme.text}`}>
              {name}
            </h4>
            <p className={`text-xs font-normal truncate ${colorScheme.text} opacity-80`}>
              {company}
            </p>
            <p className={`text-xs font-normal mt-0.5 truncate ${colorScheme.text} opacity-70`}>
              {projectType}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
