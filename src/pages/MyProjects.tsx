import Navigation from "@/components/Navigation";
import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import SubpageFooter from "@/components/SubpageFooter";
import lecqayVenturesPreview from "/lovable-uploads/add86777-1930-4013-858d-ab12157067d5.png";
import { Code, Palette, Zap, Layers, ShoppingCart, Camera, Globe, ExternalLink, ArrowLeft, Filter, Grid3x3, List } from "lucide-react";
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
                  <div className="relative h-80 overflow-hidden">
                    <img
                      src="/lovable-uploads/lecqay-construction-new.jpg"
                      alt="LECQAY VENTURES - Construction & Engineering company website"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-tech-navy via-tech-navy/60 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-tech-yellow text-tech-navy text-xs font-bold uppercase tracking-wider shadow-lg">
                        <Globe className="w-4 h-4" />
                        Construction
                      </span>
                    </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </div>
                  
                  {/* Project Info */}
                  <div className="flex-1 flex flex-col justify-between p-6 bg-tech-navy">
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                       <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-tech-orange text-white text-xs font-bold uppercase tracking-wider">
                          Engineering
                        </span>
                      </div>
                      <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-tech-orange transition-colors font-poppins">
                        LECQAY VENTURES
                      </h3>
                      <p className="text-white/80 text-base leading-relaxed mb-6 font-nunito">
                        Professional design and power engineering company website with modern hero sections and innovative technical solutions presentation.
                      </p>
                    </div>
                    
                    {/* Action Button */}
                    <button 
                      onClick={() => handleProjectLink('https://lecqayventures.netlify.app/')}
                      className="inline-flex items-center gap-2 bg-tech-orange text-white px-6 py-3 font-bold transition-all hover:bg-tech-orange/90 group/btn w-fit"
                    >
                      <span>View Live Project</span>
                      <ExternalLink className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </div>
              </div>

              {/* YB PRINTING SOLUTIONS */}
              <div className="group relative bg-card border-2 border-tech-navy hover:border-tech-orange overflow-hidden transition-all duration-300 hover:shadow-2xl scroll-reveal-right">
                <div className="flex flex-col md:flex-row gap-0">
                  <div className="md:w-80 flex-shrink-0 relative overflow-hidden">
                    <div className="relative aspect-video md:aspect-square">
                      <img
                        src="/lovable-uploads/yb-printing-project.jpg"
                        alt="YB Printing Solutions sports jersey e-commerce platform"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between p-6 bg-tech-navy">
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-tech-orange text-white text-xs font-bold uppercase tracking-wider">
                          E-commerce
                        </span>
                      </div>
                      <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-tech-orange transition-colors font-poppins">
                        YB Printing Solutions
                      </h3>
                      <p className="text-white/80 text-base leading-relaxed mb-6 font-nunito">
                        Professional sports jersey e-commerce platform with product cards, pricing displays, and clean shopping functionality.
                      </p>
                    </div>
                    
                    <button 
                      onClick={() => handleProjectLink('https://ybprintingsolutions.netlify.app/')}
                      className="inline-flex items-center gap-2 bg-tech-orange text-white px-6 py-3 font-bold transition-all hover:bg-tech-orange/90 group/btn w-fit"
                    >
                      <span>View Live Project</span>
                      <ExternalLink className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </div>
              </div>

              {/* POKOLOKO PHOTOGRAPHY */}
              <div className="group relative bg-card border-2 border-tech-navy hover:border-tech-orange overflow-hidden transition-all duration-300 hover:shadow-2xl scroll-reveal-left">
                <div className="flex flex-col md:flex-row gap-0">
                  <div className="md:w-80 flex-shrink-0 relative overflow-hidden">
                    <div className="relative aspect-video md:aspect-square">
                      <img
                        src="/lovable-uploads/pokoloko-photography-project.jpg"
                        alt="Pokoloko Photography portfolio website"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between p-6 bg-tech-navy">
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-tech-orange text-white text-xs font-bold uppercase tracking-wider">
                          Photography
                        </span>
                      </div>
                      <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-tech-orange transition-colors font-poppins">
                        Pokoloko Photography
                      </h3>
                      <p className="text-white/80 text-base leading-relaxed mb-6 font-nunito">
                        Professional photography portfolio showcasing portraits, couples, weddings, and events.
                      </p>
                    </div>
                    
                    <button 
                      onClick={() => handleProjectLink('https://pokolokophotography.netlify.app/')}
                      className="inline-flex items-center gap-2 bg-tech-orange text-white px-6 py-3 font-bold transition-all hover:bg-tech-orange/90 group/btn w-fit"
                    >
                      <span>View Live Project</span>
                      <ExternalLink className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </div>
              </div>

              {/* KIREWE HYBRID SENIOR SCHOOL */}
              <div className="group relative bg-card border-2 border-tech-navy hover:border-tech-orange overflow-hidden transition-all duration-300 hover:shadow-2xl scroll-reveal-right">
                <div className="flex flex-col md:flex-row gap-0">
                  <div className="md:w-80 flex-shrink-0 relative overflow-hidden">
                    <div className="relative aspect-video md:aspect-square">
                      <img
                        src="/lovable-uploads/9f243561-9cd1-4491-b0e8-a708161f04f4.png"
                        alt="Kirewe Hybrid Senior School website"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between p-6 bg-tech-navy">
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-tech-orange text-white text-xs font-bold uppercase tracking-wider">
                          Education
                        </span>
                      </div>
                      <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-tech-orange transition-colors font-poppins">
                        Kirewe Hybrid Senior School
                      </h3>
                      <p className="text-white/80 text-base leading-relaxed mb-6 font-nunito">
                        Educational institution website showcasing academic programs, facilities, and student achievements.
                      </p>
                    </div>
                    
                    <button 
                      onClick={() => handleProjectLink('https://kirewesecondaryschool.netlify.app/')}
                      className="inline-flex items-center gap-2 bg-tech-orange text-white px-6 py-3 font-bold transition-all hover:bg-tech-orange/90 group/btn w-fit"
                    >
                      <span>View Live Project</span>
                      <ExternalLink className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </div>
              </div>

              {/* More Coming Soon */}
              <div className="relative bg-gradient-to-br from-tech-navy/50 to-tech-navy/30 border-2 border-dashed border-tech-orange/40 p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-tech-orange/20 flex items-center justify-center">
                  <svg className="w-8 h-8 text-tech-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2 text-foreground font-poppins">More Coming Soon</h3>
                <p className="text-foreground/60 font-nunito">Exciting new projects in development</p>
              </div>
            </div>
          </div>

          {/* Graphics Design Projects */}
          <div className="space-y-6 scroll-reveal stagger-3">
            <div className="mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-foreground/10 to-foreground/15 border border-foreground/20 mb-4">
                <div className="w-2 h-2 bg-gradient-to-r from-foreground to-foreground rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-foreground">Graphics Design</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                Visual Design
              </h2>
              <p className="text-foreground/60 text-lg mb-6">Creating compelling visuals that capture attention and drive engagement</p>
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tech-accent/10 border border-tech-accent/20">
                <div className="w-1.5 h-1.5 bg-tech-accent rounded-full animate-pulse"></div>
                <span className="text-xs font-medium text-tech-accent">Advertising Posters</span>
              </div>
            </div>

              <div className="grid sm:grid-cols-3 gap-6">
                <button
                  type="button"
                  onClick={() => setLightbox({ src: "/lovable-uploads/b4fffb16-e81a-4143-b348-76d412971244.png", title: "Psalms Chicken & Snacks Center" })}
                  className="group relative overflow-hidden bg-card border-2 border-tech-navy hover:border-tech-orange transition-all duration-500 hover:shadow-2xl cursor-pointer"
                >
                  <div className="absolute inset-0 bg-tech-navy/10 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  <figure className="relative overflow-hidden">
                    <img
                      src="/lovable-uploads/b4fffb16-e81a-4143-b348-76d412971244.png"
                      alt="Advertising poster design for Psalms Chicken & Snacks Center - food business promotional material"
                      className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <div className="w-10 h-10 bg-tech-orange flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </div>
                    </div>
                  </figure>
                  <div className="p-4 relative z-10 bg-tech-navy">
                    <h3 className="text-lg font-bold mb-2 text-white group-hover:text-tech-orange transition-colors font-poppins">
                      Psalms Chicken & Snacks Center
                    </h3>
                    <p className="text-white/70 text-sm font-nunito">
                      Food business promotional menu design with vibrant colors and appetizing visuals
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setLightbox({ src: "/lovable-uploads/ad7d009c-d5f7-4b48-955c-fe3a5a95b9ff.png", title: "Psalms Chicken Promotional Banner" })}
                  className="group relative overflow-hidden bg-card border-2 border-tech-navy hover:border-tech-orange transition-all duration-500 hover:shadow-2xl cursor-pointer"
                >
                  <div className="absolute inset-0 bg-tech-navy/10 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  <figure className="relative overflow-hidden">
                    <img
                      src="/lovable-uploads/ad7d009c-d5f7-4b48-955c-fe3a5a95b9ff.png"
                      alt="Promotional banner design for Psalms Chicken & Snacks Center - fresh and delicious food advertising"
                      className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <div className="w-10 h-10 bg-tech-orange flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </div>
                    </div>
                  </figure>
                  <div className="p-4 relative z-10 bg-tech-navy">
                    <h3 className="text-lg font-bold mb-2 text-white group-hover:text-tech-orange transition-colors font-poppins">
                      Psalms Chicken Promotional Banner
                    </h3>
                    <p className="text-white/70 text-sm font-nunito">
                      "Fresh & Delicious" promotional banner with contact information and food imagery
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setLightbox({ src: "/lovable-uploads/e9d5f836-a664-42af-a1be-0677c7aefd0e.png", title: "Makunga Commercial Agencies" })}
                  className="group relative overflow-hidden bg-card border-2 border-tech-navy hover:border-tech-orange transition-all duration-500 hover:shadow-2xl cursor-pointer"
                >
                  <div className="absolute inset-0 bg-tech-navy/10 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  <figure className="relative overflow-hidden">
                    <img
                      src="/lovable-uploads/e9d5f836-a664-42af-a1be-0677c7aefd0e.png"
                      alt="Advertising poster design for Makunga Commercial Agencies - pest control and fumigation"
                      className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <div className="w-10 h-10 bg-tech-orange flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </div>
                    </div>
                  </figure>
                  <div className="p-4 relative z-10 bg-tech-navy">
                    <div className="inline-flex items-center gap-2 px-2 py-1 bg-tech-orange/20 border border-tech-orange mb-2">
                      <div className="w-1.5 h-1.5 bg-tech-orange rounded-full animate-pulse"></div>
                      <span className="text-xs font-medium text-tech-orange">Pest Control</span>
                    </div>
                    <h4 className="text-lg font-bold mb-2 text-white group-hover:text-tech-orange transition-colors font-poppins">Makunga Commercial</h4>
                    <p className="text-white/70 text-sm font-nunito">Professional fumigation campaign poster with striking visual design.</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setLightbox({ src: "/lovable-uploads/eff3a903-9511-4c6f-809d-9097a392dc8b.png", title: "AMOS Viatu Mix" })}
                  className="group relative overflow-hidden bg-card border-2 border-tech-navy hover:border-tech-orange transition-all duration-500 hover:shadow-2xl cursor-pointer"
                >
                  <div className="absolute inset-0 bg-tech-navy/10 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  <figure className="relative overflow-hidden">
                    <img
                      src="/lovable-uploads/eff3a903-9511-4c6f-809d-9097a392dc8b.png"
                      alt="Advertising poster design for AMOS VIATU MIX shopping centre"
                      className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <div className="w-10 h-10 bg-tech-orange flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </div>
                    </div>
                  </figure>
                  <div className="p-4 relative z-10 bg-tech-navy">
                    <div className="inline-flex items-center gap-2 px-2 py-1 bg-tech-orange/20 border border-tech-orange mb-2">
                      <div className="w-1.5 h-1.5 bg-tech-orange rounded-full animate-pulse"></div>
                      <span className="text-xs font-medium text-tech-orange">Retail</span>
                    </div>
                    <h4 className="text-lg font-bold mb-2 text-white group-hover:text-tech-orange transition-colors font-poppins">AMOS Viatu Mix</h4>
                    <p className="text-white/70 text-sm font-nunito">Modern shopping centre promotional design with vibrant aesthetics.</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setLightbox({ src: "/lovable-uploads/4593acf3-d981-4fba-85fe-5ce88add0188.png", title: "Migo Migo Store" })}
                  className="group relative overflow-hidden bg-card border-2 border-tech-navy hover:border-tech-orange transition-all duration-500 hover:shadow-2xl cursor-pointer"
                >
                  <div className="absolute inset-0 bg-tech-navy/10 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  <figure className="relative overflow-hidden">
                    <img
                      src="/lovable-uploads/4593acf3-d981-4fba-85fe-5ce88add0188.png"
                      alt="Advertising poster design for Migo Migo Store - food staples and cooking oil"
                      className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <div className="w-10 h-10 bg-tech-orange flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </div>
                    </div>
                  </figure>
                  <div className="p-4 relative z-10 bg-tech-navy">
                    <div className="inline-flex items-center gap-2 px-2 py-1 bg-tech-orange/20 border border-tech-orange mb-2">
                      <div className="w-1.5 h-1.5 bg-tech-orange rounded-full animate-pulse"></div>
                      <span className="text-xs font-medium text-tech-orange">Food & Staples</span>
                    </div>
                    <h4 className="text-lg font-bold mb-2 text-white group-hover:text-tech-orange transition-colors font-poppins">Migo Migo Store</h4>
                    <p className="text-white/70 text-sm font-nunito">Eye-catching retail poster for essential cooking supplies and staples.</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setLightbox({ src: "/lovable-uploads/693031cd-d905-405f-826c-ad4a168e2a3f.png", title: "SP Bei Kitonga" })}
                  className="group relative overflow-hidden bg-card border-2 border-tech-navy hover:border-tech-orange transition-all duration-500 hover:shadow-2xl cursor-pointer"
                >
                  <div className="absolute inset-0 bg-tech-navy/10 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  <figure className="relative overflow-hidden">
                    <img
                      src="/lovable-uploads/693031cd-d905-405f-826c-ad4a168e2a3f.png"
                      alt="Advertising poster design for SP Bei Kitonga - apparel, shoes and accessories"
                      className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <div className="w-10 h-10 bg-tech-orange flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </div>
                    </div>
                  </figure>
                  <div className="p-4 relative z-10 bg-tech-navy">
                    <div className="inline-flex items-center gap-2 px-2 py-1 bg-tech-orange/20 border border-tech-orange mb-2">
                      <div className="w-1.5 h-1.5 bg-tech-orange rounded-full animate-pulse"></div>
                      <span className="text-xs font-medium text-tech-orange">Fashion</span>
                    </div>
                    <h4 className="text-lg font-bold mb-2 text-white group-hover:text-tech-orange transition-colors font-poppins">SP Bei Kitonga</h4>
                    <p className="text-white/70 text-sm font-nunito">Stylish fashion and accessories promotional design with bold typography.</p>
                  </div>
                </button>

                <div className="relative overflow-hidden bg-gradient-to-br from-tech-navy/60 to-tech-navy/30 border-2 border-tech-orange/30 p-6 text-center group hover:border-tech-orange transition-all duration-300">
                  <div className="absolute inset-0 bg-tech-navy/20 opacity-50"></div>
                  <div className="relative z-10">
                    <div className="w-12 h-12 mx-auto mb-3 bg-tech-orange/20 flex items-center justify-center">
                      <svg className="w-6 h-6 text-tech-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    </div>
                    <h4 className="text-lg font-bold mb-2 text-white font-poppins">More Designs</h4>
                    <p className="text-white/60 text-sm font-nunito">Creative portfolio expanding</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      <Dialog open={!!lightbox} onOpenChange={(open) => !open && setLightbox(null)}>
        <DialogContent className="max-w-3xl bg-transparent border border-border/50">
          <figure className="w-full">
            {lightbox && (
              <img src={lightbox.src} alt={lightbox.title} className="w-full h-auto object-contain" />
            )}
          </figure>
        </DialogContent>
      </Dialog>
      <SubpageFooter />
    </div>
  );
};

export default MyProjects;