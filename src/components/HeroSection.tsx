import * as React from 'react';
import { useNavigate } from "react-router-dom";
import { MapPin } from "lucide-react";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";
import { useCountingAnimation } from "@/hooks/useCountingAnimation";
import { toast } from "sonner";
import heroNew1 from "@/assets/ibk-hero-new-1.jpg";
import heroOriginal from "@/assets/ibk-hero-original.jpg";
import heroOffice from "@/assets/ibk-hero-office.jpg";
import profileAbout from "@/assets/ibk-profile-about.jpg";

const scrollingProjects = [
  { title: 'LECQAY VENTURES', image: '/lovable-uploads/lecqay-construction-new.jpg', link: 'https://lecqayventures.netlify.app/' },
  { title: 'YB PRINTING', image: '/lovable-uploads/yb-printing-latest.jpg', link: 'https://ybprintingsolutions.netlify.app/' },
  { title: 'Pokoloko Photography', image: '/lovable-uploads/pokoloko-photography-new.jpg', link: 'https://pokolokophotography.netlify.app/' },
  { title: 'Kirewe Senior School', image: '/lovable-uploads/9f243561-9cd1-4491-b0e8-a708161f04f4.png', link: 'https://kirewesecondaryschool.netlify.app/' },
  { title: 'IBsearchAI', image: '/lovable-uploads/ibsearchai-logo.png', link: 'https://ibsearchai.vercel.app' },
  { title: 'IBlooks Photo Editor', image: '/lovable-uploads/iblooks-photo-editor.jpg', link: 'https://iblooksphotoeditor.vercel.app/' },
  { title: 'Rahisi Digital', image: '/lovable-uploads/rahisi-digital.jpg', link: 'https://rahisidigital.vercel.app/' },
  { title: 'ViDownloader', image: '/lovable-uploads/vidownloader-project.jpg', link: 'https://vidownloader.ibkdigitaltech.com' },
  { title: 'Radio Tech', image: '/lovable-uploads/radiotech-project.jpg', link: 'https://www.radiotech.ibkdigitaltech.com/' },
  { title: 'iCube', image: '/lovable-uploads/icube-project.jpg', link: 'https://icube.ibkdigitaltech.com/' },
  { title: 'BazePlay', image: '/lovable-uploads/bazeplay-project.png', link: '#dev' },
  { title: 'Chamayetu', image: '/lovable-uploads/chamayetu-project.png', link: '#dev' },
  { title: 'iBlix Movie Streams', image: '/lovable-uploads/iblix-project.png', link: '#dev' },
  { title: 'MediCare ERP', image: '/lovable-uploads/medicare-project.png', link: '#dev' },
  { title: 'Noor Qur\'an Audio', image: '/lovable-uploads/noorquran-project.jpg', link: '#dev' },
];

