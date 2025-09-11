import Navigation from "@/components/Navigation";
import CategoryTabs from "@/components/CategoryTabs";
import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import SubpageFooter from "@/components/SubpageFooter";
import lecqayVenturesPreview from "/lovable-uploads/add86777-1930-4013-858d-ab12157067d5.png";
import { Code, Palette, Zap, Layers, ShoppingCart, Camera, Database, Globe } from "lucide-react";
import OpeningAnimation from "@/components/OpeningAnimation";


const MyProjects = () => {
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);
  const [flippedCards, setFlippedCards] = useState<{[key: string]: boolean}>({});

  const toggleCard = (cardId: string) => {
    setFlippedCards(prev => ({
      ...prev,
      [cardId]: !prev[cardId]
    }));
  };

  const handleProjectLink = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-gray-500/5 relative overflow-hidden">
      <OpeningAnimation />
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-gray-400/20 to-gray-300/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-gray-300/20 to-gray-500/20 rounded-full blur-3xl" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-gray-500/30 to-gray-400/30 rounded-full blur-2xl" style={{ animationDelay: '2s' }}></div>
      </div>

      <Navigation />
      <CategoryTabs />
      
      <main className="pt-32 pb-20 relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 animate-fade-in">
            <div className="inline-block p-1 rounded-full bg-gradient-to-r from-gray-400 via-gray-300 to-gray-500 mb-6">
              <div className="bg-background rounded-full px-6 py-2">
                <span className="text-sm font-medium bg-gradient-to-r from-gray-600 to-gray-400 bg-clip-text text-transparent">
                  Portfolio Showcase
                </span>
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
              <span className="text-foreground">
                My Projects
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-foreground/70 max-w-3xl mx-auto leading-relaxed">
              Showcasing innovative digital solutions that transform ideas into reality across web development and visual design.
            </p>
            <div className="mt-8 flex justify-center">
              <div className="w-24 h-1 bg-gradient-to-r from-gray-600 to-gray-400 rounded-full"></div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Website Development Projects */}
            <div className="space-y-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-gray-400/10 to-gray-300/10 border border-gray-400/20">
                  <div className="w-2 h-2 bg-gradient-to-r from-gray-400 to-gray-300 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-foreground dark:text-blue-500">Web Development</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold">
                  <span className="text-foreground">
                    Website Development
                  </span>
                </h2>
                <p className="text-foreground/60 max-w-md mx-auto">Crafting digital experiences that drive business growth</p>
              </div>
              <div className="grid gap-8">
                {/* LECQAY VENTURES */}
                <div className="group relative rounded-2xl overflow-hidden bg-card border border-border hover:border-border/80 transition-all duration-500 shadow-3d-card hover:shadow-3d-card-hover hover:scale-[1.02]">
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-400/5 to-gray-300/5 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  
                  {/* Flip Container for Image */}
                  <div className="perspective-1000 relative">
                    <div 
                      className={`relative w-full h-56 transform-style-preserve-3d transition-transform duration-700 cursor-pointer ${
                        flippedCards['lecqay'] ? 'rotate-y-180' : ''
                      }`}
                      onClick={() => toggleCard('lecqay')}
                    >
                      {/* Front Side - Project Image */}
                      <figure className="absolute inset-0 backface-hidden overflow-hidden">
                        <img
                          src={lecqayVenturesPreview}
                          alt="LECQAY VENTURES - Building & Construction company website preview"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                          <div className="w-10 h-10 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center border border-border/50">
                            <svg className="w-5 h-5 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l5-5m0 0l-5-5m5 5H9" />
                            </svg>
                          </div>
                        </div>
                      </figure>
                      
                      {/* Back Side - Tools Information */}
                      <div className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-foreground/10 to-foreground/15 border border-foreground/20 flex flex-col justify-center items-center p-6">
                        <h4 className="text-lg font-bold text-foreground mb-4">Tools & Technologies</h4>
                        <div className="grid grid-cols-2 gap-3 w-full">
                          <div className="bg-background/50 backdrop-blur-sm rounded-lg p-2 text-center">
                            <Code className="text-orange-500 w-5 h-5 mx-auto mb-1" />
                            <span className="text-xs font-medium">HTML5</span>
                          </div>
                          <div className="bg-background/50 backdrop-blur-sm rounded-lg p-2 text-center">
                            <Palette className="text-foreground w-5 h-5 mx-auto mb-1" />
                            <span className="text-xs font-medium">CSS3</span>
                          </div>
                          <div className="bg-background/50 backdrop-blur-sm rounded-lg p-2 text-center">
                            <Zap className="text-yellow-500 w-5 h-5 mx-auto mb-1" />
                            <span className="text-xs font-medium">JavaScript</span>
                          </div>
                          <div className="bg-background/50 backdrop-blur-sm rounded-lg p-2 text-center">
                            <Layers className="text-cyan-500 w-5 h-5 mx-auto mb-1" />
                            <span className="text-xs font-medium">Tailwind</span>
                          </div>
                        </div>
                        <p className="text-xs text-center mt-3 text-foreground/70">Tap image again to flip back</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Card Content */}
                  <div className="p-6 relative z-10">
                    <div className="flex items-start justify-between mb-3">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-foreground/10 border border-foreground/20">
                        <div className="w-2 h-2 bg-foreground rounded-full animate-pulse"></div>
                        <span className="text-xs font-medium text-foreground dark:text-blue-500">Construction</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-foreground/80 transition-colors leading-tight">
                      LECQAY VENTURES
                    </h3>
                    <p className="text-foreground/70 text-sm leading-relaxed mb-4">
                      Professional construction and building services website showcasing project portfolio and expertise.
                    </p>
                    <button 
                      onClick={() => handleProjectLink('https://lecqayventures.netlify.app/')}
                      className="flex items-center text-foreground hover:text-foreground/80 transition-colors cursor-pointer"
                    >
                      <span className="text-sm font-medium">View Live Project</span>
                      <svg className="w-4 h-4 ml-2 transition-transform hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* YB PRINTING SOLUTIONS */}
                <div className="group relative rounded-2xl overflow-hidden bg-card border border-border hover:border-border/80 transition-all duration-500 shadow-3d-card hover:shadow-3d-card-hover hover:scale-[1.02]">
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-300/5 to-gray-400/5 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  
                  {/* Flip Container for Image */}
                  <div className="perspective-1000 relative">
                    <div 
                      className={`relative w-full h-56 transform-style-preserve-3d transition-transform duration-700 cursor-pointer ${
                        flippedCards['yb-printing'] ? 'rotate-y-180' : ''
                      }`}
                      onClick={() => toggleCard('yb-printing')}
                    >
                      {/* Front Side - Project Image */}
                      <figure className="absolute inset-0 backface-hidden overflow-hidden">
                        <img
                          src="/lovable-uploads/e93a1515-3154-42dd-a04f-08153f61ebb1.png"
                          alt="YB Printing Solutions online store preview - Website Development project"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                          <div className="w-10 h-10 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center border border-border/50">
                            <svg className="w-5 h-5 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l5-5m0 0l-5-5m5 5H9" />
                            </svg>
                          </div>
                        </div>
                      </figure>
                      
                      {/* Back Side - Tools Information */}
                      <div className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-foreground/10 to-foreground/15 border border-foreground/20 flex flex-col justify-center items-center p-6">
                        <h4 className="text-lg font-bold text-foreground mb-4">Tools & Technologies</h4>
                        <div className="grid grid-cols-2 gap-3 w-full">
                          <div className="bg-background/50 backdrop-blur-sm rounded-lg p-2 text-center">
                            <Code className="text-foreground w-5 h-5 mx-auto mb-1" />
                            <span className="text-xs font-medium">React</span>
                          </div>
                          <div className="bg-background/50 backdrop-blur-sm rounded-lg p-2 text-center">
                            <Layers className="text-cyan-500 w-5 h-5 mx-auto mb-1" />
                            <span className="text-xs font-medium">Tailwind</span>
                          </div>
                          <div className="bg-background/50 backdrop-blur-sm rounded-lg p-2 text-center">
                            <Zap className="text-yellow-500 w-5 h-5 mx-auto mb-1" />
                            <span className="text-xs font-medium">JavaScript</span>
                          </div>
                          <div className="bg-background/50 backdrop-blur-sm rounded-lg p-2 text-center">
                            <ShoppingCart className="text-green-500 w-5 h-5 mx-auto mb-1" />
                            <span className="text-xs font-medium">E-commerce</span>
                          </div>
                        </div>
                        <p className="text-xs text-center mt-3 text-foreground/70">Tap image again to flip back</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Card Content */}
                  <div className="p-6 relative z-10">
                    <div className="flex items-start justify-between mb-3">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-foreground/10 border border-foreground/20">
                        <div className="w-2 h-2 bg-foreground rounded-full animate-pulse"></div>
                        <span className="text-xs font-medium text-foreground dark:text-blue-500">E-commerce</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-foreground/80 transition-colors leading-tight">
                      YB Printing Solutions
                    </h3>
                    <p className="text-foreground/70 text-sm leading-relaxed mb-4">
                      E-commerce site offering custom printing services with modern UI/UX design.
                    </p>
                    <button 
                      onClick={() => handleProjectLink('https://ybprintingsolutions.netlify.app/')}
                      className="flex items-center text-foreground hover:text-foreground/80 transition-colors cursor-pointer"
                    >
                      <span className="text-sm font-medium">View Live Project</span>
                      <svg className="w-4 h-4 ml-2 transition-transform hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* POKOLOKO PHOTOGRAPHY */}
                <div className="group relative rounded-2xl overflow-hidden bg-card border border-border hover:border-border/80 transition-all duration-500 shadow-3d-card hover:shadow-3d-card-hover hover:scale-[1.02]">
                  <div className="absolute inset-0 bg-gradient-to-br from-foreground/5 to-foreground/10 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  
                  {/* Flip Container for Image */}
                  <div className="perspective-1000 relative">
                    <div 
                      className={`relative w-full h-56 transform-style-preserve-3d transition-transform duration-700 cursor-pointer ${
                        flippedCards['pokoloko'] ? 'rotate-y-180' : ''
                      }`}
                      onClick={() => toggleCard('pokoloko')}
                    >
                      {/* Front Side - Project Image */}
                      <figure className="absolute inset-0 backface-hidden overflow-hidden">
                        <img
                          src="/lovable-uploads/715425bb-eeb5-42ec-89e0-f30b6f5293a8.png"
                          alt="Pokoloko Photography portfolio website preview"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                          <div className="w-10 h-10 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center border border-border/50">
                            <svg className="w-5 h-5 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l5-5m0 0l-5-5m5 5H9" />
                            </svg>
                          </div>
                        </div>
                      </figure>
                      
                      {/* Back Side - Tools Information */}
                       <div className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-foreground/10 to-foreground/15 border border-foreground/20 flex flex-col justify-center items-center p-6">
                         <h4 className="text-lg font-bold text-foreground mb-4">Tools & Technologies</h4>
                        <div className="grid grid-cols-2 gap-3 w-full">
                          <div className="bg-background/50 backdrop-blur-sm rounded-lg p-2 text-center">
                            <Code className="text-orange-500 w-5 h-5 mx-auto mb-1" />
                            <span className="text-xs font-medium">HTML5</span>
                          </div>
                          <div className="bg-background/50 backdrop-blur-sm rounded-lg p-2 text-center">
                            <Palette className="text-foreground w-5 h-5 mx-auto mb-1" />
                            <span className="text-xs font-medium">CSS3</span>
                          </div>
                          <div className="bg-background/50 backdrop-blur-sm rounded-lg p-2 text-center">
                            <Zap className="text-yellow-500 w-5 h-5 mx-auto mb-1" />
                            <span className="text-xs font-medium">JavaScript</span>
                          </div>
                          <div className="bg-background/50 backdrop-blur-sm rounded-lg p-2 text-center">
                            <Camera className="text-purple-500 w-5 h-5 mx-auto mb-1" />
                            <span className="text-xs font-medium">Gallery</span>
                          </div>
                        </div>
                        <p className="text-xs text-center mt-3 text-foreground/70">Tap image again to flip back</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Card Content */}
                  <div className="p-6 relative z-10">
                    <div className="flex items-start justify-between mb-3">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-foreground/10 border border-foreground/20">
                        <div className="w-2 h-2 bg-foreground rounded-full animate-pulse"></div>
                        <span className="text-xs font-medium text-foreground dark:text-blue-500">Photography</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-foreground/70 transition-colors leading-tight">
                      Pokoloko Photography
                    </h3>
                    <p className="text-foreground/70 text-sm leading-relaxed mb-4">
                      Professional photography portfolio showcasing portraits, couples, weddings, and events.
                    </p>
                    <button 
                      onClick={() => handleProjectLink('https://pokolokophotography.netlify.app/')}
                      className="flex items-center text-foreground hover:text-foreground/70 transition-colors cursor-pointer"
                    >
                      <span className="text-sm font-medium">View Live Project</span>
                      <svg className="w-4 h-4 ml-2 transition-transform hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* KIREWE HYBRID SENIOR SCHOOL */}
                <div className="group relative rounded-2xl overflow-hidden bg-card border border-border hover:border-border/80 transition-all duration-500 shadow-3d-card hover:shadow-3d-card-hover hover:scale-[1.02]">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-400/5 to-blue-400/5 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  
                  {/* Flip Container for Image */}
                  <div className="perspective-1000 relative">
                    <div 
                      className={`relative w-full h-56 transform-style-preserve-3d transition-transform duration-700 cursor-pointer ${
                        flippedCards['kirewe'] ? 'rotate-y-180' : ''
                      }`}
                      onClick={() => toggleCard('kirewe')}
                    >
                      {/* Front Side - Project Image */}
                      <figure className="absolute inset-0 backface-hidden overflow-hidden">
                        <img
                          src="/lovable-uploads/9f243561-9cd1-4491-b0e8-a708161f04f4.png"
                          alt="Kirewe Hybrid Senior School website preview"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                          <div className="w-10 h-10 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center border border-border/50">
                            <svg className="w-5 h-5 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l5-5m0 0l-5-5m5 5H9" />
                            </svg>
                          </div>
                        </div>
                      </figure>
                      
                      {/* Back Side - Tools Information */}
                      <div className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-foreground/10 to-foreground/15 border border-foreground/20 flex flex-col justify-center items-center p-6">
                        <h4 className="text-lg font-bold text-foreground mb-4">Tools & Technologies</h4>
                        <div className="grid grid-cols-2 gap-3 w-full">
                          <div className="bg-background/50 backdrop-blur-sm rounded-lg p-2 text-center">
                            <Code className="text-blue-500 w-5 h-5 mx-auto mb-1" />
                            <span className="text-xs font-medium">React</span>
                          </div>
                          <div className="bg-background/50 backdrop-blur-sm rounded-lg p-2 text-center">
                            <Layers className="text-cyan-500 w-5 h-5 mx-auto mb-1" />
                            <span className="text-xs font-medium">Tailwind</span>
                          </div>
                          <div className="bg-background/50 backdrop-blur-sm rounded-lg p-2 text-center">
                            <Zap className="text-yellow-500 w-5 h-5 mx-auto mb-1" />
                            <span className="text-xs font-medium">JavaScript</span>
                          </div>
                          <div className="bg-background/50 backdrop-blur-sm rounded-lg p-2 text-center">
                            <Globe className="text-green-500 w-5 h-5 mx-auto mb-1" />
                            <span className="text-xs font-medium">Web</span>
                          </div>
                        </div>
                        <p className="text-xs text-center mt-3 text-foreground/70">Tap image again to flip back</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Card Content */}
                  <div className="p-6 relative z-10">
                    <div className="flex items-start justify-between mb-3">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-foreground/10 border border-foreground/20">
                        <div className="w-2 h-2 bg-foreground rounded-full animate-pulse"></div>
                        <span className="text-xs font-medium text-foreground dark:text-blue-500">Education</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-foreground/80 transition-colors leading-tight">
                      Kirewe Hybrid Senior School
                    </h3>
                    <p className="text-foreground/70 text-sm leading-relaxed mb-4">
                      Educational institution website showcasing academic programs, facilities, and student achievements.
                    </p>
                    <button 
                      onClick={() => handleProjectLink('https://kirewehybridseniorschool.netlify.app/')}
                      className="flex items-center text-foreground hover:text-foreground/80 transition-colors cursor-pointer"
                    >
                      <span className="text-sm font-medium">View Live Project</span>
                      <svg className="w-4 h-4 ml-2 transition-transform hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </button>
                  </div>
                </div>

                <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-background/60 to-background/30 backdrop-blur-sm border border-border/30 p-8 text-center group hover:border-tech-violet/30 shadow-3d-card hover:shadow-3d-card-hover transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-tech-violet/5 to-tech-accent/5 opacity-50"></div>
                  <div className="relative z-10">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-tech-violet/20 to-tech-accent/20 flex items-center justify-center">
                      <svg className="w-8 h-8 text-tech-violet" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-foreground">More Coming Soon</h3>
                    <p className="text-foreground/60">Exciting new projects in development</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Graphics Design Projects */}
            <div className="space-y-8 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-foreground/10 to-foreground/15 border border-foreground/20">
                  <div className="w-2 h-2 bg-gradient-to-r from-foreground to-foreground rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-foreground dark:text-blue-500">Graphics Design</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold">
                  <span className="text-foreground">
                    Visual Design
                  </span>
                </h2>
                <p className="text-foreground/60 max-w-md mx-auto">Creating compelling visuals that capture attention and drive engagement</p>
              </div>

              <div className="text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tech-accent/10 border border-tech-accent/20 mb-6">
                  <div className="w-1.5 h-1.5 bg-tech-accent rounded-full animate-pulse"></div>
                  <span className="text-xs font-medium text-tech-accent">Advertising Posters</span>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-6">
                <button
                  type="button"
                  onClick={() => setLightbox({ src: "/lovable-uploads/7b681cbc-301a-464d-b04d-9374d8b36f15.png", title: "Mimór Nail & Spa" })}
                  className="group relative rounded-2xl overflow-hidden bg-gradient-to-br from-background/80 to-background/40 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-all duration-500 shadow-3d-card hover:shadow-3d-card-hover hover:scale-[1.02] cursor-pointer"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-tech-accent/5 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  <figure className="relative overflow-hidden">
                    <img
                      src="/lovable-uploads/7b681cbc-301a-464d-b04d-9374d8b36f15.png"
                      alt="Advertising poster design for Mimór Nail & Spa - beauty and wellness promotional material"
                      className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <div className="w-10 h-10 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center border border-border/50">
                        <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </div>
                    </div>
                  </figure>
                  <div className="p-4 relative z-10">
                    <h3 className="text-lg font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                      Mimór Nail & Spa
                    </h3>
                    <p className="text-foreground/70 text-sm">
                      Elegant beauty and wellness promotional flyer showcasing nail and spa services
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setLightbox({ src: "/lovable-uploads/b4fffb16-e81a-4143-b348-76d412971244.png", title: "Psalms Chicken & Snacks Center" })}
                  className="group relative rounded-2xl overflow-hidden bg-gradient-to-br from-background/80 to-background/40 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-all duration-500 shadow-3d-card hover:shadow-3d-card-hover hover:scale-[1.02] cursor-pointer"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-tech-accent/5 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  <figure className="relative overflow-hidden">
                    <img
                      src="/lovable-uploads/b4fffb16-e81a-4143-b348-76d412971244.png"
                      alt="Advertising poster design for Psalms Chicken & Snacks Center - food business promotional material"
                      className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <div className="w-10 h-10 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center border border-border/50">
                        <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </div>
                    </div>
                  </figure>
                  <div className="p-4 relative z-10">
                    <h3 className="text-lg font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                      Psalms Chicken & Snacks Center
                    </h3>
                    <p className="text-foreground/70 text-sm">
                      Food business promotional menu design with vibrant colors and appetizing visuals
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setLightbox({ src: "/lovable-uploads/ad7d009c-d5f7-4b48-955c-fe3a5a95b9ff.png", title: "Psalms Chicken Promotional Banner" })}
                  className="group relative rounded-2xl overflow-hidden bg-gradient-to-br from-background/80 to-background/40 backdrop-blur-sm border border-border/50 hover:border-tech-accent/50 transition-all duration-500 shadow-3d-card hover:shadow-3d-card-hover hover:scale-[1.02] cursor-pointer"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-tech-accent/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  <figure className="relative overflow-hidden">
                    <img
                      src="/lovable-uploads/ad7d009c-d5f7-4b48-955c-fe3a5a95b9ff.png"
                      alt="Promotional banner design for Psalms Chicken & Snacks Center - fresh and delicious food advertising"
                      className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <div className="w-10 h-10 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center border border-border/50">
                        <svg className="w-5 h-5 text-tech-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </div>
                    </div>
                  </figure>
                  <div className="p-4 relative z-10">
                    <h3 className="text-lg font-bold mb-2 text-foreground group-hover:text-tech-accent transition-colors">
                      Psalms Chicken Promotional Banner
                    </h3>
                    <p className="text-foreground/70 text-sm">
                      "Fresh & Delicious" promotional banner with contact information and food imagery
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setLightbox({ src: "/lovable-uploads/e9d5f836-a664-42af-a1be-0677c7aefd0e.png", title: "Makunga Commercial Agencies" })}
                  className="group relative rounded-2xl overflow-hidden bg-gradient-to-br from-background/80 to-background/40 backdrop-blur-sm border border-border/50 hover:border-tech-violet/50 transition-all duration-500 shadow-3d-card hover:shadow-3d-card-hover hover:scale-[1.02] cursor-pointer"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-tech-violet/5 to-tech-accent/5 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  <figure className="relative overflow-hidden">
                    <img
                      src="/lovable-uploads/e9d5f836-a664-42af-a1be-0677c7aefd0e.png"
                      alt="Advertising poster design for Makunga Commercial Agencies - pest control and fumigation"
                      className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <div className="w-10 h-10 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center border border-border/50">
                        <svg className="w-5 h-5 text-tech-violet" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </div>
                    </div>
                  </figure>
                  <div className="p-4 relative z-10">
                    <div className="inline-flex items-center gap-2 px-2 py-1 rounded-full bg-tech-violet/10 border border-tech-violet/20 mb-2">
                      <div className="w-1.5 h-1.5 bg-tech-violet rounded-full animate-pulse"></div>
                      <span className="text-xs font-medium text-tech-violet">Pest Control</span>
                    </div>
                    <h4 className="text-lg font-bold mb-2 text-foreground group-hover:text-tech-accent transition-colors">Makunga Commercial</h4>
                    <p className="text-foreground/70 text-sm">Professional fumigation campaign poster with striking visual design.</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setLightbox({ src: "/lovable-uploads/eff3a903-9511-4c6f-809d-9097a392dc8b.png", title: "AMOS Viatu Mix" })}
                  className="group relative rounded-2xl overflow-hidden bg-gradient-to-br from-background/80 to-background/40 backdrop-blur-sm border border-border/50 hover:border-tech-accent/50 transition-all duration-500 shadow-3d-card hover:shadow-3d-card-hover hover:scale-[1.02] cursor-pointer"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-tech-accent/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  <figure className="relative overflow-hidden">
                    <img
                      src="/lovable-uploads/eff3a903-9511-4c6f-809d-9097a392dc8b.png"
                      alt="Advertising poster design for AMOS VIATU MIX shopping centre"
                      className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <div className="w-10 h-10 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center border border-border/50">
                        <svg className="w-5 h-5 text-tech-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </div>
                    </div>
                  </figure>
                  <div className="p-4 relative z-10">
                    <div className="inline-flex items-center gap-2 px-2 py-1 rounded-full bg-tech-accent/10 border border-tech-accent/20 mb-2">
                      <div className="w-1.5 h-1.5 bg-tech-accent rounded-full animate-pulse"></div>
                      <span className="text-xs font-medium text-tech-accent">Retail</span>
                    </div>
                    <h4 className="text-lg font-bold mb-2 text-foreground group-hover:text-tech-accent transition-colors">AMOS Viatu Mix</h4>
                    <p className="text-foreground/70 text-sm">Modern shopping centre promotional design with vibrant aesthetics.</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setLightbox({ src: "/lovable-uploads/4593acf3-d981-4fba-85fe-5ce88add0188.png", title: "Migo Migo Store" })}
                  className="group relative rounded-2xl overflow-hidden bg-gradient-to-br from-background/80 to-background/40 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-all duration-500 shadow-3d-card hover:shadow-3d-card-hover hover:scale-[1.02] cursor-pointer"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-tech-violet/5 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  <figure className="relative overflow-hidden">
                    <img
                      src="/lovable-uploads/4593acf3-d981-4fba-85fe-5ce88add0188.png"
                      alt="Advertising poster design for Migo Migo Store - food staples and cooking oil"
                      className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <div className="w-10 h-10 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center border border-border/50">
                        <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </div>
                    </div>
                  </figure>
                  <div className="p-4 relative z-10">
                    <div className="inline-flex items-center gap-2 px-2 py-1 rounded-full bg-primary/10 border border-primary/20 mb-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></div>
                      <span className="text-xs font-medium text-primary">Food & Staples</span>
                    </div>
                    <h4 className="text-lg font-bold mb-2 text-foreground group-hover:text-primary transition-colors">Migo Migo Store</h4>
                    <p className="text-foreground/70 text-sm">Eye-catching retail poster for essential cooking supplies and staples.</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setLightbox({ src: "/lovable-uploads/693031cd-d905-405f-826c-ad4a168e2a3f.png", title: "SP Bei Kitonga" })}
                  className="group relative rounded-2xl overflow-hidden bg-gradient-to-br from-background/80 to-background/40 backdrop-blur-sm border border-border/50 hover:border-tech-violet/50 transition-all duration-500 shadow-3d-card hover:shadow-3d-card-hover hover:scale-[1.02] cursor-pointer"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-tech-violet/5 to-tech-accent/5 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  <figure className="relative overflow-hidden">
                    <img
                      src="/lovable-uploads/693031cd-d905-405f-826c-ad4a168e2a3f.png"
                      alt="Advertising poster design for SP Bei Kitonga - apparel, shoes and accessories"
                      className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <div className="w-10 h-10 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center border border-border/50">
                        <svg className="w-5 h-5 text-tech-violet" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </div>
                    </div>
                  </figure>
                  <div className="p-4 relative z-10">
                    <div className="inline-flex items-center gap-2 px-2 py-1 rounded-full bg-tech-violet/10 border border-tech-violet/20 mb-2">
                      <div className="w-1.5 h-1.5 bg-tech-violet rounded-full animate-pulse"></div>
                      <span className="text-xs font-medium text-tech-violet">Fashion</span>
                    </div>
                    <h4 className="text-lg font-bold mb-2 text-foreground group-hover:text-tech-violet transition-colors">SP Bei Kitonga</h4>
                    <p className="text-foreground/70 text-sm">Stylish fashion and accessories promotional design with bold typography.</p>
                  </div>
                </button>

                <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-background/60 to-background/30 backdrop-blur-sm border border-border/30 p-6 text-center group hover:border-tech-accent/30 shadow-3d-card hover:shadow-3d-card-hover transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-tech-accent/5 to-primary/5 opacity-50"></div>
                  <div className="relative z-10">
                    <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gradient-to-br from-tech-accent/20 to-primary/20 flex items-center justify-center">
                      <svg className="w-6 h-6 text-tech-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    </div>
                    <h4 className="text-lg font-bold mb-2 text-foreground">More Designs</h4>
                    <p className="text-foreground/60 text-sm">Creative portfolio expanding</p>
                  </div>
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