import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const projectImages = [
  '/lovable-uploads/lecqay-construction-new.jpg',
  '/lovable-uploads/yb-printing-latest.jpg',
  '/lovable-uploads/pokoloko-photography-new.jpg',
  '/lovable-uploads/rahisi-digital.jpg',
  '/lovable-uploads/vidownloader-project.jpg',
  '/lovable-uploads/radiotech-project.jpg',
  '/lovable-uploads/icube-project.jpg',
  '/lovable-uploads/bazeplay-project.png',
  '/lovable-uploads/chamayetu-project.png',
  '/lovable-uploads/iblix-project.png',
  '/lovable-uploads/medicare-project.png',
  '/lovable-uploads/noorquran-project.jpg',
];

const HeroProjectsCollage = () => {
  return (
    <div className="absolute inset-0 w-full h-full bg-tech-navy overflow-hidden">
      {/* Collage grid */}
      <div className="absolute inset-0 grid grid-cols-4 sm:grid-cols-6 grid-rows-3 gap-1 p-1">
        {projectImages.map((src, i) => (
          <div key={i} className="relative overflow-hidden bg-tech-navy/40">
            <img
              src={src}
              alt=""
              className="w-full h-full object-cover opacity-70"
              loading="lazy"
            />
          </div>
        ))}
      </div>

      {/* Dark overlay for legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-tech-navy/95 via-tech-navy/70 to-tech-navy/40" />

      {/* Foreground caption */}
      <div className="absolute inset-0 flex items-center">
        <div className="container mx-auto px-6 md:px-10 lg:px-16 max-w-5xl">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="inline-block w-6 h-6 bg-tech-yellow" aria-hidden />
              <span className="text-sm md:text-base font-bold uppercase tracking-wider font-poppins text-white">
                Our Portfolio
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold leading-[1.1] tracking-tight font-poppins text-white mb-3">
              12+ projects shipped across Africa & beyond
            </h2>
            <p className="hidden sm:block text-sm md:text-base text-white/85 font-nunito mb-4">
              Construction, e-commerce, streaming, fintech, healthcare, government — see what we've built.
            </p>
            <Link
              to="/my-projects"
              className="inline-flex items-center gap-2 bg-tech-yellow text-tech-navy hover:bg-white px-5 py-2.5 text-sm md:text-base font-bold font-poppins transition-colors"
            >
              View all projects <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroProjectsCollage;
