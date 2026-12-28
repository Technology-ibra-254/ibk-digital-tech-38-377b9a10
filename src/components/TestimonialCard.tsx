interface TestimonialCardProps {
  name: string;
  company: string;
  projectType: string;
  testimonial: string;
  avatar?: string;
  index: number;
}

const TestimonialCard = ({ name, company, projectType, testimonial, avatar }: TestimonialCardProps) => {
  return (
    <div className="h-full p-2">
      <div className="h-full flex flex-col bg-card border border-border rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-3">{projectType}</p>
        <p className="flex-grow text-base leading-relaxed text-foreground line-clamp-6">"{testimonial}"</p>
        <div className="flex items-center gap-3 pt-5 mt-5 border-t border-border">
          {avatar ? (
            <img src={avatar} alt={name} className="w-10 h-10 object-cover rounded-full flex-shrink-0" />
          ) : (
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center font-semibold">{name.charAt(0)}</div>
          )}
          <div className="min-w-0">
            <p className="font-semibold text-sm text-foreground break-words">{name}</p>
            <p className="text-xs text-muted-foreground break-words">{company}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
