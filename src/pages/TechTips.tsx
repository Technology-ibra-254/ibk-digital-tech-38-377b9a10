import { useState, useEffect, useRef } from "react";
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
  { id: 16, image: "/lovable-uploads/tech-tip-16.png" },
  { id: 17, image: "/lovable-uploads/tech-tip-17.png" },
  { id: 18, image: "/lovable-uploads/tech-tip-18.png" },
  { id: 19, image: "/lovable-uploads/tech-tip-19.png" },
  { id: 22, image: "/lovable-uploads/tech-tip-22.png" },
  { id: 23, image: "/lovable-uploads/tech-tip-23.png" },
  { id: 24, image: "/lovable-uploads/tech-tip-24.png" },
  { id: 25, image: "/lovable-uploads/tech-tip-25.png" },
  { id: 26, image: "/lovable-uploads/tech-tip-26.png" },
  { id: 27, image: "/lovable-uploads/tech-tip-27.png" },
  { id: 28, image: "/lovable-uploads/tech-tip-28.png" },
  { id: 29, image: "/lovable-uploads/tech-tip-29.png" },
  { id: 30, image: "/lovable-uploads/tech-tip-30.png" },
  { id: 31, image: "/lovable-uploads/tech-tip-31.png" }
];

const TechTips = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.getAttribute('data-index'));
          if (entry.isIntersecting) {
            setVisibleCards((prev) => new Set([...prev, index]));
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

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
      
      {/* Hero Section with Full Visible Background Image */}
      <section className="pt-16 relative overflow-hidden">
        {/* Full visible background image */}
        <div className="relative w-full">
          <img 
            src="/lovable-uploads/tech-tips-hero.jpg" 
            alt="Tech Tips Hero"
            className="w-full h-auto object-cover"
          />
          {/* Bottom-only gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
          
          {/* Back button positioned at top */}
          <div className="absolute top-4 left-4 z-10">
            <Link 
              to="/" 
              className="inline-flex items-center text-foreground hover:text-foreground transition-colors bg-background px-3 py-1.5 rounded-full border border-border"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              <span className="text-sm font-medium">Back to Home</span>
            </Link>
          </div>
          
          {/* Text content positioned at bottom with animations */}
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
            <div className="container mx-auto">
              <div className="max-w-2xl">
                <span 
                  className={`inline-block px-4 py-1.5 bg-tech-yellow border border-border text-tech-navy text-sm font-medium mb-4 rounded-full transition-all duration-700 ease-out ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  Learn & Grow
                </span>
                <h1 
                  className={`text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 transition-all duration-700 ease-out delay-100 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  Tech <span className="text-tech-yellow">Tips</span>
                </h1>
                <p 
                  className={`text-white/90 text-lg md:text-xl max-w-lg transition-all duration-700 ease-out delay-200 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  Discover useful tips, tricks, and tutorials to enhance your tech skills and boost your productivity.
                </p>
                <p 
                  className={`text-white/70 text-sm mt-3 flex items-center gap-2 transition-all duration-700 ease-out delay-300 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  <Lightbulb className="h-4 w-4 text-tech-yellow" />
                  {techTips.length} tips available
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tips Grid - Redesigned with scroll animations */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 md:gap-6 space-y-4 md:space-y-6">
            {techTips.map((tip, index) => (
              <div 
                key={tip.id}
                ref={(el) => (cardRefs.current[index] = el)}
                data-index={index}
                onClick={() => openLightbox(index)}
                className={`break-inside-avoid group overflow-hidden bg-card border border-border/30 transition-all duration-700 cursor-pointer relative
                  ${visibleCards.has(index) 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-8'}
                  ${index % 3 === 0 ? 'delay-0' : index % 3 === 1 ? 'delay-100' : 'delay-200'}
                  hover:border-tech-yellow/50 hover:scale-[1.02]`}
                style={{ transitionDelay: `${(index % 6) * 50}ms` }}
              >
                <div className="overflow-hidden">
                  <img 
                    src={tip.image} 
                    alt={`Tech Tip ${tip.id}`}
                    className="w-full h-auto object-contain group-hover:scale-[1.05] transition-transform duration-500"
                  />
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-transparent group-hover:bg-tech-navy transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-background px-4 py-2 border border-border">
                    <span className="text-tech-navy font-semibold text-sm">Click to view</span>
                  </div>
                </div>
                {/* Tip number badge */}
                <div className="absolute top-3 left-3 bg-tech-navy text-white text-xs font-bold px-2.5 py-1">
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
          className="fixed inset-0 z-[500] bg-background flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button 
            onClick={closeLightbox}
            className="absolute top-4 right-4 p-2 text-foreground hover:text-foreground bg-muted rounded-full transition-colors z-10 border border-border"
          >
            <X className="h-6 w-6" />
          </button>

          {/* Counter */}
          <div className="absolute top-4 left-4 text-foreground text-sm font-medium bg-muted px-3 py-1 rounded-full border border-border">
            {selectedIndex + 1} / {techTips.length}
          </div>

          {/* Previous Button */}
          <button 
            onClick={(e) => { e.stopPropagation(); goToPrevious(); }}
            className="absolute left-2 md:left-4 p-2 md:p-3 text-foreground hover:text-foreground bg-muted rounded-full transition-colors z-10 border border-border"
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
            className="absolute right-2 md:right-4 p-2 md:p-3 text-foreground hover:text-foreground bg-muted rounded-full transition-colors z-10 border border-border"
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
