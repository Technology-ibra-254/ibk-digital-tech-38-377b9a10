import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Briefcase, MapPin } from "lucide-react";
import { FaWhatsapp, FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { useState, useEffect } from "react";

const HeroSection = () => {
  const navigate = useNavigate();

  const heroCarouselImages = [
    "/lovable-uploads/services-section-bg.jpg",
    "/lovable-uploads/what-i-offer-2.jpg",
    "/lovable-uploads/hero-carousel-3.jpg"
  ];

  const [heroSlide, setHeroSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % heroCarouselImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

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
        <div className="min-h-screen flex flex-col justify-center py-20 md:py-24">
          
          <div className="w-full max-w-7xl mx-auto flex-1 flex flex-col justify-center">
            
            {/* Greeting & Description - Above portrait, left aligned */}
            <div className="text-left mb-8 space-y-4">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight font-poppins leading-tight animate-fade-in" style={{ animationDelay: '0.2s' }}>
                Hi, I'm{" "}
                <span className="text-tech-yellow">K. IBRAHIM</span>
              </h1>
              <p className="text-base md:text-lg text-white/70 leading-relaxed font-nunito animate-fade-in max-w-2xl" style={{ animationDelay: '0.25s' }}>
                Freelance Software Developer, Graphics Designer & Online Services Provider. 
                I help businesses establish a strong digital presence with modern web solutions and creative designs.
              </p>
            </div>
            
            <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16 w-full">
              
              {/* Content - Left side */}
              <div className="order-2 lg:order-1 space-y-6 md:space-y-8 max-w-xl text-center lg:text-left">
                
                {/* Sub Heading */}
                <div className="space-y-4">
                  <p className="text-lg sm:text-xl md:text-2xl text-white/80 font-light font-nunito animate-fade-in" style={{ animationDelay: '0.3s' }}>
                    Founder of <span className="text-tech-orange font-semibold">iBk Digital Tech</span>
                  </p>
                  {/* Location Badge */}
                  <div className="inline-flex items-center gap-2 animate-fade-in" style={{ animationDelay: '0.35s' }}>
                    <MapPin className="w-4 h-4 text-tech-yellow" />
                    <span className="text-sm text-white/90 font-nunito">Based in Kenya, Working Worldwide</span>
                  </div>
                </div>

                {/* Services Tags */}
                <div className="flex flex-wrap justify-center lg:justify-start gap-2 animate-fade-in" style={{ animationDelay: '0.5s' }}>
                  <button 
                    onClick={() => navigate('/service/personal-brand-website')}
                    className="px-3 py-1.5 text-xs md:text-sm font-medium bg-tech-blue border border-tech-blue/50 text-white hover:bg-tech-blue/80 transition-all duration-300 hover:scale-105 cursor-pointer"
                  >
                    Web Development
                  </button>
                  <button 
                    onClick={() => navigate('/service/mobile-app-development')}
                    className="px-3 py-1.5 text-xs md:text-sm font-medium bg-tech-red border border-tech-red/50 text-white hover:bg-tech-red/80 transition-all duration-300 hover:scale-105 cursor-pointer"
                  >
                    Mobile Apps
                  </button>
                  <button 
                    onClick={() => navigate('/service/business-logo-branding')}
                    className="px-3 py-1.5 text-xs md:text-sm font-medium bg-tech-yellow border border-tech-yellow/50 text-tech-navy hover:bg-tech-yellow/80 transition-all duration-300 hover:scale-105 cursor-pointer"
                  >
                    Graphics Design
                  </button>
                  <button 
                    onClick={() => navigate('/service/online-it-services')}
                    className="px-3 py-1.5 text-xs md:text-sm font-medium bg-tech-navy border border-tech-navy/50 text-white hover:bg-tech-navy/80 transition-all duration-300 hover:scale-105 cursor-pointer"
                  >
                    Online Services
                  </button>
                </div>

                {/* Primary CTA Button */}
                <div className="flex flex-col items-center lg:items-start gap-4 pt-4 animate-fade-in" style={{ animationDelay: '0.6s' }}>
                  <Button 
                    onClick={handleHireMe}
                    className="bg-black text-white hover:bg-black/80 font-bold py-6 px-10 transition-all duration-300 hover:scale-105 text-base md:text-lg font-poppins shadow-xl"
                  >
                    Let's Work Together
                  </Button>
                  
                  {/* Secondary Links */}
                  <div className="flex items-center gap-6 text-sm font-nunito">
                    <button 
                      onClick={handleViewProjects}
                      className="text-white/70 hover:text-tech-yellow transition-colors underline underline-offset-4"
                    >
                      View Projects
                    </button>
                    <span className="text-white/30">|</span>
                    <button 
                      onClick={handleHireMe}
                      className="text-white/70 hover:text-tech-yellow transition-colors underline underline-offset-4"
                    >
                      Book a Service
                    </button>
                  </div>
                </div>
              </div>

              {/* Portrait - Right side */}
              <div className="order-1 lg:order-2 animate-fade-in" style={{ animationDelay: '0.1s' }}>
                <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-tech-yellow/30 shadow-2xl">
                  <img 
                    src="/lovable-uploads/ibrahim-portrait-hero.png" 
                    alt="K. Ibrahim - Founder of iBk Digital Tech"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Social Media Links - Bottom */}
          <div className="flex items-center justify-center gap-3 mt-8 animate-fade-in" style={{ animationDelay: '0.7s' }}>
            <span className="text-sm text-white/50 font-nunito">Follow me:</span>
            <div className="flex items-center gap-2">
              <a 
                href="https://wa.me/254757033657" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center text-green-500 hover:text-green-400 transition-all duration-300 hover:scale-125"
                aria-label="WhatsApp"
              >
                <FaWhatsapp className="w-6 h-6" />
              </a>
              <a 
                href="https://www.facebook.com/share/1GGrTYQqWE/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center text-blue-500 hover:text-blue-400 transition-all duration-300 hover:scale-125"
                aria-label="Facebook"
              >
                <FaFacebookF className="w-5 h-5" />
              </a>
              <a 
                href="https://www.instagram.com/officialahim11.ke?igsh=MXdhNjZ2aWNtdW5jYQ==" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center text-pink-500 hover:text-pink-400 transition-all duration-300 hover:scale-125"
                aria-label="Instagram"
              >
                <FaInstagram className="w-6 h-6" />
              </a>
              <a 
                href="https://x.com/ibrahim11_tech" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center text-white hover:text-white/80 transition-all duration-300 hover:scale-125"
                aria-label="X (Twitter)"
              >
                <FaXTwitter className="w-5 h-5" />
              </a>
              <a 
                href="https://www.linkedin.com/in/ibrah-k-tech-aa6866258?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center text-blue-600 hover:text-blue-500 transition-all duration-300 hover:scale-125"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn className="w-5 h-5" />
              </a>
              <a 
                href="https://www.tiktok.com/@ibkdigitaltech?_r=1&_t=ZM-92jjN0JfzrQ" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center text-white hover:text-white/80 transition-all duration-300 hover:scale-125"
                aria-label="TikTok"
              >
                <FaTiktok className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent dark:from-background"></div>
      
      {/* Sliding Hero Carousel Below Main Section */}
      <div className="w-full relative overflow-hidden h-[250px] md:h-[350px] mt-0">
        <div 
          className="flex transition-transform duration-1000 ease-in-out h-full"
          style={{ transform: `translateX(-${heroSlide * 100}%)` }}
        >
          {heroCarouselImages.map((img, imgIndex) => (
            <img 
              key={imgIndex}
              src={img} 
              alt={`Hero carousel ${imgIndex + 1}`}
              className="w-full h-full object-cover flex-shrink-0"
              style={{ minWidth: '100%' }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
