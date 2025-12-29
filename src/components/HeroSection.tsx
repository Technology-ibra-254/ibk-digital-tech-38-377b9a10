import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Lightbulb } from "lucide-react";


const HeroSection = () => {
  const navigate = useNavigate();

  const handleViewProjects = () => {
    navigate('/my-projects');
  };

  const handleHireMe = () => {
    navigate('/send-message');
  };

  const handleTechTips = () => {
    navigate('/tech-tips');
  };

  return (
    <section id="home" className="min-h-screen pt-16 relative overflow-hidden">
      {/* Background Image with Gradient Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/lovable-uploads/ibi-digital-tech-hero.jpg)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col min-h-screen py-8 md:py-12">
          
          {/* Header Section - Top Left Aligned */}
          <div className="text-left space-y-3 pt-2 md:pt-4 max-w-6xl mx-auto w-full">
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight font-poppins animate-fade-in-scale" style={{ animationDelay: '0.1s' }}>
              Hi, I'm <span className="text-tech-yellow bg-clip-text">K. IBRAHIM</span>
            </h1>
            <p className="text-sm sm:text-lg md:text-xl text-white/90 font-light font-nunito animate-fade-in" style={{ animationDelay: '0.3s' }}>
              Freelance Software Developer | Online Services Provider | Graphics/Logo Designer
            </p>
          </div>

          {/* Mobile Portrait - Centered above content */}
          <div className="flex md:hidden justify-center py-4 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="relative h-52 overflow-hidden">
              <img 
                src="/lovable-uploads/ibrahim-portrait-hero.png" 
                alt="K. Ibrahim - Founder of iBk Digital Tech"
                className="w-56 h-auto object-contain drop-shadow-2xl"
              />
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/70 to-transparent"></div>
            </div>
          </div>

          {/* Spacer to push content to bottom */}
          <div className="flex-grow"></div>

          {/* Main Content Grid */}
          <div className="max-w-6xl mx-auto w-full pb-8 md:pb-12">
            <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-start">
              
              {/* About Section */}
              <div className="bg-black/60 border border-white/20 p-6 md:p-8 space-y-5 shadow-2xl animate-slide-in-left" style={{ animationDelay: '0.5s' }}>
                <div className="space-y-4 text-white">
                  <p className="text-base md:text-lg leading-relaxed font-nunito">
                    Welcome to <span className="font-bold text-tech-orange">iBk Digital Tech</span>. I'm the founder of this private digital enterprise based in Kenya, working on projects worldwide.
                  </p>
                  
                  <div className="space-y-3">
                    <h3 className="font-semibold text-lg text-tech-orange font-poppins">Services I Offer:</h3>
                    <ul className="space-y-2.5 text-sm md:text-base font-nunito">
                      <li className="flex items-start gap-2">
                        <span className="text-tech-orange mt-1">•</span>
                        <span><strong>Website & Mobile App Development</strong> (with SEO Optimization)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-tech-orange mt-1">•</span>
                        <span><strong>Graphics Design</strong> (logos, posters, flyers, etc.)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-tech-orange mt-1">•</span>
                        <span><strong>Online Services</strong> (Company Registration, KRA PIN, SHA, CV Creation, etc.)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-tech-orange mt-1">•</span>
                        <span><strong>Streaming Applications</strong> (Sports, TV, Movies, Series)</span>
                      </li>
                    </ul>
                  </div>
                  
                  <p className="text-sm md:text-base leading-relaxed font-nunito pt-2">
                    My mission is to help startups, brands, and businesses establish a strong online presence with seamless customer access.
                  </p>
                </div>
              </div>

              {/* CTA Section */}
              <div className="space-y-4 md:space-y-5">
                {/* Desktop Portrait Image */}
                <div className="hidden md:flex justify-center animate-fade-in" style={{ animationDelay: '0.6s' }}>
                  <img 
                    src="/lovable-uploads/ibrahim-portrait-hero.png" 
                    alt="K. Ibrahim - Founder of iBk Digital Tech"
                    className="w-48 h-auto object-contain drop-shadow-2xl"
                  />
                </div>
                
                <div className="bg-black/60 border border-white/20 p-6 md:p-8 space-y-4 shadow-2xl animate-slide-in-right" style={{ animationDelay: '0.7s' }}>
                  
                  <div className="space-y-3">
                    <Button
                      onClick={handleViewProjects}
                      className="w-full text-white hover:opacity-90 font-bold py-5 md:py-6 transition-all duration-300 hover:scale-105 text-base md:text-lg font-poppins rounded-lg shadow-lg"
                      style={{ backgroundColor: 'rgba(0, 31, 63, 0.95)' }}
                    >
                      View My Projects
                    </Button>

                    <Button 
                      onClick={handleHireMe}
                      className="w-full bg-tech-red text-white hover:bg-tech-red/90 font-bold py-5 md:py-6 transition-all duration-300 hover:scale-105 text-base md:text-lg font-poppins rounded-lg shadow-lg"
                    >
                      Book a Service
                    </Button>

                    <Button 
                      onClick={handleTechTips}
                      className="w-full bg-tech-yellow text-tech-navy hover:bg-tech-yellow/90 font-bold py-5 md:py-6 transition-all duration-300 hover:scale-105 text-base md:text-lg font-poppins rounded-lg shadow-lg flex items-center justify-center gap-2"
                    >
                      <Lightbulb className="h-5 w-5" />
                      Learn Tech Tips
                    </Button>
                  </div>
                </div>
              </div>
              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;