import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Phone, Facebook, Instagram, Mail, Linkedin, Loader2 } from "lucide-react";
import { SiWhatsapp, SiX } from "react-icons/si";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from '@/contexts/AuthContext';
import AuthModal from '@/components/AuthModal';


const HeroSection = () => {
  const navigate = useNavigate();
  const { user, userSkippedSignup } = useAuth();
  const [loadingState, setLoadingState] = useState<string | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  

  

  const scrollToServices = () => {
    navigate('/services');
  };

  const handleViewProjects = () => {
    if (!user && userSkippedSignup) {
      setShowAuthModal(true);
      return;
    }
    setLoadingState('projects');
    setTimeout(() => {
      navigate('/my-projects');
      setLoadingState(null);
    }, 300);
  };

  const handleStreamingHub = () => {
    if (!user && userSkippedSignup) {
      setShowAuthModal(true);
      return;
    }
    setLoadingState('streaming');
    setTimeout(() => {
      navigate('/streaming');
      setLoadingState(null);
    }, 300);
  };

  const handleLetsTalk = () => {
    if (!user && userSkippedSignup) {
      setShowAuthModal(true);
      return;
    }
    setLoadingState('talk');
    setTimeout(() => {
      navigate('/send-message');
      setLoadingState(null);
    }, 300);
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
              <div className="relative bg-transparent rounded-2xl p-8 shadow-lg border-2 border-border/40 hover:border-border/60 transition-all duration-300 text-center shadow-[0_8px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_20px_rgba(0,0,0,0.15)] dark:hover:shadow-[0_12px_30px_rgba(0,0,0,0.18)] transform hover:scale-[1.02] font-bold backdrop-blur-md bg-gradient-to-br from-background/80 to-background/60">
                 {/* Profile Image with Book Flip Animation */}
                 <div className="mb-8 relative p-4">
                  <div 
                    className="relative w-64 h-64 mx-auto rounded-lg"
                    style={{ maxWidth: '256px', maxHeight: '256px' }}
                  >
                    <img
                      src="/lovable-uploads/bf2757be-78f9-4881-a17d-4da80eddc46f.png"
                      alt="K.IBRAHIM - Development Mastery"
                      className="w-full h-full rounded-lg object-cover object-top border-2 border-foreground/20 hover:border-tech-violet/40 transition-all duration-300 transform hover:scale-[1.02] shadow-md shadow-black/10 dark:shadow-black/20"
                      loading="lazy"
                    />
                  </div>
                </div>
                
                 {/* Name and Title */}
                <div className="space-y-2 mb-4">
                  <h1 className="text-3xl font-black text-foreground tracking-wide">K.IBRAHIM</h1>
                  <p className="font-playfair text-base md:text-lg text-foreground font-bold">Website developer | Graphics designer | Online service provider</p>
                  <p className="text-foreground/90 text-base font-bold">Coast, Kenya</p>
                  
                   <div className="pt-3">
                     <Button 
                       onClick={handleViewProjects}
                       disabled={loadingState === 'projects'}
                       className="w-full bg-black text-white dark:bg-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-200 rounded-full py-3 transition-colors cursor-pointer hover-scale font-bold"
                     >
                       {loadingState === 'projects' ? (
                         <>
                           <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                           Loading...
                         </>
                       ) : (
                         'View My Projects →'
                       )}
                     </Button>
                   </div>
                </div>
                
                 {/* Founder Information */}
                <div className="mb-6 p-6 bg-gradient-to-r from-muted/20 via-muted/10 to-muted/20 rounded-2xl border-2 border-border shadow-elevated backdrop-blur-sm">
                  <p className="text-foreground text-base font-bold italic leading-relaxed text-shadow-lg">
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
                    <Mail className="h-5 w-5 text-tech-accent dark:text-white" />
                  </a>
                </div>
                
                 {/* CTA Buttons */}
                <div className="space-y-3">
                   <Button 
                     onClick={() => {
                       if (!user && userSkippedSignup) {
                         setShowAuthModal(true);
                         return;
                       }
                       scrollToServices();
                     }}
                     className="w-full bg-foreground text-background hover:bg-foreground/90 font-bold rounded-full py-3 transition-colors cursor-pointer hover-scale"
                   >
                     Explore Services →
                   </Button>

                  <Button 
                    onClick={handleStreamingHub}
                    disabled={loadingState === 'streaming'}
                    variant="outline"
                    className="w-full border-foreground/20 text-foreground hover:bg-foreground/10 rounded-full py-3 transition-colors cursor-pointer hover-scale font-bold"
                  >
                    {loadingState === 'streaming' ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Loading...
                      </>
                    ) : (
                      'Online Streaming Hub →'
                    )}
                  </Button>
                  
                  <Button 
                    onClick={handleLetsTalk}
                    disabled={loadingState === 'talk'}
                    className="w-full bg-foreground hover:bg-foreground/90 text-background font-bold rounded-full py-3 transition-colors cursor-pointer hover-scale"
                  >
                    {loadingState === 'talk' ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Loading...
                      </>
                    ) : (
                      "Let's Talk"
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>

      <AuthModal 
        isVisible={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
      />
    </section>
  );
};

export default HeroSection;