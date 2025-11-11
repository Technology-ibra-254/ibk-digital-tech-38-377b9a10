import { Button } from "@/components/ui/button";
import { Phone, Facebook, Instagram, Mail, Linkedin, Loader2 } from "lucide-react";
import { SiWhatsapp, SiX } from "react-icons/si";
import { useNavigate } from "react-router-dom";
import { useState } from "react";


const HeroSection = () => {
  const navigate = useNavigate();
  const [loadingState, setLoadingState] = useState<string | null>(null);
  const [showContactOptions, setShowContactOptions] = useState(false);

  const handleViewProjects = () => {
    setLoadingState('projects');
    setTimeout(() => {
      navigate('/my-projects');
      setLoadingState(null);
    }, 300);
  };

  const handleStreamingHub = () => {
    setLoadingState('streaming');
    setTimeout(() => {
      navigate('/streaming');
      setLoadingState(null);
    }, 300);
  };

  const handleServices = () => {
    setLoadingState('services');
    setTimeout(() => {
      navigate('/services');
      setLoadingState(null);
    }, 300);
  };

  const handleHireMe = () => {
    setLoadingState('hire');
    setTimeout(() => {
      navigate('/send-message');
      setLoadingState(null);
    }, 300);
  };

  return (
    <section id="home" className="min-h-screen pt-16 relative overflow-hidden">
      {/* Background Image with Gradient Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/lovable-uploads/hero-ibk-professional.png)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col justify-center min-h-screen py-12 md:py-16">
          
          {/* Hero Content Container */}
          <div className="max-w-6xl mx-auto w-full space-y-8 md:space-y-12">
            
            {/* Header Section */}
            <div className="text-center md:text-left space-y-4 animate-fade-in">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight font-poppins">
                Hi, I'm <span className="text-tech-orange bg-clip-text">K. IBRAHIM</span>
              </h1>
              <p className="text-lg sm:text-xl md:text-2xl text-white/90 font-light font-nunito max-w-3xl md:max-w-none">
                Freelance Software Developer | Online Services Provider | Graphics/Logo Designer
              </p>
            </div>

            {/* Main Content Grid */}
            <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-start animate-fade-in-up">
              
              {/* About Section */}
              <div className="bg-black/60 backdrop-blur-md border border-white/20 rounded-xl p-6 md:p-8 space-y-5 shadow-2xl">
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
                <div className="bg-black/60 backdrop-blur-md border border-white/20 rounded-xl p-6 md:p-8 space-y-4 shadow-2xl">
                  <h3 className="text-xl md:text-2xl font-bold text-white font-poppins text-center md:text-left">
                    Get Started
                  </h3>
                  
                  <div className="space-y-3">
                    <Button
                      onClick={handleViewProjects}
                      disabled={loadingState === 'projects'}
                      className="w-full bg-tech-orange text-tech-navy hover:bg-tech-orange/90 font-bold py-5 md:py-6 transition-all duration-300 hover:scale-105 text-base md:text-lg font-poppins rounded-lg shadow-lg"
                    >
                      {loadingState === 'projects' ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Loading...
                        </>
                      ) : (
                        'View My Projects'
                      )}
                    </Button>

                    <Button 
                      onClick={handleStreamingHub}
                      disabled={loadingState === 'streaming'}
                      className="w-full bg-foreground text-background hover:bg-foreground/90 font-bold py-5 md:py-6 transition-all duration-300 hover:scale-105 text-base md:text-lg font-poppins rounded-lg shadow-lg"
                    >
                      {loadingState === 'streaming' ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Loading...
                        </>
                      ) : (
                        'Streaming Hub'
                      )}
                    </Button>

                    <Button 
                      onClick={handleHireMe}
                      disabled={loadingState === 'hire'}
                      className="w-full bg-tech-red text-white hover:bg-tech-red/90 font-bold py-5 md:py-6 transition-all duration-300 hover:scale-105 text-base md:text-lg font-poppins rounded-lg shadow-lg"
                    >
                      {loadingState === 'hire' ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Loading...
                        </>
                      ) : (
                        'Hire Me'
                      )}
                    </Button>
                  </div>
                </div>
                
                {/* Quick Info Badge */}
                <div className="bg-tech-orange/10 backdrop-blur-sm border border-tech-orange/30 rounded-xl p-4 text-center">
                  <p className="text-white text-sm md:text-base font-nunito">
                    🌍 <strong>Based in Kenya</strong> • Working Globally
                  </p>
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