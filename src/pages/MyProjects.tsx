import Navigation from "@/components/Navigation";
import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import SubpageFooter from "@/components/SubpageFooter";
import { Code, Palette, Globe, ExternalLink, ArrowLeft, Grid3x3, List, Camera, ShoppingCart, GraduationCap } from "lucide-react";
import OpeningAnimation from "@/components/OpeningAnimation";
import { useNavigate } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Card } from "@/components/ui/card";


const MyProjects = () => {
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'web' | 'graphics'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const navigate = useNavigate();
  useScrollReveal();

  const handleProjectLink = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const categories = [
    { id: 'all', label: 'All Projects', icon: Grid3x3 },
    { id: 'web', label: 'Web Development', icon: Code },
    { id: 'graphics', label: 'Graphics Design', icon: Palette },
  ];
  
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <OpeningAnimation />

      <Navigation />
      
      {/* Hero Section with Background Image */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/lovable-uploads/professional-workspace.jpg)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-tech-navy/90 via-tech-blue/80 to-tech-navy/90"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <button 
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-white hover:text-tech-yellow transition-colors mb-8 font-poppins group"
          >
            <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
            <span>Back to Home</span>
          </button>
          
          <div className="text-center max-w-4xl mx-auto scroll-reveal stagger-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-tech-yellow/10 border border-tech-yellow/30 mb-6 backdrop-blur-sm">
              <div className="w-2 h-2 bg-tech-yellow rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-tech-yellow">Portfolio Showcase</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white font-poppins">
              My <span className="text-tech-yellow">Projects</span>
            </h1>
            <p className="text-xl text-white/80 mb-8 leading-relaxed font-nunito max-w-2xl mx-auto">
              Explore a collection of innovative solutions, creative implementations, and impactful digital experiences
            </p>
          </div>

          {/* Category Filter & View Toggle */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mt-12 max-w-6xl mx-auto">
            <div className="flex flex-wrap items-center justify-center gap-3">
              {categories.map((cat) => {
                const Icon = cat.icon;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id as any)}
                    className={`inline-flex items-center gap-2 px-6 py-3 font-semibold transition-all duration-300 ${
                      selectedCategory === cat.id
                        ? 'bg-tech-yellow text-tech-navy shadow-lg scale-105'
                        : 'bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-3 transition-all ${
                  viewMode === 'grid' ? 'bg-tech-yellow text-tech-navy' : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                <Grid3x3 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-3 transition-all ${
                  viewMode === 'list' ? 'bg-tech-yellow text-tech-navy' : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <main className="py-20 relative z-10 bg-gradient-to-b from-background to-tech-navy/5">
        <div className="container mx-auto px-4">
          {/* Web Development Projects */}
          {(selectedCategory === 'all' || selectedCategory === 'web') && (
            <div className="mb-20">
              <div className="mb-12 text-center scroll-reveal">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-tech-blue/10 border border-tech-blue/30 mb-4">
                  <Code className="w-4 h-4 text-tech-blue" />
                  <span className="text-sm font-medium text-tech-blue">Web Development</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-3 font-poppins">
                  Digital <span className="text-tech-blue">Solutions</span>
                </h2>
                <p className="text-foreground/60 text-lg max-w-2xl mx-auto">Crafting immersive digital experiences that drive business growth</p>
              </div>
              
              <div className={viewMode === 'grid' ? 'grid grid-cols-1 lg:grid-cols-2 gap-8' : 'space-y-8'}>
                {/* LECQAY VENTURES */}
                <Card className="group relative overflow-hidden border-2 border-tech-blue/20 hover:border-tech-yellow hover:shadow-2xl transition-all duration-500 scroll-reveal-left">
                  <div className="relative h-96 overflow-hidden">
                    <img
                      src="/lovable-uploads/lecqay-construction-new.jpg"
                      alt="LECQAY VENTURES - Construction & Engineering company website"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-tech-navy via-tech-navy/60 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"></div>
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-tech-yellow text-tech-navy text-xs font-bold uppercase tracking-wider shadow-lg">
                        <Globe className="w-4 h-4" />
                        Construction
                      </span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <h3 className="text-3xl font-bold text-white mb-3 font-poppins">
                        LECQAY VENTURES
                      </h3>
                      <p className="text-white/90 text-base leading-relaxed mb-4 font-nunito opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        Professional construction & engineering company website showcasing services, projects, and expertise in design and power engineering.
                      </p>
                      <div className="flex flex-wrap gap-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">React</span>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">Responsive</span>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">SEO</span>
                      </div>
                      <button 
                        onClick={() => handleProjectLink('https://lecqayventures.netlify.app/')}
                        className="inline-flex items-center gap-2 bg-tech-yellow text-tech-navy px-6 py-3 font-bold hover:bg-tech-yellow/90 transition-all group/btn shadow-lg opacity-0 group-hover:opacity-100 duration-500 delay-300"
                      >
                        <span>View Live Project</span>
                        <ExternalLink className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </Card>

                {/* YB PRINTING SOLUTIONS */}
                <Card className="group relative overflow-hidden border-2 border-tech-blue/20 hover:border-tech-yellow hover:shadow-2xl transition-all duration-500 scroll-reveal-right">
                  <div className="relative h-96 overflow-hidden">
                    <img
                      src="/lovable-uploads/yb-printing-project.jpg"
                      alt="YB PRINTING SOLUTIONS - Commercial printing and branding website"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-tech-navy via-tech-navy/60 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"></div>
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-tech-red text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                        <ShoppingCart className="w-4 h-4" />
                        E-Commerce
                      </span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <h3 className="text-3xl font-bold text-white mb-3 font-poppins">
                        YB PRINTING SOLUTIONS
                      </h3>
                      <p className="text-white/90 text-base leading-relaxed mb-4 font-nunito opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        Dynamic printing and branding platform featuring product catalogs, custom orders, and integrated payment systems.
                      </p>
                      <div className="flex flex-wrap gap-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">TypeScript</span>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">E-commerce</span>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">Modern UI</span>
                      </div>
                      <button 
                        onClick={() => handleProjectLink('https://yb-printingsolutions.netlify.app/')}
                        className="inline-flex items-center gap-2 bg-tech-yellow text-tech-navy px-6 py-3 font-bold hover:bg-tech-yellow/90 transition-all group/btn shadow-lg opacity-0 group-hover:opacity-100 duration-500 delay-300"
                      >
                        <span>View Live Project</span>
                        <ExternalLink className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </Card>

                {/* POKOLOKO PHOTOGRAPHY */}
                <Card className="group relative overflow-hidden border-2 border-tech-blue/20 hover:border-tech-yellow hover:shadow-2xl transition-all duration-500 scroll-reveal-left">
                  <div className="relative h-96 overflow-hidden">
                    <img
                      src="/lovable-uploads/pokoloko-photography-project.jpg"
                      alt="Pokoloko Photography portfolio website"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-tech-navy via-tech-navy/60 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"></div>
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-purple-600 text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                        <Camera className="w-4 h-4" />
                        Photography
                      </span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <h3 className="text-3xl font-bold text-white mb-3 font-poppins">
                        Pokoloko Photography
                      </h3>
                      <p className="text-white/90 text-base leading-relaxed mb-4 font-nunito opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        Professional photography portfolio showcasing portraits, couples, weddings, and events with elegant gallery layouts.
                      </p>
                      <div className="flex flex-wrap gap-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">React</span>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">Gallery</span>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">Portfolio</span>
                      </div>
                      <button 
                        onClick={() => handleProjectLink('https://pokolokophotography.netlify.app/')}
                        className="inline-flex items-center gap-2 bg-tech-yellow text-tech-navy px-6 py-3 font-bold hover:bg-tech-yellow/90 transition-all group/btn shadow-lg opacity-0 group-hover:opacity-100 duration-500 delay-300"
                      >
                        <span>View Live Project</span>
                        <ExternalLink className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </Card>

                {/* KIREWE HYBRID SENIOR SCHOOL */}
                <Card className="group relative overflow-hidden border-2 border-tech-blue/20 hover:border-tech-yellow hover:shadow-2xl transition-all duration-500 scroll-reveal-right">
                  <div className="relative h-96 overflow-hidden">
                    <img
                      src="/lovable-uploads/9f243561-9cd1-4491-b0e8-a708161f04f4.png"
                      alt="Kirewe Hybrid Senior School website"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-tech-navy via-tech-navy/60 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"></div>
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-green-600 text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                        <GraduationCap className="w-4 h-4" />
                        Education
                      </span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <h3 className="text-3xl font-bold text-white mb-3 font-poppins">
                        Kirewe Hybrid Senior School
                      </h3>
                      <p className="text-white/90 text-base leading-relaxed mb-4 font-nunito opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        Comprehensive school management platform with student portals, academic resources, and parent communication tools.
                      </p>
                      <div className="flex flex-wrap gap-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">React</span>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">Education</span>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">CMS</span>
                      </div>
                      <button 
                        onClick={() => handleProjectLink('https://kirewehybridseniorschool.netlify.app/')}
                        className="inline-flex items-center gap-2 bg-tech-yellow text-tech-navy px-6 py-3 font-bold hover:bg-tech-yellow/90 transition-all group/btn shadow-lg opacity-0 group-hover:opacity-100 duration-500 delay-300"
                      >
                        <span>View Live Project</span>
                        <ExternalLink className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          )}

          {/* Graphics Design Projects */}
          {(selectedCategory === 'all' || selectedCategory === 'graphics') && (
            <div className="mb-20">
              <div className="mb-12 text-center scroll-reveal">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-tech-red/10 border border-tech-red/30 mb-4">
                  <Palette className="w-4 h-4 text-tech-red" />
                  <span className="text-sm font-medium text-tech-red">Graphics Design</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-3 font-poppins">
                  Creative <span className="text-tech-red">Designs</span>
                </h2>
                <p className="text-foreground/60 text-lg max-w-2xl mx-auto">Professional graphics and visual branding solutions</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {[
                  { src: '/lovable-uploads/9f37e290-5178-4a65-9799-e9c9ab333071.png', title: 'Marketing Poster Design' },
                  { src: '/lovable-uploads/33d975a4-97bf-40dd-8e30-fc1fe897ba49.png', title: 'Brand Identity Design' },
                  { src: '/lovable-uploads/16c3ad7a-d219-42cf-aa2c-663666dc709b.png', title: 'Product Advertisement' },
                  { src: '/lovable-uploads/51ddad2d-6488-4c76-b88a-8f351a211a8a.png', title: 'Event Promotion Banner' },
                  { src: '/lovable-uploads/721bab05-c6ae-46f3-aed4-b89160a83a06.png', title: 'Social Media Graphics' },
                  { src: '/lovable-uploads/630fb8b0-f132-4b6c-8709-2eb3de957b62.png', title: 'Digital Poster Design' },
                  { src: '/lovable-uploads/0d052f69-cf64-46a1-8838-91c542b0362f.png', title: 'Corporate Branding' },
                  { src: '/lovable-uploads/3d63f8a8-a27b-4afd-80de-42d6c4271943.png', title: 'Advertising Campaign' }
                ].map((item, index) => (
                  <Card
                    key={index}
                    className="group relative overflow-hidden cursor-pointer border-2 border-tech-red/20 hover:border-tech-yellow hover:shadow-2xl transition-all duration-500 scroll-reveal-scale"
                    onClick={() => setLightbox(item)}
                  >
                    <div className="relative aspect-square overflow-hidden">
                      <img
                        src={item.src}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-tech-navy via-transparent to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-500"></div>
                      <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                        <p className="text-white text-sm font-semibold">{item.title}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Lightbox Dialog */}
      <Dialog open={!!lightbox} onOpenChange={() => setLightbox(null)}>
        <DialogContent className="max-w-4xl p-2 bg-tech-navy border-tech-yellow">
          {lightbox && (
            <div className="relative">
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="w-full h-auto"
              />
              <p className="text-center text-white mt-4 text-lg font-semibold">{lightbox.title}</p>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <SubpageFooter />
    </div>
  );
};

export default MyProjects;
