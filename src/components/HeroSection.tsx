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

  return (
    <section id="home" className="min-h-screen pt-0 pb-20 relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/lovable-uploads/hero-professional-photo.png)' }}
      >
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="container mx-auto px-3 md:px-4 relative z-10">
        <div className="flex flex-col min-h-screen pt-20">
          {/* Top Section - Heading near logo */}
          <div className="pt-0 md:pt-8 pb-4 animate-fade-in px-1 md:px-0">
            <h1 className="text-2xl md:text-3xl font-bold text-white tracking-wide font-poppins">Hi, I'm K. IBRAHIM</h1>
            <h2 className="text-base md:text-lg font-normal text-tech-orange mt-2 font-nunito">A Freelance Software Developer, Online Services Provider, and Graphics/Logo Designer.</h2>
          </div>

          {/* Spacer to push content to bottom */}
          <div className="flex-grow"></div>

          {/* Bottom Section - Main Content */}
          <div className="pb-20 animate-fade-in-up max-w-3xl w-full mx-auto space-y-6">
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
                onClick={() => setShowContactOptions(!showContactOptions)}
                className="w-full bg-tech-red text-white hover:bg-tech-red/90 font-bold py-6 transition-all duration-300 hover:scale-105 text-lg font-poppins"
              >
                Contact Me
              </Button>

              {/* Contact Options - Shows below button */}
              {showContactOptions && (
                <div className="grid grid-cols-2 gap-3 animate-fade-in-up p-4 bg-black/40 backdrop-blur-sm border border-white/20">
                  <a
                    href="https://wa.me/254757033657"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 p-4 bg-green-500 hover:bg-green-600 transition-all duration-300 hover:scale-105"
                  >
                    <SiWhatsapp className="h-8 w-8 text-white" />
                    <span className="text-sm font-medium text-white font-nunito">WhatsApp</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/ibrahim-khazri"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 p-4 bg-blue-600 hover:bg-blue-700 transition-all duration-300 hover:scale-105"
                  >
                    <Linkedin className="h-8 w-8 text-white" />
                    <span className="text-sm font-medium text-white font-nunito">LinkedIn</span>
                  </a>
                  <a
                    href="https://www.facebook.com/ibrahim.khazri.12"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 p-4 bg-blue-500 hover:bg-blue-600 transition-all duration-300 hover:scale-105"
                  >
                    <Facebook className="h-8 w-8 text-white" />
                    <span className="text-sm font-medium text-white font-nunito">Facebook</span>
                  </a>
                  <a
                    href="https://www.instagram.com/officialahim11.ke"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 p-4 bg-pink-500 hover:bg-pink-600 transition-all duration-300 hover:scale-105"
                  >
                    <Instagram className="h-8 w-8 text-white" />
                    <span className="text-sm font-medium text-white font-nunito">Instagram</span>
                  </a>
                  <a
                    href="https://x.com/ibrahim11_tech?t=bn-pq5i8wpm68RkwaI7cOg&s=09"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 p-4 bg-black hover:bg-gray-900 transition-all duration-300 hover:scale-105"
                  >
                    <SiX className="h-8 w-8 text-white" />
                    <span className="text-sm font-medium text-white font-nunito">X (Twitter)</span>
                  </a>
                  <a
                    href="mailto:ibrahktech@gmail.com"
                    className="flex flex-col items-center gap-2 p-4 bg-tech-orange hover:bg-tech-orange/90 transition-all duration-300 hover:scale-105"
                  >
                    <Mail className="h-8 w-8 text-white" />
                    <span className="text-sm font-medium text-white font-nunito">Email</span>
                  </a>
                </div>
              )}

              <Button 
                onClick={handleServices}
                disabled={loadingState === 'services'}
                className="w-full bg-tech-orange text-tech-navy hover:bg-tech-orange/90 font-bold py-6 transition-all duration-300 hover:scale-105 text-lg font-poppins"
              >
                {loadingState === 'services' ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Loading...
                  </>
                ) : (
                  'My Services'
                )}
              </Button>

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
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 font-bold py-6 transition-all duration-300 hover:scale-105 text-lg font-poppins"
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;