const HeroSection = () => {
  const navigate = useNavigate();
  const [activeSlide, setActiveSlide] = React.useState(0);
  const [isTransitioning, setIsTransitioning] = React.useState(false);
  const heroImages = [heroNew1, heroOriginal, heroOffice];

  React.useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setActiveSlide((prev) => (prev + 1) % heroImages.length);
        setIsTransitioning(false);
      }, 1500);
    }, 7000);
    return () => clearInterval(interval);
  }, []);
  const roles = ['Web Development', 'Mobile Apps', 'Brand Identity', 'Digital Services'];
  const typedRole = useTypingAnimation(roles, 80, 40, 2000);

  const yearsCount = useCountingAnimation(5, 2000);
  const projectsCount = useCountingAnimation(50, 2000);
  const satisfactionCount = useCountingAnimation(100, 2000);

  const handleProjectClick = (e: React.MouseEvent, project: typeof scrollingProjects[0]) => {
    if (project.link === '#dev') {
      e.preventDefault();
      toast.info(`🚧 ${project.title} is currently under development. Stay tuned!`, {
        duration: 3000,
      });
    }
  };

  return (
    <section id="home" className="relative overflow-hidden bg-tech-navy">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,193,7,0.04)_0%,transparent_40%,rgba(33,150,243,0.04)_100%)]" />
      
      {/* ===== COMPANY WELCOME SECTION ===== */}
      <div className="container mx-auto px-6 md:px-8 lg:px-16 relative z-10 min-h-screen flex items-center pt-20 md:pt-24">
        <div className="w-full grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          
          {/* Left Column - Company Text */}
          <div className="order-2 lg:order-1">
            
            <div className="mb-3 hero-zoom-in" style={{ animationDelay: '0.25s' }}>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-extrabold text-white leading-[1.1] tracking-tight font-poppins">
                Your Vision,
                <span className="block text-tech-yellow mt-1 font-extrabold">Our Expertise.</span>
              </h1>
            </div>

            {/* Typed Services */}
            <div className="mb-5 hero-zoom-in" style={{ animationDelay: '0.4s' }}>
              <div className="flex items-center gap-2">
                <span className="text-white/40 text-sm uppercase tracking-wider font-bold">Specializing in</span>
                <span className="text-tech-blue text-lg md:text-xl font-bold">
                  {typedRole}
                  <span className="text-tech-yellow ml-0.5 animate-pulse">|</span>
                </span>
              </div>
            </div>

            {/* Company Description */}
            <p className="text-white/70 text-base md:text-lg leading-relaxed max-w-xl mb-5 hero-zoom-in font-nunito font-medium" style={{ animationDelay: '0.55s' }}>
              At <strong className="text-white font-bold">iBK Digital Tech</strong>, we help businesses 
              and individuals build powerful digital solutions — from custom websites and mobile 
              apps to professional branding and online services. Let's bring your ideas to life.
            </p>

            {/* Location */}
            <div className="flex items-center gap-2 text-white/60 mb-5 hero-zoom-in" style={{ animationDelay: '0.7s' }}>
              <MapPin className="w-4 h-4 text-tech-yellow" fill="currentColor" />
              <span className="text-sm font-semibold">Coast, Kenya • Serving Clients Worldwide</span>
            </div>

          </div>

          {/* Right Column - Hero Image */}
          <div className="order-1 lg:order-2 -mx-6 md:-mx-8 lg:mx-0 hero-zoom-in" style={{ animationDelay: '0.3s' }}>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white text-left px-2 sm:px-4 md:px-8 lg:px-0 mb-4 font-poppins leading-tight">
              Welcome to <span className="text-tech-yellow font-extrabold">iBK Digital Tech!</span>
              <span className="block text-base sm:text-lg md:text-xl font-semibold text-white/80 mt-2 font-nunito">
                You're about to transform your business and achieve <span className="text-tech-blue font-extrabold">10x growth</span> with our expert digital solutions.
              </span>
            </h2>
            <div className="relative w-full aspect-[4/5] sm:aspect-square lg:aspect-[3/4] overflow-hidden">
              {/* Top overlay */}
              <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-tech-navy/70 to-transparent z-10" />
              {heroImages.map((img, i) => (
                <div
                  key={i}
                  className={`absolute inset-0 w-full h-full transition-all duration-[1500ms] ease-in-out ${
                    i === activeSlide
                      ? 'opacity-100 translate-x-0'
                      : i === (activeSlide + heroImages.length - 1) % heroImages.length
                        ? 'opacity-0 -translate-x-full'
                        : 'opacity-0 translate-x-full'
                  }`}
                >
                  <img
                    src={img}
                    alt="iBK Digital Tech"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              ))}
              {/* Bottom overlay */}
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-tech-navy/80 to-transparent z-10" />
            </div>
          </div>

        </div>
      </div>

      {/* ===== SCROLLING PROJECTS ===== */}
      <div className="relative z-10 pt-4 pb-6 overflow-hidden">
        <p className="text-tech-yellow/70 text-[11px] uppercase tracking-[0.2em] text-center mb-2 font-nunito font-bold">Our Projects</p>
        <p className="text-white/50 text-xs md:text-sm text-center mb-5 font-nunito max-w-lg mx-auto leading-relaxed">Crafting digital experiences that empower brands — from sleek websites to full-scale platforms.</p>
        <div className="flex animate-scroll-left w-max gap-5">
          {[...scrollingProjects, ...scrollingProjects].map((project, i) => (
            <a
              key={i}
              href={project.link === '#dev' ? undefined : project.link}
              target={project.link === '#dev' ? undefined : "_blank"}
              rel={project.link === '#dev' ? undefined : "noopener noreferrer"}
              onClick={(e) => handleProjectClick(e, project)}
              className="flex-shrink-0 group relative cursor-pointer"
            >
              <div className="w-[130px] h-[130px] md:w-[160px] md:h-[160px] overflow-hidden rounded-xl border border-white/10 bg-white/5 shadow-lg shadow-black/20 group-hover:border-tech-yellow/30 transition-all duration-500">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-xl" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent pt-6 pb-2 px-1 rounded-b-xl">
                  <span className="text-white text-[9px] md:text-[11px] font-bold text-center block truncate font-nunito drop-shadow-md">
                    {project.title}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
      <div className="relative z-10 py-6">
        <div className="container mx-auto px-6 md:px-8 lg:px-16">
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-tech-yellow/40 to-transparent" />
            <div className="flex gap-1.5">
              <span className="w-2 h-2 rounded-full bg-tech-yellow/60" />
              <span className="w-2 h-2 rounded-full bg-tech-blue/60" />
              <span className="w-2 h-2 rounded-full bg-tech-yellow/60" />
            </div>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-tech-yellow/40 to-transparent" />
          </div>
        </div>
      </div>

      {/* ===== ABOUT ME / FOUNDER SECTION ===== */}
      <div className="container mx-auto px-6 md:px-8 lg:px-16 relative z-10 pb-16 md:pb-20">
        <div className="w-full grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          
          {/* Left - Profile Image */}
          <div className="relative hero-zoom-in" style={{ animationDelay: '0.2s' }}>
            <div className="relative max-w-md mx-auto lg:mx-0">
              {/* Glow behind image */}
              <div className="absolute -inset-2 bg-gradient-to-br from-tech-yellow/20 via-tech-blue/10 to-transparent rounded-2xl blur-xl" />
              
              <div className="relative rounded-2xl overflow-hidden border border-white/10">
                <img
                  src={profileAbout}
                  alt="K. Ibrahim - Founder of iBK Digital Tech"
                  className="w-full h-auto object-cover"
                />
                {/* Subtle overlay */}
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-tech-navy/70 to-transparent" />
              </div>
              
            </div>
          </div>

          {/* Right - About Text */}
          <div className="space-y-5 text-left hero-zoom-in" style={{ animationDelay: '0.4s' }}>
            <div>
              <span className="text-tech-yellow text-sm uppercase tracking-widest font-bold mb-2 block font-nunito">Meet the Founder</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white font-poppins leading-tight">
                I'm <span className="text-tech-yellow font-extrabold">K. Ibrahim</span>
              </h2>
            </div>

            <p className="text-white/70 text-base md:text-lg leading-relaxed font-nunito font-medium">
              I'm a versatile <strong className="text-white">Full-stack Software Engineer</strong> specializing in high-performance 
              web and mobile ecosystems. I bridge the gap between robust back-end architecture 
              and intuitive <strong className="text-white">Human-Computer Interaction (HCI)</strong> to build scalable, reliable digital 
              solutions that drive business transformation.
            </p>

            {/* Developer Journey Quote */}
            <div className="border-l-2 border-tech-yellow/50 pl-4 py-2">
              <p className="text-white/50 text-sm italic leading-relaxed font-nunito">
                "My journey into software development started with curiosity about how modern web applications work behind the scenes. Over time, that curiosity turned into a passion for building real-world applications."
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
