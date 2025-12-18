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
      
      {/* Hero Section */}
      <section className="pt-20 pb-8 bg-tech-navy">
        <div className="container mx-auto px-4">
          <Link 
            to="/" 
            className="inline-flex items-center text-white/80 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            <span className="text-sm">Back to Home</span>
          </Link>
          
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-tech-yellow/20 rounded-full">
              <Lightbulb className="h-8 w-8 text-tech-yellow" />
            </div>
            <div>
              <span className="text-tech-yellow text-sm font-medium uppercase tracking-wider">Learn & Grow</span>
              <h1 className="text-3xl md:text-4xl font-bold text-white">Tech Tips</h1>
            </div>
          </div>
          <p className="text-white/70 max-w-2xl">
            Discover useful tips, tricks, and tutorials to enhance your tech skills and boost your productivity.
          </p>
        </div>
      </section>

      {/* Tips Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {techTips.map((tip, index) => (
              <div 
                key={tip.id}
                onClick={() => openLightbox(index)}
                className="group overflow-hidden rounded-xl bg-card border border-border shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="overflow-hidden">
                  <img 
                    src={tip.image} 
                    alt={`Tech Tip ${tip.id}`}
                    className="w-full h-auto object-contain group-hover:scale-105 transition-transform duration-500"
                  />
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
