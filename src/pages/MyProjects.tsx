import Navigation from "@/components/Navigation";
import { useState } from "react";
import SubpageFooter from "@/components/SubpageFooter";
import { Code, Globe, ExternalLink, ArrowLeft, Grid3x3, Camera, ShoppingCart, GraduationCap, Search, Palette, FileText, CreditCard, Megaphone, Gamepad2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useScrollReveal";

// Project data for web development
const webProjects = [
  {
    id: 'lecqay',
    title: 'LECQAY VENTURES',
    description: 'Professional construction & engineering company website',
    image: '/lovable-uploads/lecqay-construction-new.jpg',
    category: 'Construction',
    categoryColor: 'bg-tech-yellow text-tech-navy',
    icon: Globe,
    tags: ['React', 'Responsive', 'SEO'],
    link: 'https://lecqayventures.netlify.app/',
    size: 'tall'
  },
  {
    id: 'yb',
    title: 'YB PRINTING',
    description: 'Dynamic printing and branding platform',
    image: '/lovable-uploads/yb-printing-latest.jpg',
    category: 'E-Commerce',
    categoryColor: 'bg-tech-red text-white',
    icon: ShoppingCart,
    tags: ['TypeScript', 'E-commerce'],
    link: 'https://ybprintingsolutions.netlify.app/',
    size: 'normal'
  },
  {
    id: 'pokoloko',
    title: 'Pokoloko Photography',
    description: 'Professional photography portfolio',
    image: '/lovable-uploads/pokoloko-photography-new.jpg',
    category: 'Photography',
    categoryColor: 'bg-purple-600 text-white',
    icon: Camera,
    tags: ['React', 'Gallery'],
    link: 'https://pokolokophotography.netlify.app/',
    size: 'normal'
  },
  {
    id: 'kirewe',
    title: 'Kirewe Senior School',
    description: 'School management platform',
    image: '/lovable-uploads/9f243561-9cd1-4491-b0e8-a708161f04f4.png',
    category: 'Education',
    categoryColor: 'bg-green-600 text-white',
    icon: GraduationCap,
    tags: ['React', 'CMS'],
    link: 'https://kirewesecondaryschool.netlify.app/',
    size: 'tall'
  },
  {
    id: 'ibsearch',
    title: 'IBsearchAI',
    description: 'AI-powered search platform',
    image: '/lovable-uploads/ibsearchai-logo.png',
    category: 'AI Search',
    categoryColor: 'bg-blue-600 text-white',
    icon: Search,
    tags: ['AI', 'React'],
    link: 'https://ibsearchai.vercel.app',
    size: 'normal'
  },
  {
    id: 'iblooks',
    title: 'IBlooks Photo Editor',
    description: 'AI-powered photo editing application',
    image: '/lovable-uploads/iblooks-photo-editor.jpg',
    category: 'Photo Editor',
    categoryColor: 'bg-indigo-600 text-white',
    icon: Camera,
    tags: ['React', 'AI'],
    link: 'https://iblooksphotoeditor.vercel.app/',
    size: 'normal'
  },
  {
    id: 'coastconnect',
    title: 'Coast Connect',
    description: 'Business connectivity platform',
    image: '/lovable-uploads/coast-connect-project.jpg',
    category: 'Business',
    categoryColor: 'bg-tech-navy text-white',
    icon: Globe,
    tags: ['React', 'TypeScript'],
    link: null,
    size: 'normal'
  },
  {
    id: 'icube',
    title: 'iCUBE',
    description: 'Interactive 3D puzzle game',
    image: '/lovable-uploads/icube-game-project.jpg',
    category: 'Game',
    categoryColor: 'bg-cyan-600 text-white',
    icon: Gamepad2,
    tags: ['React', 'Game'],
    link: null,
    size: 'tall'
  },
];

// Graphics design projects
const graphicsProjects = [
  {
    id: 'sp-bei',
    title: 'SP Bei Kitonga',
    description: 'Retail store promotional poster',
    image: '/lovable-uploads/sp-bei-kitonga-poster.jpg',
    category: 'Retail',
    categoryColor: 'bg-blue-600 text-white',
    type: 'poster'
  },
  {
    id: 'migo',
    title: 'Migo Migo Store',
    description: 'Food store business poster',
    image: '/lovable-uploads/migo-migo-store-poster.jpg',
    category: 'Food Store',
    categoryColor: 'bg-yellow-600 text-white',
    type: 'poster'
  },
  {
    id: 'amos',
    title: 'Amos Viatu Mix',
    description: 'Shopping centre flyer',
    image: '/lovable-uploads/amos-viatu-mix-poster.jpg',
    category: 'Shopping',
    categoryColor: 'bg-blue-700 text-white',
    type: 'poster'
  },
  {
    id: 'nail-glam',
    title: 'Nail Glam - Chiza Beauty',
    description: 'Beauty salon promotional poster',
    image: '/lovable-uploads/nail-glam-poster.png',
    category: 'Beauty',
    categoryColor: 'bg-pink-600 text-white',
    type: 'poster'
  },
  {
    id: 'ibk-promo',
    title: 'IBK Digital Tech',
    description: 'Web development services promo',
    image: '/lovable-uploads/ibk-web-promo-poster.jpg',
    category: 'Tech',
    categoryColor: 'bg-tech-navy text-white',
    type: 'poster'
  },
  {
    id: 'mimmor',
    title: 'Mimmor Nail & Spa',
    description: 'Spa services poster',
    image: '/lovable-uploads/mimmor-nail-spa-poster.jpg',
    category: 'Beauty',
    categoryColor: 'bg-pink-600 text-white',
    type: 'poster'
  },
  {
    id: 'psalms-menu',
    title: 'Psalms Chicken Menu',
    description: 'Restaurant menu poster',
    image: '/lovable-uploads/psalms-chicken-menu-poster.jpg',
    category: 'Restaurant',
    categoryColor: 'bg-yellow-600 text-white',
    type: 'poster'
  },
  {
    id: 'psalms-promo',
    title: 'Psalms Chicken Promo',
    description: 'Restaurant promotional poster',
    image: '/lovable-uploads/psalms-chicken-promo-poster.jpg',
    category: 'Restaurant',
    categoryColor: 'bg-orange-600 text-white',
    type: 'poster'
  },
  {
    id: 'cv-malau',
    title: 'Professional CV Template',
    description: 'Clean curriculum vitae design',
    image: '/lovable-uploads/cv-template-malau.png',
    category: 'Professional',
    categoryColor: 'bg-tech-navy text-white',
    type: 'cv'
  },
  {
    id: 'cv-interior',
    title: 'Interior Designer Resume',
    description: 'Creative resume design',
    image: '/lovable-uploads/cv-malau-interior-designer.png',
    category: 'Creative',
    categoryColor: 'bg-yellow-600 text-white',
    type: 'cv'
  },
  {
    id: 'cv-dev',
    title: 'Developer Resume',
    description: 'Web developer resume design',
    image: '/lovable-uploads/cv-kibrahim-designer.png',
    category: 'Designer',
    categoryColor: 'bg-tech-red text-white',
    type: 'cv'
  },
  {
    id: 'jupiter',
    title: 'Jupiter Technologies',
    description: 'IT services business card',
    image: '/lovable-uploads/jupiter-technologies-card.jpg',
    category: 'Tech',
    categoryColor: 'bg-blue-600 text-white',
    type: 'card'
  },
];

const MyProjects = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'web' | 'graphics'>('all');
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const navigate = useNavigate();
  useScrollReveal();

  const handleProjectLink = (url: string | null) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const categories = [
    { id: 'all', label: 'All', icon: Grid3x3 },
    { id: 'web', label: 'Web', icon: Code },
    { id: 'graphics', label: 'Graphics', icon: Palette },
  ];
  
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <Navigation />
      
      {/* Hero Section with Full Background Image */}
      <section className="pt-20 pb-12 relative overflow-hidden min-h-[380px] md:min-h-[450px] flex items-end">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/lovable-uploads/workspace-hero.jpg)' }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          {/* Back Button */}
          <button 
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-white/80 hover:text-tech-yellow transition-colors mb-6 font-poppins group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span className="text-sm">Back to Home</span>
          </button>
          
          {/* Hero Content */}
          <div className="flex flex-col gap-6 pb-2">
            <div className="text-center md:text-left">
              <span className="inline-block px-4 py-1.5 bg-tech-yellow/20 border border-tech-yellow/40 text-tech-yellow text-sm font-medium mb-4 backdrop-blur-sm">
                Portfolio Showcase
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white font-poppins leading-tight mb-4">
                My Creative <span className="text-tech-yellow">Projects</span>
              </h1>
              <p className="text-white/70 text-base md:text-lg max-w-2xl leading-relaxed">
                A curated collection of web solutions and creative designs crafted with passion and precision
              </p>
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id as any)}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm md:text-base font-semibold transition-all duration-300 ${
                      isActive
                        ? 'bg-tech-yellow text-tech-navy shadow-lg shadow-tech-yellow/30'
                        : 'bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm border border-white/20'
                    }`}
                  >
                    <Icon className="w-4 h-4 md:w-5 md:h-5" />
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <main className="py-8 relative z-10 bg-background">
        <div className="container mx-auto px-4">
          
          {/* Web Development - Masonry Grid */}
          {(selectedCategory === 'all' || selectedCategory === 'web') && (
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <Code className="w-5 h-5 text-tech-navy" />
                <h2 className="text-xl font-bold text-foreground font-poppins">Web Development</h2>
                <div className="h-px flex-1 bg-tech-navy/20"></div>
              </div>
              
              {/* Masonry Grid */}
              <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
                {webProjects.map((project, index) => {
                  const Icon = project.icon;
                  const isHovered = hoveredProject === project.id;
                  
                  return (
                    <div
                      key={project.id}
                      className={`break-inside-avoid group relative overflow-hidden bg-card cursor-pointer transition-all duration-500 hover:shadow-xl scroll-reveal`}
                      style={{ animationDelay: `${index * 50}ms` }}
                      onMouseEnter={() => setHoveredProject(project.id)}
                      onMouseLeave={() => setHoveredProject(null)}
                      onClick={() => handleProjectLink(project.link)}
                    >
                      {/* Image Container - Variable Heights */}
                      <div className={`relative overflow-hidden ${project.size === 'tall' ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}>
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          loading="lazy"
                        />
                        
                        {/* Overlay */}
                        <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-60'}`}></div>
                        
                        {/* Category Badge */}
                        <div className="absolute top-3 left-3">
                          <span className={`inline-flex items-center gap-1 px-2 py-1 text-[10px] font-bold uppercase tracking-wider ${project.categoryColor}`}>
                            <Icon className="w-3 h-3" />
                            {project.category}
                          </span>
                        </div>

                        {/* Content */}
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <h3 className="text-lg font-bold text-white mb-1 font-poppins leading-tight">
                            {project.title}
                          </h3>
                          <p className={`text-white/80 text-xs mb-3 transition-all duration-300 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
                            {project.description}
                          </p>
                          
                          {/* Tags */}
                          <div className={`flex flex-wrap gap-1 mb-3 transition-all duration-300 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
                            {project.tags.map((tag) => (
                              <span key={tag} className="px-2 py-0.5 bg-white/20 backdrop-blur-sm text-white text-[10px] font-medium">
                                {tag}
                              </span>
                            ))}
                          </div>

                          {/* Link Button */}
                          <div className={`transition-all duration-300 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                            {project.link ? (
                              <span className="inline-flex items-center gap-1.5 text-tech-yellow text-xs font-semibold">
                                View Project <ExternalLink className="w-3 h-3" />
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 text-white/60 text-xs font-medium">
                                Coming Soon
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Graphics Design - Compact Grid */}
          {(selectedCategory === 'all' || selectedCategory === 'graphics') && (
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <Palette className="w-5 h-5 text-purple-600" />
                <h2 className="text-xl font-bold text-foreground font-poppins">Graphics Design</h2>
                <div className="h-px flex-1 bg-purple-600/20"></div>
              </div>
              
              {/* Compact Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                {graphicsProjects.map((project, index) => (
                  <div
                    key={project.id}
                    className="group relative overflow-hidden bg-card cursor-pointer transition-all duration-300 hover:shadow-lg scroll-reveal"
                    style={{ animationDelay: `${index * 30}ms` }}
                  >
                    {/* Image */}
                    <div className={`relative overflow-hidden ${project.type === 'cv' ? 'aspect-[3/4]' : project.type === 'card' ? 'aspect-[16/10]' : 'aspect-square'}`}>
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                      />
                      
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
                        <span className={`inline-flex self-start items-center px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider mb-1 ${project.categoryColor}`}>
                          {project.category}
                        </span>
                        <h3 className="text-white text-sm font-semibold leading-tight">{project.title}</h3>
                        <p className="text-white/70 text-[10px] mt-0.5">{project.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Coming Soon Section */}
          <div className="mt-12 scroll-reveal">
            <div className="flex items-center gap-3 mb-6">
              <Code className="w-5 h-5 text-tech-yellow animate-pulse" />
              <h2 className="text-xl font-bold text-foreground font-poppins">Coming Soon</h2>
              <div className="h-px flex-1 bg-tech-yellow/20"></div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((index) => (
                <div
                  key={index}
                  className="relative overflow-hidden border border-dashed border-tech-yellow/30 bg-tech-navy/5 aspect-[4/3] flex items-center justify-center"
                >
                  <div className="text-center p-4">
                    <div className="w-10 h-10 mx-auto rounded-full bg-tech-yellow/10 flex items-center justify-center mb-2 animate-pulse">
                      <Code className="w-5 h-5 text-tech-yellow/60" />
                    </div>
                    <p className="text-foreground/40 text-xs">Project #{index}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>

      <SubpageFooter />
    </div>
  );
};

export default MyProjects;
