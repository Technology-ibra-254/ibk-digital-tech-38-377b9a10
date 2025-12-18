import { ArrowLeft, Lightbulb } from "lucide-react";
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
  { id: 10, image: "/lovable-uploads/tech-tip-10.png" }
];

const TechTips = () => {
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
                className="group overflow-hidden rounded-xl bg-card border border-border shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img 
                    src={tip.image} 
                    alt={`Tech Tip ${tip.id}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SubpageFooter />
    </div>
  );
};

export default TechTips;
