import Navigation from "@/components/Navigation";
import { useState } from "react";
import SubpageFooter from "@/components/SubpageFooter";
import { ArrowRight } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

// Project data for web development
const webProjects = [
  {
    id: 'lecqay',
    title: 'LECQAY VENTURES',
    description: 'Professional construction & engineering company website with modern design and full responsiveness.',
    image: '/lovable-uploads/lecqay-construction-new.jpg',
    category: 'Construction',
    tags: ['React', 'Responsive', 'SEO'],
    link: 'https://lecqayventures.netlify.app/',
  },
  {
    id: 'yb',
    title: 'YB PRINTING',
    description: 'Dynamic printing and branding platform with e-commerce functionality.',
    image: '/lovable-uploads/yb-printing-latest.jpg',
    category: 'E-Commerce',
    tags: ['TypeScript', 'E-commerce'],
    link: 'https://ybprintingsolutions.netlify.app/',
  },
  {
    id: 'pokoloko',
    title: 'Pokoloko Photography',
    description: 'Professional photography portfolio showcasing stunning visual work.',
    image: '/lovable-uploads/pokoloko-photography-new.jpg',
    category: 'Photography',
    tags: ['React', 'Gallery'],
    link: 'https://pokolokophotography.netlify.app/',
  },
  {
    id: 'kirewe',
    title: 'Kirewe Senior School',
    description: 'Educational institution website with management features and modern interface.',
    image: '/lovable-uploads/9f243561-9cd1-4491-b0e8-a708161f04f4.png',
    category: 'Education',
    tags: ['React', 'CMS'],
    link: 'https://kirewesecondaryschool.netlify.app/',
  },
  {
    id: 'ibsearch',
    title: 'IBsearchAI',
    description: 'AI-powered intelligent search platform with advanced capabilities.',
    image: '/lovable-uploads/ibsearchai-logo.png',
    category: 'AI Search',
    tags: ['AI', 'React'],
    link: 'https://ibsearchai.vercel.app',
  },
  {
    id: 'iblooks',
    title: 'IBlooks Photo Editor',
    description: 'AI-powered photo editing application with professional tools.',
    image: '/lovable-uploads/iblooks-photo-editor.jpg',
    category: 'Photo Editor',
    tags: ['React', 'AI'],
    link: 'https://iblooksphotoeditor.vercel.app/',
  },
  {
    id: 'rahisi-digital',
    title: 'Rahisi Digital',
    description: 'Quick government access resource platform for streamlined services.',
    image: '/lovable-uploads/rahisi-digital.jpg',
    category: 'Government',
    tags: ['React', 'Services'],
    link: 'https://rahisidigital.vercel.app/',
  },
  {
    id: 'vidownloader',
    title: 'ViDownloader',
    description: 'Paste link, download video. A fast and intuitive video downloading platform.',
    image: '/lovable-uploads/vidownloader-project.jpg',
    category: 'Tool',
    tags: ['React', 'API', 'Utility'],
    link: 'https://vidownloader.ibkdigitaltech.com',
  },
  {
    id: 'radiotech',
    title: 'Radio Tech',
    description: 'Online radio streaming platform – listen to your favorite stations online.',
    image: '/lovable-uploads/radiotech-project.jpg',
    category: 'Streaming',
    tags: ['React', 'Audio', 'Streaming'],
    link: 'https://www.radiotech.ibkdigitaltech.com/',
  },
  {
    id: 'icube',
    title: 'iCube',
    description: 'Interactive 3D Rubik\'s cube puzzle application.',
    image: '/lovable-uploads/icube-project.jpg',
    category: 'Game',
    tags: ['React', '3D', 'Interactive'],
    link: 'https://icube.ibkdigitaltech.com/',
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
    type: 'poster'
  },
  {
    id: 'migo',
    title: 'Migo Migo Store',
    description: 'Food store business poster',
    image: '/lovable-uploads/migo-migo-store-poster.jpg',
    category: 'Food Store',
    type: 'poster'
  },
  {
    id: 'amos',
    title: 'Amos Viatu Mix',
    description: 'Shopping centre flyer',
    image: '/lovable-uploads/amos-viatu-mix-poster.jpg',
    category: 'Shopping',
    type: 'poster'
  },
  {
    id: 'nail-glam',
    title: 'Nail Glam - Chiza Beauty',
    description: 'Beauty salon promotional poster',
    image: '/lovable-uploads/nail-glam-poster.png',
    category: 'Beauty',
    type: 'poster'
  },
  {
    id: 'ibk-promo',
    title: 'IBK Digital Tech',
    description: 'Web development services promo',
    image: '/lovable-uploads/ibk-web-promo-poster.jpg',
    category: 'Tech',
    type: 'poster'
  },
  {
    id: 'mimmor',
    title: 'Mimmor Nail & Spa',
    description: 'Spa services poster',
    image: '/lovable-uploads/mimmor-nail-spa-poster.jpg',
    category: 'Beauty',
    type: 'poster'
  },
  {
    id: 'psalms-menu',
    title: 'Psalms Chicken Menu',
    description: 'Restaurant menu poster',
    image: '/lovable-uploads/psalms-chicken-menu-poster.jpg',
    category: 'Restaurant',
    type: 'poster'
  },
  {
    id: 'psalms-promo',
    title: 'Psalms Chicken Promo',
    description: 'Restaurant promotional poster',
    image: '/lovable-uploads/psalms-chicken-promo-poster.jpg',
    category: 'Restaurant',
    type: 'poster'
  },
  {
    id: 'cv-malau',
    title: 'Professional CV Template',
    description: 'Clean curriculum vitae design',
    image: '/lovable-uploads/cv-template-malau.png',
    category: 'Professional',
    type: 'cv'
  },
  {
    id: 'cv-interior',
    title: 'Interior Designer Resume',
    description: 'Creative resume design',
    image: '/lovable-uploads/cv-malau-interior-designer.png',
    category: 'Creative',
    type: 'cv'
  },
  {
    id: 'cv-dev',
    title: 'Developer Resume',
    description: 'Web developer resume design',
    image: '/lovable-uploads/cv-kibrahim-designer.png',
    category: 'Designer',
    type: 'cv'
  },
  {
    id: 'jupiter',
    title: 'Jupiter Technologies',
    description: 'IT services business card',
    image: '/lovable-uploads/jupiter-technologies-card.jpg',
    category: 'Tech',
    type: 'card'
  },
];

