import Navigation from "@/components/Navigation";
import { useState } from "react";
import SubpageFooter from "@/components/SubpageFooter";
import { Code, Globe, ExternalLink, ArrowLeft, Grid3x3, List, Camera, ShoppingCart, GraduationCap } from "lucide-react";
import OpeningAnimation from "@/components/OpeningAnimation";
import { useNavigate } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Card } from "@/components/ui/card";


const MyProjects = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'web'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeCard, setActiveCard] = useState<string | null>(null);
  const navigate = useNavigate();
  useScrollReveal();

  const handleProjectLink = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const categories = [
    { id: 'all', label: 'All Projects', icon: Grid3x3 },
    { id: 'web', label: 'Web Development', icon: Code },
  ];
  
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <Navigation />
      
      {/* Hero Section with Background Image */}
      <section className="pt-20 pb-4 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center aspect-square max-h-[500px]"
          style={{ backgroundImage: 'url(/lovable-uploads/workspace-hero.jpg)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-tech-navy/30 to-tech-navy"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <button 
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-white hover:text-tech-yellow transition-colors mb-4 font-poppins group"
          >
            <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
            <span>Back to Home</span>
          </button>
          
          <div className="text-center max-w-4xl mx-auto py-6">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white font-poppins">
              My <span className="text-tech-yellow">Projects</span>
            </h1>
            <p className="text-lg text-white/80 mb-6 leading-relaxed font-nunito max-w-2xl mx-auto">
              Explore a collection of innovative solutions, creative implementations, and impactful digital experiences
            </p>
          </div>

          {/* Category Filter & View Toggle */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 max-w-6xl mx-auto pb-8">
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
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-tech-navy/10 border border-tech-navy/30 mb-4">
                  <Code className="w-4 h-4 text-tech-navy" />
                  <span className="text-sm font-medium text-tech-navy">Web Development</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-3 font-poppins">
                  Digital <span className="text-tech-navy">Solutions</span>
                </h2>
                <p className="text-foreground/60 text-lg max-w-2xl mx-auto">Crafting immersive digital experiences that drive business growth</p>
              </div>
              
              <div className={viewMode === 'grid' ? 'grid grid-cols-1 lg:grid-cols-2 gap-8' : 'space-y-8'}>
                {/* LECQAY VENTURES */}
                <Card 
                  className={`group relative overflow-hidden border-2 border-tech-navy/20 hover:border-tech-yellow hover:shadow-2xl transition-all duration-500 scroll-reveal-left rounded-none cursor-pointer ${viewMode === 'list' ? 'flex flex-col md:flex-row' : ''}`}
                  onClick={() => setActiveCard(activeCard === 'lecqay' ? null : 'lecqay')}
                >
                  <div className={`relative overflow-hidden ${viewMode === 'list' ? 'md:w-1/3 h-64 md:h-auto' : 'h-80'}`}>
                    <img
                      src="/lovable-uploads/lecqay-construction-new.jpg"
                      alt="LECQAY VENTURES - Construction & Engineering company website"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    {activeCard === 'lecqay' && (
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/60 animate-fade-in"></div>
                    )}
                    {viewMode === 'grid' && (
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-tech-yellow text-tech-navy text-xs font-bold uppercase tracking-wider shadow-lg">
                          <Globe className="w-4 h-4" />
                          Construction
                        </span>
                      </div>
                    )}
                  </div>
                  <div className={`${viewMode === 'list' ? 'md:w-2/3 p-6 flex flex-col justify-between' : 'absolute bottom-0 left-0 right-0 p-6'} transform transition-all duration-500 ${activeCard === 'lecqay' || viewMode === 'list' ? 'translate-y-0' : 'translate-y-4 group-hover:translate-y-0'}`}>
                    {viewMode === 'list' && (
                      <div className="mb-4">
                        <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-tech-yellow text-tech-navy text-xs font-bold uppercase tracking-wider shadow-lg">
                          <Globe className="w-4 h-4" />
                          Construction
                        </span>
                      </div>
                    )}
                    <h3 className={`text-3xl font-bold mb-3 font-poppins ${viewMode === 'list' ? 'text-foreground' : 'text-white'}`}>
                      LECQAY VENTURES
                    </h3>
                    <p className={`text-base leading-relaxed mb-4 font-nunito transition-opacity duration-500 delay-100 ${viewMode === 'list' ? 'text-foreground/80 opacity-100' : 'text-white/90'} ${activeCard === 'lecqay' || viewMode === 'list' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                      Professional construction & engineering company website showcasing services, projects, and expertise in design and power engineering.
                    </p>
                    <div className={`flex flex-wrap gap-2 mb-4 transition-opacity duration-500 delay-200 ${activeCard === 'lecqay' || viewMode === 'list' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                      <span className={`px-3 py-1.5 text-xs font-semibold ${viewMode === 'list' ? 'bg-tech-navy/20 text-tech-navy' : 'bg-white/20 backdrop-blur-sm text-white'}`}>React</span>
                      <span className={`px-3 py-1.5 text-xs font-semibold ${viewMode === 'list' ? 'bg-tech-navy/20 text-tech-navy' : 'bg-white/20 backdrop-blur-sm text-white'}`}>Responsive</span>
                      <span className={`px-3 py-1.5 text-xs font-semibold ${viewMode === 'list' ? 'bg-tech-navy/20 text-tech-navy' : 'bg-white/20 backdrop-blur-sm text-white'}`}>SEO</span>
                    </div>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleProjectLink('https://lecqayventures.netlify.app/');
                      }}
                      className={`inline-flex items-center gap-2 bg-tech-yellow text-tech-navy px-6 py-3 font-bold hover:bg-tech-yellow/90 transition-all group/btn shadow-lg duration-500 delay-300 ${activeCard === 'lecqay' || viewMode === 'list' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                    >
                      <span>View Live Project</span>
                      <ExternalLink className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </Card>

                {/* YB PRINTING SOLUTIONS */}
                <Card 
                  className={`group relative overflow-hidden border-2 border-tech-navy/20 hover:border-tech-yellow hover:shadow-2xl transition-all duration-500 scroll-reveal-right rounded-none cursor-pointer ${viewMode === 'list' ? 'flex flex-col md:flex-row' : ''}`}
                  onClick={() => setActiveCard(activeCard === 'yb' ? null : 'yb')}
                >
                  <div className={`relative overflow-hidden ${viewMode === 'list' ? 'md:w-1/3 h-64 md:h-auto' : 'h-80'}`}>
                    <img
                      src="/lovable-uploads/yb-printing-latest.jpg"
                      alt="YB PRINTING SOLUTIONS - Commercial printing and branding website"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    {activeCard === 'yb' && (
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/60 animate-fade-in"></div>
                    )}
                    {viewMode === 'grid' && (
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-tech-red text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                          <ShoppingCart className="w-4 h-4" />
                          E-Commerce
                        </span>
                      </div>
                    )}
                  </div>
                  <div className={`${viewMode === 'list' ? 'md:w-2/3 p-6 flex flex-col justify-between' : 'absolute bottom-0 left-0 right-0 p-6'} transform transition-all duration-500 ${activeCard === 'yb' || viewMode === 'list' ? 'translate-y-0' : 'translate-y-4 group-hover:translate-y-0'}`}>
                    {viewMode === 'list' && (
                      <div className="mb-4">
                        <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-tech-red text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                          <ShoppingCart className="w-4 h-4" />
                          E-Commerce
                        </span>
                      </div>
                    )}
                    <h3 className={`text-3xl font-bold mb-3 font-poppins ${viewMode === 'list' ? 'text-foreground' : 'text-white'}`}>
                      YB PRINTING SOLUTIONS
                    </h3>
                    <p className={`text-base leading-relaxed mb-4 font-nunito transition-opacity duration-500 delay-100 ${viewMode === 'list' ? 'text-foreground/80 opacity-100' : 'text-white/90'} ${activeCard === 'yb' || viewMode === 'list' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                      Dynamic printing and branding platform featuring product catalogs, custom orders, and integrated payment systems.
                    </p>
                    <div className={`flex flex-wrap gap-2 mb-4 transition-opacity duration-500 delay-200 ${activeCard === 'yb' || viewMode === 'list' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                      <span className={`px-3 py-1.5 text-xs font-semibold ${viewMode === 'list' ? 'bg-tech-navy/20 text-tech-navy' : 'bg-white/20 backdrop-blur-sm text-white'}`}>TypeScript</span>
                      <span className={`px-3 py-1.5 text-xs font-semibold ${viewMode === 'list' ? 'bg-tech-navy/20 text-tech-navy' : 'bg-white/20 backdrop-blur-sm text-white'}`}>E-commerce</span>
                      <span className={`px-3 py-1.5 text-xs font-semibold ${viewMode === 'list' ? 'bg-tech-navy/20 text-tech-navy' : 'bg-white/20 backdrop-blur-sm text-white'}`}>Modern UI</span>
                    </div>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleProjectLink('https://yb-printingsolutions.netlify.app/');
                      }}
                      className={`inline-flex items-center gap-2 bg-tech-yellow text-tech-navy px-6 py-3 font-bold hover:bg-tech-yellow/90 transition-all group/btn shadow-lg duration-500 delay-300 ${activeCard === 'yb' || viewMode === 'list' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                    >
                      <span>View Live Project</span>
                      <ExternalLink className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </Card>

                {/* POKOLOKO PHOTOGRAPHY */}
                <Card 
                  className={`group relative overflow-hidden border-2 border-tech-navy/20 hover:border-tech-yellow hover:shadow-2xl transition-all duration-500 scroll-reveal-left rounded-none cursor-pointer ${viewMode === 'list' ? 'flex flex-col md:flex-row' : ''}`}
                  onClick={() => setActiveCard(activeCard === 'pokoloko' ? null : 'pokoloko')}
                >
                  <div className={`relative overflow-hidden ${viewMode === 'list' ? 'md:w-1/3 h-64 md:h-auto' : 'h-80'}`}>
                    <img
                      src="/lovable-uploads/pokoloko-photography-new.jpg"
                      alt="Pokoloko Photography portfolio website"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    {activeCard === 'pokoloko' && (
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/60 animate-fade-in"></div>
                    )}
                    {viewMode === 'grid' && (
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-purple-600 text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                          <Camera className="w-4 h-4" />
                          Photography
                        </span>
                      </div>
                    )}
                  </div>
                  <div className={`${viewMode === 'list' ? 'md:w-2/3 p-6 flex flex-col justify-between' : 'absolute bottom-0 left-0 right-0 p-6'} transform transition-all duration-500 ${activeCard === 'pokoloko' || viewMode === 'list' ? 'translate-y-0' : 'translate-y-4 group-hover:translate-y-0'}`}>
                    {viewMode === 'list' && (
                      <div className="mb-4">
                        <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-purple-600 text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                          <Camera className="w-4 h-4" />
                          Photography
                        </span>
                      </div>
                    )}
                    <h3 className={`text-3xl font-bold mb-3 font-poppins ${viewMode === 'list' ? 'text-foreground' : 'text-white'}`}>
                      Pokoloko Photography
                    </h3>
                    <p className={`text-base leading-relaxed mb-4 font-nunito transition-opacity duration-500 delay-100 ${viewMode === 'list' ? 'text-foreground/80 opacity-100' : 'text-white/90'} ${activeCard === 'pokoloko' || viewMode === 'list' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                      Professional photography portfolio showcasing portraits, couples, weddings, and events with elegant gallery layouts.
                    </p>
                    <div className={`flex flex-wrap gap-2 mb-4 transition-opacity duration-500 delay-200 ${activeCard === 'pokoloko' || viewMode === 'list' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                      <span className={`px-3 py-1.5 text-xs font-semibold ${viewMode === 'list' ? 'bg-tech-navy/20 text-tech-navy' : 'bg-white/20 backdrop-blur-sm text-white'}`}>React</span>
                      <span className={`px-3 py-1.5 text-xs font-semibold ${viewMode === 'list' ? 'bg-tech-navy/20 text-tech-navy' : 'bg-white/20 backdrop-blur-sm text-white'}`}>Gallery</span>
                      <span className={`px-3 py-1.5 text-xs font-semibold ${viewMode === 'list' ? 'bg-tech-navy/20 text-tech-navy' : 'bg-white/20 backdrop-blur-sm text-white'}`}>Portfolio</span>
                    </div>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleProjectLink('https://pokolokophotography.netlify.app/');
                      }}
                      className={`inline-flex items-center gap-2 bg-tech-yellow text-tech-navy px-6 py-3 font-bold hover:bg-tech-yellow/90 transition-all group/btn shadow-lg duration-500 delay-300 ${activeCard === 'pokoloko' || viewMode === 'list' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                    >
                      <span>View Live Project</span>
                      <ExternalLink className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </Card>

                {/* KIREWE HYBRID SENIOR SCHOOL */}
                <Card 
                  className={`group relative overflow-hidden border-2 border-tech-navy/20 hover:border-tech-yellow hover:shadow-2xl transition-all duration-500 scroll-reveal-right rounded-none cursor-pointer ${viewMode === 'list' ? 'flex flex-col md:flex-row' : ''}`}
                  onClick={() => setActiveCard(activeCard === 'kirewe' ? null : 'kirewe')}
                >
                  <div className={`relative overflow-hidden ${viewMode === 'list' ? 'md:w-1/3 h-64 md:h-auto' : 'h-80'}`}>
                    <img
                      src="/lovable-uploads/9f243561-9cd1-4491-b0e8-a708161f04f4.png"
                      alt="Kirewe Hybrid Senior School website"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    {activeCard === 'kirewe' && (
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/60 animate-fade-in"></div>
                    )}
                    {viewMode === 'grid' && (
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-green-600 text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                          <GraduationCap className="w-4 h-4" />
                          Education
                        </span>
                      </div>
                    )}
                  </div>
                  <div className={`${viewMode === 'list' ? 'md:w-2/3 p-6 flex flex-col justify-between' : 'absolute bottom-0 left-0 right-0 p-6'} transform transition-all duration-500 ${activeCard === 'kirewe' || viewMode === 'list' ? 'translate-y-0' : 'translate-y-4 group-hover:translate-y-0'}`}>
                    {viewMode === 'list' && (
                      <div className="mb-4">
                        <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-green-600 text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                          <GraduationCap className="w-4 h-4" />
                          Education
                        </span>
                      </div>
                    )}
                    <h3 className={`text-3xl font-bold mb-3 font-poppins ${viewMode === 'list' ? 'text-foreground' : 'text-white'}`}>
                      Kirewe Hybrid Senior School
                    </h3>
                    <p className={`text-base leading-relaxed mb-4 font-nunito transition-opacity duration-500 delay-100 ${viewMode === 'list' ? 'text-foreground/80 opacity-100' : 'text-white/90'} ${activeCard === 'kirewe' || viewMode === 'list' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                      Comprehensive school management platform with student portals, academic resources, and parent communication tools.
                    </p>
                    <div className={`flex flex-wrap gap-2 mb-4 transition-opacity duration-500 delay-200 ${activeCard === 'kirewe' || viewMode === 'list' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                      <span className={`px-3 py-1.5 text-xs font-semibold ${viewMode === 'list' ? 'bg-tech-navy/20 text-tech-navy' : 'bg-white/20 backdrop-blur-sm text-white'}`}>React</span>
                      <span className={`px-3 py-1.5 text-xs font-semibold ${viewMode === 'list' ? 'bg-tech-navy/20 text-tech-navy' : 'bg-white/20 backdrop-blur-sm text-white'}`}>Education</span>
                      <span className={`px-3 py-1.5 text-xs font-semibold ${viewMode === 'list' ? 'bg-tech-navy/20 text-tech-navy' : 'bg-white/20 backdrop-blur-sm text-white'}`}>CMS</span>
                    </div>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleProjectLink('https://kirewehybridseniorschool.netlify.app/');
                      }}
                      className={`inline-flex items-center gap-2 bg-tech-yellow text-tech-navy px-6 py-3 font-bold hover:bg-tech-yellow/90 transition-all group/btn shadow-lg duration-500 delay-300 ${activeCard === 'kirewe' || viewMode === 'list' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                    >
                      <span>View Live Project</span>
                      <ExternalLink className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </Card>
              </div>
            </div>
          )}

        </div>
      </main>


      <SubpageFooter />
    </div>
  );
};

export default MyProjects;
