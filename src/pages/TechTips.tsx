import { useState } from "react";
import { ArrowLeft, Lightbulb, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import SubpageFooter from "@/components/SubpageFooter";

const techTips = [
  { id: 1, image: "/lovable-uploads/tech-tip-1.png" },
  { id: 2, image: "/lovable-uploads/tech-tip-2.png" },
  { id: 3, image: "/lovable-uploads/tech-tip-3.png" },
  { id: 4, image: "/lovable-uploads/tech-tip-4.png" },
  { id: 5, image: "/lovable-uploads/tech-tip-5.png" },
  { id: 6, image: "/lovable-uploads/tech-tip-6.png" },
  { id: 7, image: "/lovable-uploads/tech-tip-7.png" },
  { id: 8, image: "/lovable-uploads/tech-tip-8.png" },
  { id: 9, image: "/lovable-uploads/tech-tip-9.png" },
  { id: 10, image: "/lovable-uploads/tech-tip-10.png" },
  { id: 11, image: "/lovable-uploads/tech-tip-11.png" },
  { id: 12, image: "/lovable-uploads/tech-tip-12.png" },
  { id: 13, image: "/lovable-uploads/tech-tip-13.png" },
  { id: 14, image: "/lovable-uploads/tech-tip-14.png" },
  { id: 15, image: "/lovable-uploads/tech-tip-15.png" },
  { id: 16, image: "/lovable-uploads/tech-tip-16.png" },
  { id: 17, image: "/lovable-uploads/tech-tip-17.png" },
  { id: 18, image: "/lovable-uploads/tech-tip-18.png" },
  { id: 19, image: "/lovable-uploads/tech-tip-19.png" },
  { id: 20, image: "/lovable-uploads/tech-tip-20.png" },
  { id: 21, image: "/lovable-uploads/tech-tip-21.png" }
];

const TechTips = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setSelectedIndex(index);
  const closeLightbox = () => setSelectedIndex(null);
  
  const goToPrevious = () => {
    if (selectedIndex !== null) {
      setSelectedIndex(selectedIndex === 0 ? techTips.length - 1 : selectedIndex - 1);
    }
  };
  
  const goToNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex(selectedIndex === techTips.length - 1 ? 0 : selectedIndex + 1);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section with Background Image */}
      <section className="pt-16 relative overflow-hidden min-h-[400px] md:min-h-[450px]">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/lovable-uploads/tech-tips-hero.jpg)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-tech-navy/90 via-tech-navy/70 to-tech-navy/50"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10 flex flex-col justify-center min-h-[400px] md:min-h-[450px]">
          <Link 
            to="/" 
            className="inline-flex items-center text-white/80 hover:text-white transition-colors mb-6 w-fit"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            <span className="text-sm">Back to Home</span>
          </Link>
          
          <div className="max-w-xl">
            <span className="inline-block px-4 py-1.5 bg-tech-yellow/20 border border-tech-yellow/40 text-tech-yellow text-sm font-medium mb-4 backdrop-blur-sm rounded-full">
              Learn & Grow
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
              Tech <span className="text-tech-yellow">Tips</span>
            </h1>
            <p className="text-white/80 text-lg md:text-xl max-w-lg">
              Discover useful tips, tricks, and tutorials to enhance your tech skills and boost your productivity.
            </p>
            <p className="text-white/60 text-sm mt-3">
              {techTips.length} tips available
            </p>
          </div>
        </div>
      </section>

      {/* Tips Grid - Redesigned */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 md:gap-6 space-y-4 md:space-y-6">
            {techTips.map((tip, index) => (
              <div 
                key={tip.id}
                onClick={() => openLightbox(index)}
                className="break-inside-avoid group overflow-hidden rounded-2xl bg-card border-2 border-border/50 shadow-lg hover:shadow-2xl hover:border-tech-yellow/50 transition-all duration-300 cursor-pointer relative"
              >
                <div className="overflow-hidden">
                  <img 
                    src={tip.image} 
                    alt={`Tech Tip ${tip.id}`}
                    className="w-full h-auto object-contain group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-tech-navy/0 group-hover:bg-tech-navy/20 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 px-4 py-2 rounded-full shadow-lg">
                    <span className="text-tech-navy font-semibold text-sm">Click to view</span>
                  </div>
                </div>
                {/* Tip number badge */}
                <div className="absolute top-3 left-3 bg-tech-navy/80 backdrop-blur-sm text-white text-xs font-bold px-2.5 py-1 rounded-full">
                  #{tip.id}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedIndex !== null && (
        <div 
          className="fixed inset-0 z-[500] bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button 
            onClick={closeLightbox}
            className="absolute top-4 right-4 p-2 text-white/80 hover:text-white bg-white/10 rounded-full transition-colors z-10"
          >
            <X className="h-6 w-6" />
          </button>

          {/* Counter */}
          <div className="absolute top-4 left-4 text-white/80 text-sm font-medium bg-white/10 px-3 py-1 rounded-full">
            {selectedIndex + 1} / {techTips.length}
          </div>

          {/* Previous Button */}
          <button 
            onClick={(e) => { e.stopPropagation(); goToPrevious(); }}
            className="absolute left-2 md:left-4 p-2 md:p-3 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors z-10"
          >
            <ChevronLeft className="h-6 w-6 md:h-8 md:w-8" />
          </button>

          {/* Image */}
          <div 
            className="max-w-[90vw] max-h-[85vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src={techTips[selectedIndex].image} 
              alt={`Tech Tip ${selectedIndex + 1}`}
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
            />
          </div>

          {/* Next Button */}
          <button 
            onClick={(e) => { e.stopPropagation(); goToNext(); }}
            className="absolute right-2 md:right-4 p-2 md:p-3 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors z-10"
          >
            <ChevronRight className="h-6 w-6 md:h-8 md:w-8" />
          </button>
        </div>
      )}

      <SubpageFooter />
    </div>
  );
};

export default TechTips;
