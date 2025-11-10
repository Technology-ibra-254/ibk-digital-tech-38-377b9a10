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
    <section id="home" className="min-h-screen pt-0 pb-20 relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/lovable-uploads/hero-ibk-professional.png)' }}
      >
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="container mx-auto px-3 md:px-4 relative z-10">
        <div className="flex flex-col min-h-screen pt-20">
          {/* Top Section - Heading near logo (visible on desktop) */}
          <div className="hidden md:block pt-0 md:pt-8 pb-4 animate-fade-in px-1 md:px-0">
            <h1 className="text-2xl md:text-3xl font-bold text-white tracking-wide font-poppins animate-[fadeInScale_1s_ease-out]">
              Hi, I'm <span className="text-tech-orange">K. IBRAHIM</span>
            </h1>
            <h2 className="text-base md:text-lg font-normal text-white mt-2 font-nunito animate-[fadeIn_1.5s_ease-out]">
              A Freelance Software Developer, Online Services Provider, and Graphics/Logo Designer.
            </h2>
          </div>

          {/* Spacer to push content to bottom */}
          <div className="flex-grow"></div>

          {/* Bottom Section - Main Content */}
          <div className="pb-8 md:pb-12 animate-fade-in-up max-w-3xl w-full mx-auto space-y-6">
            {/* Mobile Heading - Shows at bottom on mobile */}
            <div className="md:hidden px-1 mb-4">
              <h1 className="text-xl font-bold text-white tracking-wide font-poppins animate-[fadeInScale_1s_ease-out]">
                Hi, I'm <span className="text-tech-orange">K. IBRAHIM</span>
              </h1>
              <h2 className="text-sm font-normal text-white mt-2 font-nunito animate-[fadeIn_1.5s_ease-out]">
                A Freelance Software Developer, Online Services Provider, and Graphics/Logo Designer.
              </h2>
            </div>
            {/* About Text Section */}
            <div className="p-4 md:p-6 bg-black/50 backdrop-blur-sm border border-white/20 text-white text-left space-y-4">
              <p className="text-sm md:text-base leading-relaxed font-nunito">
                Welcome to <span className="font-bold text-tech-orange">iBk Digital Tech</span>. I'm the founder and owner of this private digital enterprise, based in Kenya. I work on projects from around the world and offer a variety of services, including:
              </p>
              <ul className="list-disc list-inside space-y-2 text-sm md:text-base font-nunito">
                <li><span className="font-semibold">Website and Mobile App Development</span> (with SEO Optimization)</li>
                <li><span className="font-semibold">Graphics Design</span> (including logos, posters, flyers, etc.)</li>
                <li><span className="font-semibold">Online Services</span> (Company Registration, KRA PIN Registration, SHA Registration, Formal Letter Writing, Professional CV Creation, and more)</li>
                <li><span className="font-semibold">Online Streaming Applications</span> (for Sports, TV, Movies, and Series)</li>
              </ul>
              <p className="text-sm md:text-base leading-relaxed font-nunito">
                My main goal is to help your startups, brands, and businesses establish an online presence with easy customer access while keeping you entertained. Feel free to get started and learn more about my services and portfolio below.
              </p>
            </div>
            
            {/* CTA Buttons */}
            <div className="space-y-3 max-w-md mx-auto animate-scale-in">
              <Button
                onClick={handleViewProjects}
                disabled={loadingState === 'projects'}
                className="w-full bg-tech-orange text-tech-navy hover:bg-tech-orange/90 font-bold py-6 transition-all duration-300 hover:scale-105 text-lg font-poppins"
              >
                {loadingState === 'projects' ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Loading...
                  </>
                ) : (
                  'View My Projects'
                )}
              </Button>

              <Button 
                onClick={handleStreamingHub}
                disabled={loadingState === 'streaming'}
                className="w-full bg-foreground text-background hover:bg-foreground/90 font-bold py-6 transition-all duration-300 hover:scale-105 text-lg font-poppins"
              >
                {loadingState === 'streaming' ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Loading...
                  </>
                ) : (
                  'Streaming Hub'
                )}
              </Button>

              <Button 
                onClick={handleHireMe}
                disabled={loadingState === 'hire'}
                className="w-full bg-tech-red text-white hover:bg-tech-red/90 font-bold py-6 transition-all duration-300 hover:scale-105 text-lg font-poppins"
              >
                {loadingState === 'hire' ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Loading...
                  </>
                ) : (
                  'Hire me'
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;