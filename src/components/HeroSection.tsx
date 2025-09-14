import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Phone, Facebook, Instagram, Mail, Linkedin } from "lucide-react";
import { SiWhatsapp, SiX } from "react-icons/si";
import { useNavigate } from "react-router-dom";


const HeroSection = () => {
  const navigate = useNavigate();
  

  

  const scrollToServices = () => {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleViewProjects = () => {
    navigate('/my-projects');
  };

  const handleStreamingHub = () => {
    navigate('/streaming');
  };

  const handleLetsTalk = () => {
    navigate('/send-message');
  };

  return (
    <section id="home" className="min-h-[90vh] py-20 relative overflow-hidden bg-transparent">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-10 left-10 w-72 h-72 bg-gray-300/10 dark:bg-gray-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-gray-400/10 dark:bg-gray-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex justify-center items-center min-h-[calc(90vh-10rem)]">
          {/* Profile Picture Only */}
          <div className="relative animate-fade-in">
            <div className="mb-6 relative">
              <div 
                className="relative w-56 h-56 mx-auto"
                style={{ maxWidth: '224px', maxHeight: '224px' }}
              >
                <img
                  src="/lovable-uploads/bf2757be-78f9-4881-a17d-4da80eddc46f.png"
                  alt="K.IBRAHIM - Development Mastery"
                  className="w-full h-full rounded-lg object-contain border-2 border-foreground/15 hover:border-tech-violet/40 transition-all duration-300 transform hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default HeroSection;