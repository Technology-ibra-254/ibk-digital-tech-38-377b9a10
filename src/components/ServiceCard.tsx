import { ArrowRight, LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

type IconType = LucideIcon | string;

interface ServiceCardProps {
  icon: IconType;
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

const renderIcon = (icon: IconType, className: string) => {
  if (typeof icon === 'string') {
    return <img src={icon} alt="" className={className + ' object-contain'} loading="lazy" />;
  }
  const Cmp = icon;
  return <Cmp className={className} />;
};

const ServiceCard = ({
  icon,
  title,
  description,
  images,
  isSpecial,
  price,
  index,
  buttonColor = 'red',
  buttonText = 'Learn More',
  backgroundImage
}: ServiceCardProps) => {
  const serviceId = title.toLowerCase().replace(/&/g, '').replace(/\s+/g, '-').replace(/-+/g, '-');

  if (isSpecial) {
    return (
      <div className="w-full md:col-span-2 lg:col-span-3">
        <div className="group relative overflow-hidden rounded-lg bg-[#0a1628] h-64 md:h-72 transition-shadow duration-300 hover:shadow-xl">
          {backgroundImage && (
            <div className="absolute inset-0">
              <img
                src={backgroundImage}
                alt={title}
                className="w-full h-full object-cover opacity-60 group-hover:opacity-70 transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
            </div>
          )}

          <div className="relative z-10 h-full flex flex-col justify-center p-8 md:p-12 max-w-xl">
            <span className="text-white/80 text-xs font-semibold tracking-wider uppercase mb-3">Featured</span>

            <h3 className="text-2xl md:text-3xl font-semibold text-white mb-3">
              {title}
            </h3>

            <p className="text-white/80 text-sm md:text-base mb-6 leading-relaxed">
              {description}
            </p>

            <Link
              to="/streaming"
              className="inline-flex w-fit items-center gap-2 rounded-sm bg-white px-5 py-2.5 text-sm font-semibold text-[#0a1628] transition-colors hover:bg-white/90"
            >
              Stream Now
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Link to={`/services/${serviceId}`} className="block w-full h-full">
      <div className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-shadow duration-300 hover:shadow-lg">

        {/* Image Section */}
        <div className="relative h-44 overflow-hidden">
          {images.length > 0 && (
            <img
              src={images[0]}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          )}

          {/* Price tag on image */}
          {price && (
            <div className="absolute bottom-3 right-3 rounded-sm bg-white px-3 py-1.5 shadow-md dark:bg-card">
              <span className="text-sm font-semibold text-foreground">{price}</span>
              {(() => {
                const match = price.match(/KES\s*([\d,]+)(?:\s*(?:to|-)\s*([\d,]+))?/);
                if (!match) return null;
                const rate = 130;
                const low = Math.round(parseInt(match[1].replace(/,/g, '')) / rate);
                const high = match[2] ? Math.round(parseInt(match[2].replace(/,/g, '')) / rate) : null;
                return (
                  <span className="block text-[10px] text-muted-foreground font-medium">
                    ≈ {high ? `$${low} to $${high}` : `$${low}`} USD
                  </span>
                );
              })()}
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
              {renderIcon(icon, "h-10 w-10 text-[#0067b8]")}
            </div>
            <h3 className="text-base font-semibold text-foreground line-clamp-2">
              {title}
            </h3>
          </div>

          <p className="text-muted-foreground text-sm mb-5 leading-relaxed line-clamp-2">
            {description}
          </p>

          {/* Action link */}
          <div className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-[#0067b8]">
            {buttonText}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ServiceCard;
