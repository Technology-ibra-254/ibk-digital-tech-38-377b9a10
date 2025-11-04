import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Phone, Facebook, Instagram, Mail, Linkedin, Loader2 } from "lucide-react";
import { SiWhatsapp, SiX } from "react-icons/si";
import { useNavigate } from "react-router-dom";
import { useState } from "react";


const HeroSection = () => {
  const navigate = useNavigate();
  const [loadingState, setLoadingState] = useState<string | null>(null);
  

  

  const scrollToServices = () => {
    navigate('/services');
  };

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

  const handleLetsTalk = () => {
    setLoadingState('talk');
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
        style={{ backgroundImage: 'url(/lovable-uploads/hero-bg-portrait.jpg)' }}
      >
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex justify-center items-center min-h-screen pt-20">
          {/* Hero Content */}
          <div className="relative animate-fade-in max-w-3xl w-full mx-auto text-center">
                 {/* Heading */}
                <div className="space-y-4 mb-8">
                  <h1 className="text-3xl md:text-4xl font-black text-white tracking-wide">Hi, I'm K. Ibrahim</h1>
                  <h2 className="text-xl md:text-2xl font-bold text-tech-orange">A Freelance Software Developer, Online Services Provider, and Graphics/Logo Designer.</h2>
                  
                  {/* Description */}
                  <p className="text-white text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
                    Driven by my passion for digital transformation, I bring technical expertise with a creative edge—crafting innovative solutions that help startups, brands, and businesses thrive in the digital world.
                  </p>
                </div>
                
                 {/* CTA Buttons */}
                 <div className="space-y-3 max-w-md mx-auto">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button 
                        className="w-full bg-tech-red text-white hover:bg-tech-red/90 font-bold py-6 transition-colors cursor-pointer hover-scale text-lg"
                      >
                        Contact Me
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md">
                      <div className="space-y-4">
                        <h3 className="text-xl font-bold text-center">Let's Connect</h3>
                        <div className="grid grid-cols-2 gap-4">
                          <a
                            href="https://wa.me/254757033657"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex flex-col items-center gap-2 p-4 bg-green-500 hover:bg-green-600 transition-colors"
                          >
                            <SiWhatsapp className="h-8 w-8 text-white" />
                            <span className="text-sm font-medium text-white">WhatsApp</span>
                          </a>
                          <a
                            href="https://www.linkedin.com/in/ibrahim-khazri"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex flex-col items-center gap-2 p-4 bg-blue-600 hover:bg-blue-700 transition-colors"
                          >
                            <Linkedin className="h-8 w-8 text-white" />
                            <span className="text-sm font-medium text-white">LinkedIn</span>
                          </a>
                          <a
                            href="https://www.facebook.com/ibrahim.khazri.12"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex flex-col items-center gap-2 p-4 bg-blue-500 hover:bg-blue-600 transition-colors"
                          >
                            <Facebook className="h-8 w-8 text-white" />
                            <span className="text-sm font-medium text-white">Facebook</span>
                          </a>
                          <a
                            href="https://www.instagram.com/officialahim11.ke"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex flex-col items-center gap-2 p-4 bg-pink-500 hover:bg-pink-600 transition-colors"
                          >
                            <Instagram className="h-8 w-8 text-white" />
                            <span className="text-sm font-medium text-white">Instagram</span>
                          </a>
                          <a
                            href="https://x.com/ibrahim11_tech?t=bn-pq5i8wpm68RkwaI7cOg&s=09"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex flex-col items-center gap-2 p-4 bg-black hover:bg-gray-900 transition-colors"
                          >
                            <SiX className="h-8 w-8 text-white" />
                            <span className="text-sm font-medium text-white">X (Twitter)</span>
                          </a>
                          <a
                            href="mailto:ibrahktech@gmail.com"
                            className="flex flex-col items-center gap-2 p-4 bg-tech-orange hover:bg-tech-orange/90 transition-colors"
                          >
                            <Mail className="h-8 w-8 text-white" />
                            <span className="text-sm font-medium text-white">Email</span>
                          </a>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>

                  <Button 
                    onClick={handleViewProjects}
                    disabled={loadingState === 'projects'}
                    className="w-full bg-tech-orange text-tech-navy hover:bg-tech-orange/90 font-bold py-6 transition-colors cursor-pointer hover-scale text-lg"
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
                </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;