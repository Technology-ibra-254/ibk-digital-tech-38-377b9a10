import Navigation from "@/components/Navigation";
import { useState } from "react";
import SubpageFooter from "@/components/SubpageFooter";
import { Code, Globe, ExternalLink, ArrowLeft, Grid3x3, Camera, ShoppingCart, GraduationCap, Search, Palette, FileText, CreditCard, Megaphone } from "lucide-react";
import OpeningAnimation from "@/components/OpeningAnimation";
import { useNavigate } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Card } from "@/components/ui/card";


const MyProjects = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'web' | 'graphics'>('all');
  const [activeCard, setActiveCard] = useState<string | null>(null);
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
      <Navigation />
      
      {/* Hero Section with Background Image */}
      <section className="pt-16 pb-8 relative overflow-hidden min-h-[420px] md:min-h-[480px]">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/lovable-uploads/workspace-hero.jpg)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10 flex flex-col h-full justify-between">
          {/* Back Button */}
          <button 
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-white/80 hover:text-tech-yellow transition-colors mb-6 font-poppins group w-fit"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span className="text-sm">Back to Home</span>
          </button>
          
          {/* Hero Content */}
          <div className="text-center max-w-3xl mx-auto py-8">
            <span className="inline-block px-4 py-1.5 bg-tech-yellow/20 border border-tech-yellow/40 text-tech-yellow text-sm font-medium mb-4 backdrop-blur-sm">
              Portfolio Showcase
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-white font-poppins leading-tight">
              My Creative <span className="text-tech-yellow">Works</span>
            </h1>
            <p className="text-base md:text-lg text-white/70 leading-relaxed font-nunito max-w-xl mx-auto">
              A curated collection of web solutions and creative designs crafted with passion and precision
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 max-w-2xl mx-auto pb-4">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id as any)}
                  className={`inline-flex items-center gap-2 px-4 md:px-6 py-2.5 md:py-3 text-sm md:text-base font-semibold transition-all duration-300 rounded-full ${
                    isActive
                      ? 'bg-tech-yellow text-tech-navy shadow-lg shadow-tech-yellow/30'
                      : 'bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm border border-white/20'
                  }`}
                >
                  <Icon className={`w-4 h-4 md:w-5 md:h-5 ${isActive ? '' : 'opacity-70'}`} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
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
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* LECQAY VENTURES */}
                <Card 
                  className="group relative overflow-hidden border-2 border-tech-navy/20 hover:border-tech-yellow hover:shadow-2xl transition-all duration-500 scroll-reveal-left rounded-none cursor-pointer"
                  onClick={() => setActiveCard(activeCard === 'lecqay' ? null : 'lecqay')}
                >
                  <div className="relative h-80 overflow-hidden">
                    <img
                      src="/lovable-uploads/lecqay-construction-new.jpg"
                      alt="LECQAY VENTURES - Construction & Engineering company website"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    {activeCard === 'lecqay' && (
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/60 animate-fade-in"></div>
                    )}
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-tech-yellow text-tech-navy text-xs font-bold uppercase tracking-wider shadow-lg">
                        <Globe className="w-4 h-4" />
                        Construction
                      </span>
                    </div>
                    <div className={`absolute bottom-0 left-0 right-0 p-6 transform transition-all duration-500 ${activeCard === 'lecqay' ? 'translate-y-0' : 'translate-y-4 group-hover:translate-y-0'}`}>
                      <h3 className="text-3xl font-bold text-white mb-3 font-poppins">
                        LECQAY VENTURES
                      </h3>
                      <p className={`text-white/90 text-base leading-relaxed mb-4 font-nunito transition-opacity duration-500 delay-100 ${activeCard === 'lecqay' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                        Professional construction & engineering company website showcasing services, projects, and expertise in design and power engineering.
                      </p>
                      <div className={`flex flex-wrap gap-2 mb-4 transition-opacity duration-500 delay-200 ${activeCard === 'lecqay' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">React</span>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">Responsive</span>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">SEO</span>
                      </div>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleProjectLink('https://lecqayventures.netlify.app/');
                        }}
                        className={`inline-flex items-center gap-2 bg-tech-yellow text-tech-navy px-6 py-3 font-bold hover:bg-tech-yellow/90 transition-all group/btn shadow-lg duration-500 delay-300 ${activeCard === 'lecqay' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                      >
                        <span>View Live Project</span>
                        <ExternalLink className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </Card>

                {/* YB PRINTING SOLUTIONS */}
                <Card 
                  className="group relative overflow-hidden border-2 border-tech-navy/20 hover:border-tech-yellow hover:shadow-2xl transition-all duration-500 scroll-reveal-right rounded-none cursor-pointer"
                  onClick={() => setActiveCard(activeCard === 'yb' ? null : 'yb')}
                >
                  <div className="relative h-80 overflow-hidden">
                    <img
                      src="/lovable-uploads/yb-printing-latest.jpg"
                      alt="YB PRINTING SOLUTIONS - Commercial printing and branding website"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    {activeCard === 'yb' && (
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/60 animate-fade-in"></div>
                    )}
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-tech-red text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                        <ShoppingCart className="w-4 h-4" />
                        E-Commerce
                      </span>
                    </div>
                    <div className={`absolute bottom-0 left-0 right-0 p-6 transform transition-all duration-500 ${activeCard === 'yb' ? 'translate-y-0' : 'translate-y-4 group-hover:translate-y-0'}`}>
                      <h3 className="text-3xl font-bold text-white mb-3 font-poppins">
                        YB PRINTING SOLUTIONS
                      </h3>
                      <p className={`text-white/90 text-base leading-relaxed mb-4 font-nunito transition-opacity duration-500 delay-100 ${activeCard === 'yb' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                        Dynamic printing and branding platform featuring product catalogs, custom orders, and integrated payment systems.
                      </p>
                      <div className={`flex flex-wrap gap-2 mb-4 transition-opacity duration-500 delay-200 ${activeCard === 'yb' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">TypeScript</span>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">E-commerce</span>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">Modern UI</span>
                      </div>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleProjectLink('https://ybprintingsolutions.netlify.app/');
                        }}
                        className={`inline-flex items-center gap-2 bg-tech-yellow text-tech-navy px-6 py-3 font-bold hover:bg-tech-yellow/90 transition-all group/btn shadow-lg duration-500 delay-300 ${activeCard === 'yb' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                      >
                        <span>View Live Project</span>
                        <ExternalLink className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </Card>

                {/* POKOLOKO PHOTOGRAPHY */}
                <Card 
                  className="group relative overflow-hidden border-2 border-tech-navy/20 hover:border-tech-yellow hover:shadow-2xl transition-all duration-500 scroll-reveal-left rounded-none cursor-pointer"
                  onClick={() => setActiveCard(activeCard === 'pokoloko' ? null : 'pokoloko')}
                >
                  <div className="relative h-80 overflow-hidden">
                    <img
                      src="/lovable-uploads/pokoloko-photography-new.jpg"
                      alt="Pokoloko Photography portfolio website"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    {activeCard === 'pokoloko' && (
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/60 animate-fade-in"></div>
                    )}
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-purple-600 text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                        <Camera className="w-4 h-4" />
                        Photography
                      </span>
                    </div>
                    <div className={`absolute bottom-0 left-0 right-0 p-6 transform transition-all duration-500 ${activeCard === 'pokoloko' ? 'translate-y-0' : 'translate-y-4 group-hover:translate-y-0'}`}>
                      <h3 className="text-3xl font-bold text-white mb-3 font-poppins">
                        Pokoloko Photography
                      </h3>
                      <p className={`text-white/90 text-base leading-relaxed mb-4 font-nunito transition-opacity duration-500 delay-100 ${activeCard === 'pokoloko' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                        Professional photography portfolio showcasing portraits, couples, weddings, and events with elegant gallery layouts.
                      </p>
                      <div className={`flex flex-wrap gap-2 mb-4 transition-opacity duration-500 delay-200 ${activeCard === 'pokoloko' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">React</span>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">Gallery</span>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">Portfolio</span>
                      </div>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleProjectLink('https://pokolokophotography.netlify.app/');
                        }}
                        className={`inline-flex items-center gap-2 bg-tech-yellow text-tech-navy px-6 py-3 font-bold hover:bg-tech-yellow/90 transition-all group/btn shadow-lg duration-500 delay-300 ${activeCard === 'pokoloko' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                      >
                        <span>View Live Project</span>
                        <ExternalLink className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </Card>

                {/* KIREWE HYBRID SENIOR SCHOOL */}
                <Card 
                  className="group relative overflow-hidden border-2 border-tech-navy/20 hover:border-tech-yellow hover:shadow-2xl transition-all duration-500 scroll-reveal-right rounded-none cursor-pointer"
                  onClick={() => setActiveCard(activeCard === 'kirewe' ? null : 'kirewe')}
                >
                  <div className="relative h-80 overflow-hidden">
                    <img
                      src="/lovable-uploads/9f243561-9cd1-4491-b0e8-a708161f04f4.png"
                      alt="Kirewe Hybrid Senior School website"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    {activeCard === 'kirewe' && (
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/60 animate-fade-in"></div>
                    )}
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-green-600 text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                        <GraduationCap className="w-4 h-4" />
                        Education
                      </span>
                    </div>
                    <div className={`absolute bottom-0 left-0 right-0 p-6 transform transition-all duration-500 ${activeCard === 'kirewe' ? 'translate-y-0' : 'translate-y-4 group-hover:translate-y-0'}`}>
                      <h3 className="text-3xl font-bold text-white mb-3 font-poppins">
                        Kirewe Hybrid Senior School
                      </h3>
                      <p className={`text-white/90 text-base leading-relaxed mb-4 font-nunito transition-opacity duration-500 delay-100 ${activeCard === 'kirewe' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                        Comprehensive school management platform with student portals, academic resources, and parent communication tools.
                      </p>
                      <div className={`flex flex-wrap gap-2 mb-4 transition-opacity duration-500 delay-200 ${activeCard === 'kirewe' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">React</span>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">Education</span>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">CMS</span>
                      </div>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleProjectLink('https://kirewesecondaryschool.netlify.app/');
                        }}
                        className={`inline-flex items-center gap-2 bg-tech-yellow text-tech-navy px-6 py-3 font-bold hover:bg-tech-yellow/90 transition-all group/btn shadow-lg duration-500 delay-300 ${activeCard === 'kirewe' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                      >
                        <span>View Live Project</span>
                        <ExternalLink className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </Card>

                {/* IBSEARCHAI */}
                <Card 
                  className="group relative overflow-hidden border-2 border-tech-navy/20 hover:border-tech-yellow hover:shadow-2xl transition-all duration-500 scroll-reveal-left rounded-none cursor-pointer"
                  onClick={() => setActiveCard(activeCard === 'ibsearch' ? null : 'ibsearch')}
                >
                  <div className="relative h-80 overflow-hidden">
                    <img
                      src="/lovable-uploads/ibsearchai-logo.png"
                      alt="IBsearchAI - AI-powered search platform"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    {activeCard === 'ibsearch' && (
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/60 animate-fade-in"></div>
                    )}
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                        <Search className="w-4 h-4" />
                        AI Search
                      </span>
                    </div>
                    <div className={`absolute bottom-0 left-0 right-0 p-6 transform transition-all duration-500 ${activeCard === 'ibsearch' ? 'translate-y-0' : 'translate-y-4 group-hover:translate-y-0'}`}>
                      <h3 className="text-3xl font-bold text-white mb-3 font-poppins">
                        IBsearchAI
                      </h3>
                      <p className={`text-white/90 text-base leading-relaxed mb-4 font-nunito transition-opacity duration-500 delay-100 ${activeCard === 'ibsearch' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                        AI-powered search platform delivering intelligent search results and insights using advanced artificial intelligence technology.
                      </p>
                      <div className={`flex flex-wrap gap-2 mb-4 transition-opacity duration-500 delay-200 ${activeCard === 'ibsearch' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">AI</span>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">Search</span>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">React</span>
                      </div>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleProjectLink('https://ibsearchai.vercel.app');
                        }}
                        className={`inline-flex items-center gap-2 bg-tech-yellow text-tech-navy px-6 py-3 font-bold hover:bg-tech-yellow/90 transition-all group/btn shadow-lg duration-500 delay-300 ${activeCard === 'ibsearch' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                      >
                        <span>View Live Project</span>
                        <ExternalLink className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </Card>

                {/* IBLOOKS PHOTO EDITOR */}
                <Card 
                  className="group relative overflow-hidden border-2 border-tech-navy/20 hover:border-tech-yellow hover:shadow-2xl transition-all duration-500 scroll-reveal-right rounded-none cursor-pointer"
                  onClick={() => setActiveCard(activeCard === 'iblooks' ? null : 'iblooks')}
                >
                  <div className="relative h-80 overflow-hidden">
                    <img
                      src="/lovable-uploads/iblooks-photo-editor.jpg"
                      alt="IBlooks Photo Editor - AI-powered photo editing application"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    {activeCard === 'iblooks' && (
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/60 animate-fade-in"></div>
                    )}
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                        <Camera className="w-4 h-4" />
                        Photo Editor
                      </span>
                    </div>
                    <div className={`absolute bottom-0 left-0 right-0 p-6 transform transition-all duration-500 ${activeCard === 'iblooks' ? 'translate-y-0' : 'translate-y-4 group-hover:translate-y-0'}`}>
                      <h3 className="text-3xl font-bold text-white mb-3 font-poppins">
                        IBlooks Photo Editor
                      </h3>
                      <p className={`text-white/90 text-base leading-relaxed mb-4 font-nunito transition-opacity duration-500 delay-100 ${activeCard === 'iblooks' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                        Advanced photo editing application with AI-powered tools for image enhancement, filters, effects, and professional-grade editing capabilities.
                      </p>
                      <div className={`flex flex-wrap gap-2 mb-4 transition-opacity duration-500 delay-200 ${activeCard === 'iblooks' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">React</span>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">AI</span>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">Photo Editing</span>
                      </div>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleProjectLink('https://iblooksphotoeditor.vercel.app/');
                        }}
                        className={`inline-flex items-center gap-2 bg-tech-yellow text-tech-navy px-6 py-3 font-bold hover:bg-tech-yellow/90 transition-all group/btn shadow-lg duration-500 delay-300 ${activeCard === 'iblooks' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                      >
                        <span>View Live Project</span>
                        <ExternalLink className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </Card>

                {/* COAST CONNECT */}
                <Card 
                  className="group relative overflow-hidden border-2 border-tech-navy/20 hover:border-tech-yellow hover:shadow-2xl transition-all duration-500 scroll-reveal-left rounded-none cursor-pointer"
                  onClick={() => setActiveCard(activeCard === 'coastconnect' ? null : 'coastconnect')}
                >
                  <div className="relative h-80 overflow-hidden">
                    <img
                      src="/lovable-uploads/coast-connect-project.jpg"
                      alt="Coast Connect - Business connectivity platform"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    {activeCard === 'coastconnect' && (
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/60 animate-fade-in"></div>
                    )}
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-tech-navy text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                        <Globe className="w-4 h-4" />
                        Business
                      </span>
                    </div>
                    <div className={`absolute bottom-0 left-0 right-0 p-6 transform transition-all duration-500 ${activeCard === 'coastconnect' ? 'translate-y-0' : 'translate-y-4 group-hover:translate-y-0'}`}>
                      <h3 className="text-3xl font-bold text-white mb-3 font-poppins">
                        Coast Connect
                      </h3>
                      <p className={`text-white/90 text-base leading-relaxed mb-4 font-nunito transition-opacity duration-500 delay-100 ${activeCard === 'coastconnect' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                        Professional business connectivity platform designed to streamline communication and collaboration.
                      </p>
                      <div className={`flex flex-wrap gap-2 mb-4 transition-opacity duration-500 delay-200 ${activeCard === 'coastconnect' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">React</span>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">TypeScript</span>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">Business</span>
                      </div>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          // Link to be added later
                        }}
                        className={`inline-flex items-center gap-2 bg-tech-yellow/50 text-tech-navy px-6 py-3 font-bold cursor-not-allowed transition-all group/btn shadow-lg duration-500 delay-300 ${activeCard === 'coastconnect' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                      >
                        <span>Coming Soon</span>
                        <ExternalLink className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </Card>

                {/* iCUBE GAME */}
                <Card 
                  className="group relative overflow-hidden border-2 border-tech-navy/20 hover:border-tech-yellow hover:shadow-2xl transition-all duration-500 scroll-reveal-right rounded-none cursor-pointer"
                  onClick={() => setActiveCard(activeCard === 'icube' ? null : 'icube')}
                >
                  <div className="relative h-80 overflow-hidden">
                    <img
                      src="/lovable-uploads/icube-game-project.jpg"
                      alt="iCUBE - Interactive puzzle game"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    {activeCard === 'icube' && (
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/60 animate-fade-in"></div>
                    )}
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-cyan-600 text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                        <Code className="w-4 h-4" />
                        Game
                      </span>
                    </div>
                    <div className={`absolute bottom-0 left-0 right-0 p-6 transform transition-all duration-500 ${activeCard === 'icube' ? 'translate-y-0' : 'translate-y-4 group-hover:translate-y-0'}`}>
                      <h3 className="text-3xl font-bold text-white mb-3 font-poppins">
                        iCUBE
                      </h3>
                      <p className={`text-white/90 text-base leading-relaxed mb-4 font-nunito transition-opacity duration-500 delay-100 ${activeCard === 'icube' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                        Interactive 3D puzzle game with engaging mechanics and stunning visuals for an immersive gaming experience.
                      </p>
                      <div className={`flex flex-wrap gap-2 mb-4 transition-opacity duration-500 delay-200 ${activeCard === 'icube' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">React</span>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">Game</span>
                        <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold">Interactive</span>
                      </div>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          // Link to be added later
                        }}
                        className={`inline-flex items-center gap-2 bg-tech-yellow/50 text-tech-navy px-6 py-3 font-bold cursor-not-allowed transition-all group/btn shadow-lg duration-500 delay-300 ${activeCard === 'icube' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                      >
                        <span>Coming Soon</span>
                        <ExternalLink className="w-5 h-5" />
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
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600/10 border border-purple-600/30 mb-4">
                  <Palette className="w-4 h-4 text-purple-600" />
                  <span className="text-sm font-medium text-purple-600">Graphics Design</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-3 font-poppins">
                  Creative <span className="text-purple-600">Designs</span>
                </h2>
                <p className="text-foreground/60 text-lg max-w-2xl mx-auto">Eye-catching visual designs for businesses, brands, and personal use</p>
              </div>

              {/* Business Posters & Flyers */}
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-6 scroll-reveal">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-tech-navy/30 to-transparent"></div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-tech-navy/5 border border-tech-navy/20">
                    <Megaphone className="w-4 h-4 text-tech-navy" />
                    <span className="text-sm font-medium text-tech-navy">Business Posters & Flyers</span>
                  </div>
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-tech-navy/30 to-transparent"></div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* SP Bei Kitonga */}
                  <Card className="group relative overflow-hidden border-2 border-tech-navy/20 hover:border-purple-600 hover:shadow-2xl transition-all duration-500 scroll-reveal-left rounded-none">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src="/lovable-uploads/sp-bei-kitonga-poster.jpg"
                        alt="SP Bei Kitonga - Retail Store Poster"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                          Retail
                        </span>
                      </div>
                    </div>
                    <div className="p-4 bg-background">
                      <h3 className="text-lg font-bold text-foreground mb-2 font-poppins">SP Bei Kitonga</h3>
                      <p className="text-foreground/60 text-sm">Promotional poster for clothing, shoes & accessories retail store</p>
                    </div>
                  </Card>

                  {/* Migo Migo Store */}
                  <Card className="group relative overflow-hidden border-2 border-tech-navy/20 hover:border-purple-600 hover:shadow-2xl transition-all duration-500 scroll-reveal rounded-none">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src="/lovable-uploads/migo-migo-store-poster.jpg"
                        alt="Migo Migo Store - Food Store Poster"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-yellow-600 text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                          Food Store
                        </span>
                      </div>
                    </div>
                    <div className="p-4 bg-background">
                      <h3 className="text-lg font-bold text-foreground mb-2 font-poppins">Migo Migo Store</h3>
                      <p className="text-foreground/60 text-sm">Business poster for wholesale & retail food products store</p>
                    </div>
                  </Card>

                  {/* Amos Viatu Mix */}
                  <Card className="group relative overflow-hidden border-2 border-tech-navy/20 hover:border-purple-600 hover:shadow-2xl transition-all duration-500 scroll-reveal-right rounded-none">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src="/lovable-uploads/amos-viatu-mix-poster.jpg"
                        alt="Amos Viatu Mix Shopping Centre Poster"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-700 text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                          Shopping
                        </span>
                      </div>
                    </div>
                    <div className="p-4 bg-background">
                      <h3 className="text-lg font-bold text-foreground mb-2 font-poppins">Amos Viatu Mix</h3>
                      <p className="text-foreground/60 text-sm">Promotional flyer for shopping centre with shoes, bags & clothing</p>
                    </div>
                  </Card>

                  {/* Nail Glam */}
                  <Card className="group relative overflow-hidden border-2 border-tech-navy/20 hover:border-purple-600 hover:shadow-2xl transition-all duration-500 scroll-reveal-left rounded-none">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src="/lovable-uploads/nail-glam-poster.png"
                        alt="Nail Glam - Chiza Beauty Palace Poster"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-pink-600 text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                          Beauty
                        </span>
                      </div>
                    </div>
                    <div className="p-4 bg-background">
                      <h3 className="text-lg font-bold text-foreground mb-2 font-poppins">Nail Glam - Chiza Beauty Palace</h3>
                      <p className="text-foreground/60 text-sm">Beauty salon promotional poster for nails and glam services</p>
                    </div>
                  </Card>

                  {/* IBK Digital Tech Promo */}
                  <Card className="group relative overflow-hidden border-2 border-tech-navy/20 hover:border-purple-600 hover:shadow-2xl transition-all duration-500 scroll-reveal rounded-none">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src="/lovable-uploads/ibk-web-promo-poster.jpg"
                        alt="IBK Digital Tech Web Development Promo"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-tech-navy text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                          Tech
                        </span>
                      </div>
                    </div>
                    <div className="p-4 bg-background">
                      <h3 className="text-lg font-bold text-foreground mb-2 font-poppins">IBK Digital Tech</h3>
                      <p className="text-foreground/60 text-sm">Promotional poster for web development services</p>
                    </div>
                  </Card>

                  {/* Mimmor Nail & Spa */}
                  <Card className="group relative overflow-hidden border-2 border-tech-navy/20 hover:border-purple-600 hover:shadow-2xl transition-all duration-500 scroll-reveal-right rounded-none">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src="/lovable-uploads/mimmor-nail-spa-poster.jpg"
                        alt="Mimmor Nail & Spa Services Poster"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-pink-600 text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                          Beauty
                        </span>
                      </div>
                    </div>
                    <div className="p-4 bg-background">
                      <h3 className="text-lg font-bold text-foreground mb-2 font-poppins">Mimmor Nail & Spa</h3>
                      <p className="text-foreground/60 text-sm">Beauty salon poster showcasing nail services and spa treatments</p>
                    </div>
                  </Card>

                  {/* Psalms Chicken Menu */}
                  <Card className="group relative overflow-hidden border-2 border-tech-navy/20 hover:border-purple-600 hover:shadow-2xl transition-all duration-500 scroll-reveal-left rounded-none">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src="/lovable-uploads/psalms-chicken-menu-poster.jpg"
                        alt="Psalms Chicken & Snacks Center Menu Poster"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-yellow-600 text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                          Restaurant
                        </span>
                      </div>
                    </div>
                    <div className="p-4 bg-background">
                      <h3 className="text-lg font-bold text-foreground mb-2 font-poppins">Psalms Chicken & Snacks</h3>
                      <p className="text-foreground/60 text-sm">Menu poster featuring chicken, chips, bhajia and snacks</p>
                    </div>
                  </Card>

                  {/* Psalms Chicken Promo */}
                  <Card className="group relative overflow-hidden border-2 border-tech-navy/20 hover:border-purple-600 hover:shadow-2xl transition-all duration-500 scroll-reveal rounded-none">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src="/lovable-uploads/psalms-chicken-promo-poster.jpg"
                        alt="Psalms Chicken & Snacks Center Promotional Poster"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-orange-600 text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                          Restaurant
                        </span>
                      </div>
                    </div>
                    <div className="p-4 bg-background">
                      <h3 className="text-lg font-bold text-foreground mb-2 font-poppins">Psalms Chicken Promo</h3>
                      <p className="text-foreground/60 text-sm">Promotional poster for fresh & delicious food offerings</p>
                    </div>
                  </Card>
                </div>
              </div>

              {/* Resume/CV Designs */}
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-6 scroll-reveal">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-tech-navy/30 to-transparent"></div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-tech-navy/5 border border-tech-navy/20">
                    <FileText className="w-4 h-4 text-tech-navy" />
                    <span className="text-sm font-medium text-tech-navy">Resume / CV Designs</span>
                  </div>
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-tech-navy/30 to-transparent"></div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* CV Template Malau */}
                  <Card className="group relative overflow-hidden border-2 border-tech-navy/20 hover:border-purple-600 hover:shadow-2xl transition-all duration-500 scroll-reveal-left rounded-none">
                    <div className="relative aspect-[3/4] overflow-hidden">
                      <img
                        src="/lovable-uploads/cv-template-malau.png"
                        alt="CV Template - Malau N Malau"
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-tech-navy text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                          Professional
                        </span>
                      </div>
                    </div>
                    <div className="p-4 bg-background">
                      <h3 className="text-lg font-bold text-foreground mb-2 font-poppins">Professional CV Template</h3>
                      <p className="text-foreground/60 text-sm">Clean, professional curriculum vitae design for job seekers</p>
                    </div>
                  </Card>

                  {/* CV Malau Interior Designer */}
                  <Card className="group relative overflow-hidden border-2 border-tech-navy/20 hover:border-purple-600 hover:shadow-2xl transition-all duration-500 scroll-reveal rounded-none">
                    <div className="relative aspect-[3/4] overflow-hidden">
                      <img
                        src="/lovable-uploads/cv-malau-interior-designer.png"
                        alt="CV - Malau Malau Interior Designer"
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-yellow-600 text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                          Creative
                        </span>
                      </div>
                    </div>
                    <div className="p-4 bg-background">
                      <h3 className="text-lg font-bold text-foreground mb-2 font-poppins">Interior Designer Resume</h3>
                      <p className="text-foreground/60 text-sm">Modern creative resume design for interior design professionals</p>
                    </div>
                  </Card>

                  {/* K.Ibrahim Resume */}
                  <Card className="group relative overflow-hidden border-2 border-tech-navy/20 hover:border-purple-600 hover:shadow-2xl transition-all duration-500 scroll-reveal-right rounded-none">
                    <div className="relative aspect-[3/4] overflow-hidden">
                      <img
                        src="/lovable-uploads/cv-kibrahim-designer.png"
                        alt="K.Ibrahim - Website Developer & Graphic Designer Resume"
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-tech-red text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                          Designer
                        </span>
                      </div>
                    </div>
                    <div className="p-4 bg-background">
                      <h3 className="text-lg font-bold text-foreground mb-2 font-poppins">Developer Resume Design</h3>
                      <p className="text-foreground/60 text-sm">Modern resume for web developers and graphic designers</p>
                    </div>
                  </Card>
                </div>
              </div>

              {/* Business Cards */}
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-6 scroll-reveal">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-tech-navy/30 to-transparent"></div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-tech-navy/5 border border-tech-navy/20">
                    <CreditCard className="w-4 h-4 text-tech-navy" />
                    <span className="text-sm font-medium text-tech-navy">Business Cards</span>
                  </div>
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-tech-navy/30 to-transparent"></div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Jupiter Technologies */}
                  <Card className="group relative overflow-hidden border-2 border-tech-navy/20 hover:border-purple-600 hover:shadow-2xl transition-all duration-500 scroll-reveal-left rounded-none">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src="/lovable-uploads/jupiter-technologies-card.jpg"
                        alt="Jupiter Technologies Business Card"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                          Tech
                        </span>
                      </div>
                    </div>
                    <div className="p-4 bg-background">
                      <h3 className="text-lg font-bold text-foreground mb-2 font-poppins">Jupiter Technologies</h3>
                      <p className="text-foreground/60 text-sm">Professional business card for IT services and computer repair company</p>
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          )}

          {/* Projects Under Development Section */}
          <div className="mt-20 scroll-reveal">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-tech-yellow/10 border border-tech-yellow/30 mb-4 animate-pulse">
                <Code className="w-4 h-4 text-tech-yellow" />
                <span className="text-sm font-medium text-tech-yellow">In Development</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-3 font-poppins">
                More <span className="text-tech-yellow">Coming Soon</span>
              </h2>
              <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
                Exciting new projects are currently under development and will be launched soon
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((index) => (
                <Card 
                  key={index}
                  className="group relative overflow-hidden border-2 border-dashed border-tech-yellow/30 hover:border-tech-yellow/50 transition-all duration-500 rounded-none bg-gradient-to-br from-tech-navy/5 to-transparent"
                >
                  <div className="relative h-64 overflow-hidden bg-tech-navy/10 flex items-center justify-center">
                    <div className="text-center p-6 space-y-4">
                      <div className="w-16 h-16 mx-auto rounded-full bg-tech-yellow/20 flex items-center justify-center animate-pulse">
                        <Code className="w-8 h-8 text-tech-yellow" />
                      </div>
                      <div className="space-y-2">
                        <div className="h-4 bg-tech-navy/20 rounded mx-auto w-3/4 animate-pulse"></div>
                        <div className="h-3 bg-tech-navy/10 rounded mx-auto w-full animate-pulse delay-100"></div>
                        <div className="h-3 bg-tech-navy/10 rounded mx-auto w-5/6 animate-pulse delay-200"></div>
                      </div>
                      <div className="flex justify-center gap-2 pt-2">
                        <div className="h-6 w-16 bg-tech-navy/20 rounded animate-pulse"></div>
                        <div className="h-6 w-20 bg-tech-navy/20 rounded animate-pulse delay-100"></div>
                        <div className="h-6 w-14 bg-tech-navy/20 rounded animate-pulse delay-200"></div>
                      </div>
                    </div>
                    <div className="absolute inset-0 border-2 border-tech-yellow/20 m-4 pointer-events-none"></div>
                  </div>
                  <div className="p-6 text-center">
                    <p className="text-tech-navy/60 text-sm font-medium">
                      Project #{index} - Under Development
                    </p>
                  </div>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <p className="text-foreground/50 text-sm">
                Stay tuned for more innovative solutions and digital experiences
              </p>
            </div>
          </div>

        </div>
      </main>


      <SubpageFooter />
    </div>
  );
};

export default MyProjects;
