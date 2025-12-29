import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Briefcase, FolderOpen, Lightbulb, MapPin } from "lucide-react";
import { FaWhatsapp, FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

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
    <section id="home" className="min-h-screen relative overflow-hidden">
      {/* Background Image with Gradient Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/lovable-uploads/ibi-digital-tech-hero.jpg)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black/95 via-black/80 to-black/90"></div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-tech-yellow/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-tech-blue/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="min-h-screen flex items-center py-20 md:py-24">
          
          <div className="w-full max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              
              {/* Left Column - Content */}
              <div className="order-2 lg:order-1 space-y-6 md:space-y-8">
                
                {/* Location Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 animate-fade-in">
                  <MapPin className="w-4 h-4 text-tech-yellow" />
                  <span className="text-sm text-white/90 font-nunito">Based in Kenya, Working Worldwide</span>
                </div>
                
                {/* Main Heading */}
                <div className="space-y-4">
                  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight font-poppins leading-tight animate-fade-in" style={{ animationDelay: '0.1s' }}>
                    Hi, I'm{" "}
                    <span className="text-tech-yellow">K. IBRAHIM</span>
                  </h1>
                  <p className="text-lg sm:text-xl md:text-2xl text-white/80 font-light font-nunito animate-fade-in" style={{ animationDelay: '0.2s' }}>
                    Founder of <span className="text-tech-orange font-semibold">iBk Digital Tech</span>
                  </p>
                </div>

                {/* Description */}
                <p className="text-base md:text-lg text-white/70 leading-relaxed font-nunito max-w-xl animate-fade-in" style={{ animationDelay: '0.3s' }}>
                  Freelance Software Developer, Graphics Designer & Online Services Provider. 
                  I help businesses establish a strong digital presence with modern web solutions and creative designs.
                </p>

                {/* Services Tags */}
                <div className="flex flex-wrap gap-2 animate-fade-in" style={{ animationDelay: '0.4s' }}>
                  {['Web Development', 'Mobile Apps', 'Graphics Design', 'Online Services'].map((service, index) => (
                    <span 
                      key={service}
                      className="px-3 py-1.5 text-xs md:text-sm font-medium bg-white/5 border border-white/10 text-white/80 rounded-full backdrop-blur-sm"
                    >
                      {service}
                    </span>
                  ))}
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2 animate-fade-in" style={{ animationDelay: '0.5s' }}>
                  <Button
                    onClick={handleViewProjects}
                    className="bg-tech-yellow text-tech-navy hover:bg-tech-yellow/90 font-bold py-6 px-8 transition-all duration-300 hover:scale-105 text-base font-poppins rounded-lg shadow-lg flex items-center justify-center gap-2"
                  >
                    <FolderOpen className="w-5 h-5" />
                    View My Projects
                  </Button>

                  <Button 
                    onClick={handleHireMe}
                    className="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white/20 font-bold py-6 px-8 transition-all duration-300 hover:scale-105 text-base font-poppins rounded-lg flex items-center justify-center gap-2"
                  >
                    <Briefcase className="w-5 h-5" />
                    Book a Service
                  </Button>
                </div>

                {/* Tech Tips Link */}
                <button 
                  onClick={handleTechTips}
                  className="inline-flex items-center gap-2 text-tech-yellow hover:text-tech-yellow/80 transition-colors font-medium font-poppins group animate-fade-in"
                  style={{ animationDelay: '0.6s' }}
                >
                  <Lightbulb className="w-5 h-5" />
                  <span>Explore Tech Tips</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </button>

                {/* Social Media Links */}
                <div className="flex items-center gap-3 pt-2 animate-fade-in" style={{ animationDelay: '0.7s' }}>
                  <span className="text-sm text-white/50 font-nunito">Follow me:</span>
                  <div className="flex items-center gap-2">
                    <a 
                      href="https://wa.me/254700000000" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 border border-white/20 text-white hover:bg-green-500 hover:border-green-500 hover:text-white transition-all duration-300 hover:scale-110"
                      aria-label="WhatsApp"
                    >
                      <FaWhatsapp className="w-5 h-5" />
                    </a>
                    <a 
                      href="https://facebook.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 border border-white/20 text-white hover:bg-blue-600 hover:border-blue-600 hover:text-white transition-all duration-300 hover:scale-110"
                      aria-label="Facebook"
                    >
                      <FaFacebookF className="w-4 h-4" />
                    </a>
                    <a 
                      href="https://instagram.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 border border-white/20 text-white hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-500 hover:border-pink-500 hover:text-white transition-all duration-300 hover:scale-110"
                      aria-label="Instagram"
                    >
                      <FaInstagram className="w-5 h-5" />
                    </a>
                    <a 
                      href="https://twitter.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 border border-white/20 text-white hover:bg-black hover:border-white/40 hover:text-white transition-all duration-300 hover:scale-110"
                      aria-label="X (Twitter)"
                    >
                      <FaXTwitter className="w-4 h-4" />
                    </a>
                    <a 
                      href="https://linkedin.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 border border-white/20 text-white hover:bg-blue-700 hover:border-blue-700 hover:text-white transition-all duration-300 hover:scale-110"
                      aria-label="LinkedIn"
                    >
                      <FaLinkedinIn className="w-4 h-4" />
                    </a>
                    <a 
                      href="https://tiktok.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 border border-white/20 text-white hover:bg-black hover:border-white/40 hover:text-white transition-all duration-300 hover:scale-110"
                      aria-label="TikTok"
                    >
                      <FaTiktok className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column - Portrait */}
              <div className="order-1 lg:order-2 flex justify-center lg:justify-end animate-fade-in" style={{ animationDelay: '0.3s' }}>
                <div className="relative">
                  {/* Decorative ring */}
                  <div className="absolute -inset-4 bg-gradient-to-br from-tech-yellow/20 via-tech-orange/10 to-transparent rounded-full blur-xl"></div>
                  
                  {/* Portrait container */}
                  <div className="relative">
                    {/* Background shape */}
                    <div className="absolute inset-0 bg-gradient-to-b from-tech-yellow/20 to-transparent rounded-t-full"></div>
                    
                    {/* Portrait Image */}
                    <div className="relative h-64 sm:h-72 md:h-80 lg:h-96 overflow-hidden">
                      <img 
                        src="/lovable-uploads/ibrahim-portrait-hero.png" 
                        alt="K. Ibrahim - Founder of iBk Digital Tech"
                        className="w-auto h-full object-contain drop-shadow-2xl mx-auto"
                      />
                      {/* Bottom fade */}
                      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/90 to-transparent"></div>
                    </div>
                  </div>

                </div>
              </div>
              
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  );
};

export default HeroSection;
