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
          {/* Centered Profile Card */}
          <div className="relative animate-fade-in max-w-3xl w-full mx-auto">

            <div className="relative">
              {/* Main profile card */}
              <div className="relative bg-transparent rounded-2xl p-8 shadow-2xl border-2 border-border/40 hover:border-border/60 transition-all duration-300 text-center shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:shadow-[0_30px_70px_rgba(0,0,0,0.4)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.6)] dark:hover:shadow-[0_30px_70px_rgba(0,0,0,0.8)] transform hover:scale-[1.02]">
                 {/* Profile Image with Book Flip Animation */}
                <div className="mb-6 relative">
                  <div 
                    className="relative w-80 h-80 mx-auto"
                    style={{ maxWidth: '320px', maxHeight: '320px' }}
                  >
                    <img
                      src="/lovable-uploads/bf2757be-78f9-4881-a17d-4da80eddc46f.png"
                      alt="K.IBRAHIM - Development Mastery"
                      className="w-full h-full rounded-lg object-cover object-top border-2 border-foreground/15 hover:border-tech-violet/40 transition-all duration-300 shadow-[0_15px_35px_rgba(0,0,0,0.2)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.3)] dark:shadow-[0_15px_35px_rgba(0,0,0,0.4)] dark:hover:shadow-[0_20px_45px_rgba(0,0,0,0.5)] transform hover:scale-[1.02]"
                      loading="lazy"
                    />
                  </div>
                </div>
                
                 {/* Name and Title */}
                <div className="space-y-2 mb-4">
                  <h1 className="text-2xl font-bold text-foreground">K.IBRAHIM</h1>
                  <p className="font-playfair text-base md:text-lg text-foreground font-semibold">Website developer | Graphics designer | Online service provider</p>
                  <p className="text-foreground/90 text-base font-medium">Coast, Kenya</p>
                  
                   <div className="pt-3">
                     <Button 
                       onClick={handleViewProjects}
                       className="w-full bg-black text-white dark:bg-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-200 rounded-full py-3 transition-colors cursor-pointer hover-scale"
                     >
                       View My Projects →
                     </Button>
                   </div>
                </div>
                
                {/* Founder Information */}
                <div className="mb-6 p-6 bg-gradient-to-r from-muted/20 via-muted/10 to-muted/20 rounded-2xl border-2 border-border shadow-elevated backdrop-blur-sm">
                  <p className="text-foreground text-base font-semibold italic leading-relaxed text-shadow-lg">
                    "Driven by my passion for digital transformation, I bring technical expertise with a creative edge—crafting innovative solutions that help startups, brands, and businesses thrive in the digital world."
                  </p>
                </div>
                
                {/* Social Media Icons */}
                <div className="flex justify-center space-x-4 mb-6">
                  <a
                    href="https://wa.me/254757033657"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-green-500 hover:bg-green-600 transition-colors"
                  >
                    <SiWhatsapp className="h-5 w-5 text-white" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/ibrahim-khazri"
                    target="_blank"
                    rel="noopener noreferrer"
                     className="p-2 rounded-lg bg-foreground/5 hover:bg-foreground/10 transition-colors"
                  >
                    <Linkedin className="h-5 w-5 text-foreground" />
                  </a>
                  <a
                    href="https://www.facebook.com/ibrahim.khazri.12"
                    target="_blank"
                    rel="noopener noreferrer"
                     className="p-2 rounded-lg bg-foreground/5 hover:bg-foreground/10 transition-colors"
                  >
                    <Facebook className="h-5 w-5 text-foreground" />
                  </a>
                  <a
                    href="https://www.instagram.com/officialahim11.ke"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-pink-500/10 hover:bg-pink-500/20 transition-colors"
                  >
                    <Instagram className="h-5 w-5 text-pink-500" />
                  </a>
                  <a
                    href="https://x.com/ibrahim11_tech?t=bn-pq5i8wpm68RkwaI7cOg&s=09"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-black hover:bg-gray-900 transition-colors"
                  >
                    <SiX className="h-5 w-5 text-white" />
                  </a>
                  <a
                    href="mailto:ibrahktech@gmail.com"
                    className="p-2 rounded-lg bg-tech-violet/10 hover:bg-tech-violet/20 transition-colors"
                  >
                    <Mail className="h-5 w-5 text-tech-accent" />
                  </a>
                </div>
                
                 {/* CTA Buttons */}
                <div className="space-y-3">
                  <Button 
                    onClick={scrollToServices}
                    className="w-full bg-foreground text-background hover:bg-foreground/90 font-medium rounded-full py-3 transition-colors cursor-pointer hover-scale"
                  >
                    Explore Services →
                  </Button>

                  <Button 
                    onClick={handleStreamingHub}
                    variant="outline"
                    className="w-full border-foreground/20 text-foreground hover:bg-foreground/10 rounded-full py-3 transition-colors cursor-pointer hover-scale"
                  >
                    Online Streaming Hub →
                  </Button>
                  
                  <Button 
                    onClick={handleLetsTalk}
                    className="w-full bg-foreground hover:bg-foreground/90 text-background font-medium rounded-full py-3 transition-colors cursor-pointer hover-scale"
                  >
                    Let's Talk
                  </Button>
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