const MyProjects = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'web' | 'graphics'>('all');
  useScrollReveal();

  const handleProjectLink = (url: string | null) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Development' },
    { id: 'graphics', label: 'Graphics Design' },
  ];
  
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section with Background Image */}
      <section className="pt-20 relative overflow-hidden scroll-zoom-in min-h-[50vh] md:min-h-[60vh] flex items-end">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/my-projects-hero.jpg" 
            alt="My Projects"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 pb-12 md:pb-16">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-tech-yellow text-tech-navy text-sm font-bold uppercase tracking-wider mb-6">
              Portfolio
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white font-poppins leading-tight mb-6">
              My Creative Projects
            </h1>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed max-w-2xl">
              A showcase of web solutions and creative designs crafted with precision, passion, and attention to detail.
            </p>
          </div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="bg-background border-b border-border sticky top-20 z-30">
        <div className="container mx-auto px-4">
          <div className="flex gap-0">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id as any)}
                  className={`relative px-6 py-4 text-sm md:text-base font-semibold transition-colors duration-200 ${
                    isActive
                      ? 'text-tech-navy'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {cat.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-tech-yellow"></span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <main className="py-16 bg-muted/30 scroll-zoom-in">
        <div className="container mx-auto px-4">
          
          {/* Web Development Projects */}
          {(selectedCategory === 'all' || selectedCategory === 'web') && (
            <div className="mb-20 scroll-zoom-in">
              {selectedCategory === 'all' && (
                <div className="mb-10">
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground font-poppins mb-2">
                    Web Development
                  </h2>
                  <div className="w-16 h-1 bg-tech-yellow"></div>
                </div>
              )}
              
              {/* Professional Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {webProjects.map((project, index) => (
                  <article
                    key={project.id}
                    className="group bg-card border border-border overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 scroll-zoom-in"
                    style={{ transitionDelay: `${index * 50}ms` }}
                  >
                    {/* Image */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      {/* Category Badge */}
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-tech-navy text-white text-xs font-semibold uppercase tracking-wide">
                          {project.category}
                        </span>
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-foreground font-poppins mb-3 group-hover:text-tech-navy transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                        {project.description}
                      </p>
                      
                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-5">
                        {project.tags.map((tag) => (
                          <span 
                            key={tag} 
                            className="px-2.5 py-1 bg-muted text-muted-foreground text-xs font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Link Button */}
                      <button
                        onClick={() => handleProjectLink(project.link)}
                        className="inline-flex items-center gap-2 text-tech-navy font-semibold text-sm group/btn hover:gap-3 transition-all duration-200"
                      >
                        View Project
                        <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Graphics Design Projects */}
          {(selectedCategory === 'all' || selectedCategory === 'graphics') && (
            <div className="scroll-zoom-in">
              {selectedCategory === 'all' && (
                <div className="mb-10">
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground font-poppins mb-2">
                    Graphics Design
                  </h2>
                  <div className="w-16 h-1 bg-tech-yellow"></div>
                </div>
              )}
              
              {/* Masonry-style Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {graphicsProjects.map((project, index) => (
                  <article
                    key={project.id}
                    className="group bg-card border border-border overflow-hidden transition-all duration-300 hover:shadow-lg scroll-zoom-in"
                    style={{ transitionDelay: `${index * 30}ms` }}
                  >
                    {/* Image */}
                    <div className={`relative overflow-hidden bg-muted ${
                      project.type === 'cv' ? 'aspect-[3/4]' : 
                      project.type === 'card' ? 'aspect-[16/10]' : 'aspect-square'
                    }`}>
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-tech-navy/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                        <span className="text-tech-yellow text-[10px] font-bold uppercase tracking-wider mb-1">
                          {project.category}
                        </span>
                        <h3 className="text-white text-sm font-bold leading-tight mb-1">
                          {project.title}
                        </h3>
                        <p className="text-white/70 text-xs">
                          {project.description}
                        </p>
                      </div>
                    </div>
                    
                    {/* Title Bar */}
                    <div className="p-3 border-t border-border">
                      <h3 className="text-sm font-semibold text-foreground truncate">
                        {project.title}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {project.category}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

        </div>
      </main>

      <section className="scroll-zoom-in">
        <SubpageFooter />
      </section>
    </div>
  );
};

export default MyProjects;