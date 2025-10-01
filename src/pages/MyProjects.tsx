import Navigation from "@/components/Navigation";
import CategoryTabs from "@/components/CategoryTabs";
import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import SubpageFooter from "@/components/SubpageFooter";
import lecqayVenturesPreview from "/lovable-uploads/add86777-1930-4013-858d-ab12157067d5.png";
import { Code, Palette, Zap, Layers, ShoppingCart, Camera, Globe, ExternalLink } from "lucide-react";
import OpeningAnimation from "@/components/OpeningAnimation";


const MyProjects = () => {
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);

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

          {/* Website Development Projects */}
          <div className="space-y-6 animate-fade-in mb-16" style={{ animationDelay: '0.2s' }}>
            <div className="mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-gray-400/10 to-gray-300/10 border border-gray-400/20 mb-4">
                <div className="w-2 h-2 bg-gradient-to-r from-gray-400 to-gray-300 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-foreground dark:text-blue-500">Web Development</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                Website Development
              </h2>
              <p className="text-foreground/60 text-lg">Crafting digital experiences that drive business growth</p>
            </div>
            <div className="space-y-6">
              {/* LECQAY VENTURES */}
              <div className="group relative bg-card border-2 border-border hover:border-foreground/20 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl">
                <div className="flex flex-col md:flex-row gap-6 p-6">
                  {/* Project Image */}
                  <div className="md:w-72 flex-shrink-0">
                    <div className="relative overflow-hidden rounded-lg aspect-video md:aspect-square">
                      <img
                        src={lecqayVenturesPreview}
                        alt="LECQAY VENTURES - Building & Construction company website"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </div>
                  
                  {/* Project Info */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-foreground/10 border border-foreground/20 text-xs font-medium">
                          <div className="w-1.5 h-1.5 bg-foreground rounded-full animate-pulse"></div>
                          Construction
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-foreground/80 transition-colors">
                        LECQAY VENTURES
                      </h3>
                      <p className="text-foreground/70 text-base leading-relaxed mb-4">
                        Professional construction and building services website showcasing project portfolio and expertise.
                      </p>
                      
                      {/* Tech Stack */}
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <span className="text-xs font-medium text-foreground/60 uppercase tracking-wide">Built with:</span>
                        <div className="flex gap-2">
                          <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-orange-500/10 border border-orange-500/20">
                            <Code className="w-3.5 h-3.5 text-orange-500" />
                            <span className="text-xs font-medium">HTML5</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-foreground/10 border border-foreground/20">
                            <Palette className="w-3.5 h-3.5" />
                            <span className="text-xs font-medium">CSS3</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-yellow-500/10 border border-yellow-500/20">
                            <Zap className="w-3.5 h-3.5 text-yellow-500" />
                            <span className="text-xs font-medium">JavaScript</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/20">
                            <Layers className="w-3.5 h-3.5 text-cyan-500" />
                            <span className="text-xs font-medium">Tailwind</span>
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Action Button */}
                    <button 
                      onClick={() => handleProjectLink('https://lecqayventures.netlify.app/')}
                      className="inline-flex items-center gap-2 text-foreground hover:text-foreground/70 font-medium transition-colors group/btn mt-2"
                    >
                      <span>View Live Project</span>
                      <ExternalLink className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </div>
              </div>

              {/* YB PRINTING SOLUTIONS */}
              <div className="group relative bg-card border-2 border-border hover:border-foreground/20 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl">
                <div className="flex flex-col md:flex-row gap-6 p-6">
                  <div className="md:w-72 flex-shrink-0">
                    <div className="relative overflow-hidden rounded-lg aspect-video md:aspect-square">
                      <img
                        src="/lovable-uploads/e93a1515-3154-42dd-a04f-08153f61ebb1.png"
                        alt="YB Printing Solutions online store"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-foreground/10 border border-foreground/20 text-xs font-medium">
                          <div className="w-1.5 h-1.5 bg-foreground rounded-full animate-pulse"></div>
                          E-commerce
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-foreground/80 transition-colors">
                        YB Printing Solutions
                      </h3>
                      <p className="text-foreground/70 text-base leading-relaxed mb-4">
                        E-commerce site offering custom printing services with modern UI/UX design.
                      </p>
                      
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <span className="text-xs font-medium text-foreground/60 uppercase tracking-wide">Built with:</span>
                        <div className="flex gap-2">
                          <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-foreground/10 border border-foreground/20">
                            <Code className="w-3.5 h-3.5" />
                            <span className="text-xs font-medium">React</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/20">
                            <Layers className="w-3.5 h-3.5 text-cyan-500" />
                            <span className="text-xs font-medium">Tailwind</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-yellow-500/10 border border-yellow-500/20">
                            <Zap className="w-3.5 h-3.5 text-yellow-500" />
                            <span className="text-xs font-medium">JavaScript</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-green-500/10 border border-green-500/20">
                            <ShoppingCart className="w-3.5 h-3.5 text-green-500" />
                            <span className="text-xs font-medium">E-commerce</span>
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => handleProjectLink('https://ybprintingsolutions.netlify.app/')}
                      className="inline-flex items-center gap-2 text-foreground hover:text-foreground/70 font-medium transition-colors group/btn mt-2"
                    >
                      <span>View Live Project</span>
                      <ExternalLink className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </div>
              </div>

              {/* POKOLOKO PHOTOGRAPHY */}
              <div className="group relative bg-card border-2 border-border hover:border-foreground/20 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl">
                <div className="flex flex-col md:flex-row gap-6 p-6">
                  <div className="md:w-72 flex-shrink-0">
                    <div className="relative overflow-hidden rounded-lg aspect-video md:aspect-square">
                      <img
                        src="/lovable-uploads/715425bb-eeb5-42ec-89e0-f30b6f5293a8.png"
                        alt="Pokoloko Photography portfolio website"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-foreground/10 border border-foreground/20 text-xs font-medium">
                          <div className="w-1.5 h-1.5 bg-foreground rounded-full animate-pulse"></div>
                          Photography
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-foreground/80 transition-colors">
                        Pokoloko Photography
                      </h3>
                      <p className="text-foreground/70 text-base leading-relaxed mb-4">
                        Professional photography portfolio showcasing portraits, couples, weddings, and events.
                      </p>
                      
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <span className="text-xs font-medium text-foreground/60 uppercase tracking-wide">Built with:</span>
                        <div className="flex gap-2">
                          <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-orange-500/10 border border-orange-500/20">
                            <Code className="w-3.5 h-3.5 text-orange-500" />
                            <span className="text-xs font-medium">HTML5</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-foreground/10 border border-foreground/20">
                            <Palette className="w-3.5 h-3.5" />
                            <span className="text-xs font-medium">CSS3</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-yellow-500/10 border border-yellow-500/20">
                            <Zap className="w-3.5 h-3.5 text-yellow-500" />
                            <span className="text-xs font-medium">JavaScript</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-purple-500/10 border border-purple-500/20">
                            <Camera className="w-3.5 h-3.5 text-purple-500" />
                            <span className="text-xs font-medium">Gallery</span>
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => handleProjectLink('https://pokolokophotography.netlify.app/')}
                      className="inline-flex items-center gap-2 text-foreground hover:text-foreground/70 font-medium transition-colors group/btn mt-2"
                    >
                      <span>View Live Project</span>
                      <ExternalLink className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </div>
              </div>

              {/* KIREWE HYBRID SENIOR SCHOOL */}
              <div className="group relative bg-card border-2 border-border hover:border-foreground/20 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl">
                <div className="flex flex-col md:flex-row gap-6 p-6">
                  <div className="md:w-72 flex-shrink-0">
                    <div className="relative overflow-hidden rounded-lg aspect-video md:aspect-square">
                      <img
                        src="/lovable-uploads/9f243561-9cd1-4491-b0e8-a708161f04f4.png"
                        alt="Kirewe Hybrid Senior School website"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-foreground/10 border border-foreground/20 text-xs font-medium">
                          <div className="w-1.5 h-1.5 bg-foreground rounded-full animate-pulse"></div>
                          Education
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-foreground/80 transition-colors">
                        Kirewe Hybrid Senior School
                      </h3>
                      <p className="text-foreground/70 text-base leading-relaxed mb-4">
                        Educational institution website showcasing academic programs, facilities, and student achievements.
                      </p>
                      
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <span className="text-xs font-medium text-foreground/60 uppercase tracking-wide">Built with:</span>
                        <div className="flex gap-2">
                          <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-blue-500/10 border border-blue-500/20">
                            <Code className="w-3.5 h-3.5 text-blue-500" />
                            <span className="text-xs font-medium">React</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/20">
                            <Layers className="w-3.5 h-3.5 text-cyan-500" />
                            <span className="text-xs font-medium">Tailwind</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-yellow-500/10 border border-yellow-500/20">
                            <Zap className="w-3.5 h-3.5 text-yellow-500" />
                            <span className="text-xs font-medium">JavaScript</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-green-500/10 border border-green-500/20">
                            <Globe className="w-3.5 h-3.5 text-green-500" />
                            <span className="text-xs font-medium">Web</span>
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => handleProjectLink('https://kirewesecondaryschool.netlify.app/')}
                      className="inline-flex items-center gap-2 text-foreground hover:text-foreground/70 font-medium transition-colors group/btn mt-2"
                    >
                      <span>View Live Project</span>
                      <ExternalLink className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </div>
              </div>

              {/* More Coming Soon */}
              <div className="relative bg-gradient-to-br from-foreground/5 to-foreground/10 border-2 border-dashed border-foreground/20 rounded-xl p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-foreground/10 flex items-center justify-center">
                  <svg className="w-8 h-8 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2 text-foreground">More Coming Soon</h3>
                <p className="text-foreground/60">Exciting new projects in development</p>
              </div>
            </div>
          </div>

          {/* Graphics Design Projects */}
          <div className="space-y-6 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-foreground/10 to-foreground/15 border border-foreground/20 mb-4">
                <div className="w-2 h-2 bg-gradient-to-r from-foreground to-foreground rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-foreground dark:text-blue-500">Graphics Design</span>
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