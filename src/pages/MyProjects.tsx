import Navigation from "@/components/Navigation";
import CategoryTabs from "@/components/CategoryTabs";
import ProjectCard from "@/components/ProjectCard";
import ProjectsFilter from "@/components/ProjectsFilter";
import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import SubpageFooter from "@/components/SubpageFooter";
import OpeningAnimation from "@/components/OpeningAnimation";
import { projectsData, getCategories, getFilteredProjects } from "@/data/projectsData";

const MyProjects = () => {
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeSection, setActiveSection] = useState<'all' | 'web' | 'graphics'>('all');

  const webCategories = getCategories().filter(cat => 
    cat === 'All' || projectsData.some(p => p.type === 'web' && p.category === cat)
  );
  
  const graphicsCategories = getCategories().filter(cat => 
    cat === 'All' || projectsData.some(p => p.type === 'graphics' && p.category === cat)
  );

  const webProjects = getFilteredProjects(activeFilter, 'web');
  const graphicsProjects = getFilteredProjects(activeFilter, 'graphics');
  const allProjects = getFilteredProjects(activeFilter);

  const handleLightboxOpen = (src: string, title: string) => {
    setLightbox({ src, title });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 relative overflow-hidden">
      <OpeningAnimation />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-accent/20 to-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-secondary/30 to-primary/30 rounded-full blur-2xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <Navigation />
      <CategoryTabs />
      
      <main className="pt-32 pb-20 relative z-10">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-block p-1 rounded-full bg-gradient-to-r from-primary via-accent to-secondary mb-6">
              <div className="bg-background rounded-full px-6 py-2">
                <span className="text-sm font-medium bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Portfolio Showcase
                </span>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
              <span className="text-foreground">My Projects</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-foreground/70 max-w-3xl mx-auto leading-relaxed mb-8">
              Showcasing innovative digital solutions that transform ideas into reality across web development and visual design.
            </p>
            
            <div className="flex justify-center">
              <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></div>
            </div>
          </div>

          {/* Section Toggle */}
          <div className="flex justify-center mb-12 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="inline-flex bg-background/60 backdrop-blur-sm rounded-full p-1 border border-border">
              <button
                onClick={() => setActiveSection('all')}
                className={`px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 ${
                  activeSection === 'all'
                    ? 'bg-primary text-primary-foreground shadow-lg'
                    : 'text-foreground/70 hover:text-foreground'
                }`}
              >
                All Projects
              </button>
              <button
                onClick={() => setActiveSection('web')}
                className={`px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 ${
                  activeSection === 'web'
                    ? 'bg-primary text-primary-foreground shadow-lg'
                    : 'text-foreground/70 hover:text-foreground'
                }`}
              >
                Web Development
              </button>
              <button
                onClick={() => setActiveSection('graphics')}
                className={`px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 ${
                  activeSection === 'graphics'
                    ? 'bg-primary text-primary-foreground shadow-lg'
                    : 'text-foreground/70 hover:text-foreground'
                }`}
              >
                Graphics Design
              </button>
            </div>
          </div>

          {/* Filters */}
          <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <ProjectsFilter
              categories={
                activeSection === 'web' 
                  ? webCategories 
                  : activeSection === 'graphics' 
                    ? graphicsCategories 
                    : getCategories()
              }
              activeCategory={activeFilter}
              onCategoryChange={setActiveFilter}
            />
          </div>

          {/* Projects Grid */}
          {activeSection === 'all' && (
            <div className="space-y-16">
              {/* Web Development Section */}
              {webProjects.length > 0 && (
                <section className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
                  <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
                      <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                      <span className="text-sm font-medium text-primary">Web Development</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                      Digital Experiences
                    </h2>
                    <p className="text-foreground/60 max-w-2xl mx-auto">
                      Modern, responsive websites that drive business growth and engage users
                    </p>
                  </div>
                  
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {webProjects.map((project) => (
                      <ProjectCard
                        key={project.id}
                        id={project.id}
                        title={project.title}
                        description={project.description}
                        image={project.image}
                        category={project.category}
                        tools={project.tools}
                        link={project.link}
                      />
                    ))}
                  </div>
                </section>
              )}

              {/* Graphics Design Section */}
              {graphicsProjects.length > 0 && (
                <section className="animate-fade-in" style={{ animationDelay: '0.4s' }}>
                  <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-4">
                      <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                      <span className="text-sm font-medium text-accent">Graphics Design</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                      Visual Identity
                    </h2>
                    <p className="text-foreground/60 max-w-2xl mx-auto">
                      Compelling visuals that capture attention and communicate brand messages effectively
                    </p>
                  </div>
                  
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {graphicsProjects.map((project) => (
                      <ProjectCard
                        key={project.id}
                        id={project.id}
                        title={project.title}
                        description={project.description}
                        image={project.image}
                        category={project.category}
                        onClick={() => handleLightboxOpen(project.image, project.title)}
                      />
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}

          {/* Web Development Only */}
          {activeSection === 'web' && (
            <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {webProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    id={project.id}
                    title={project.title}
                    description={project.description}
                    image={project.image}
                    category={project.category}
                    tools={project.tools}
                    link={project.link}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Graphics Design Only */}
          {activeSection === 'graphics' && (
            <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {graphicsProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    id={project.id}
                    title={project.title}
                    description={project.description}
                    image={project.image}
                    category={project.category}
                    onClick={() => handleLightboxOpen(project.image, project.title)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Coming Soon Card */}
          <div className="mt-16 flex justify-center animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-background/60 to-background/30 backdrop-blur-sm border border-border/30 p-8 text-center group hover:border-primary/30 shadow-3d-card hover:shadow-3d-card-hover transition-all duration-300 max-w-md">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-50"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2 text-foreground">More Coming Soon</h3>
                <p className="text-foreground/60">Exciting new projects in development</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Lightbox Dialog */}
      <Dialog open={!!lightbox} onOpenChange={() => setLightbox(null)}>
        <DialogContent className="max-w-4xl w-[95vw] p-0 bg-background/95 backdrop-blur-lg border border-border/50">
          {lightbox && (
            <div className="relative">
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/90 to-transparent p-6">
                <h3 className="text-xl font-bold text-foreground">{lightbox.title}</h3>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <SubpageFooter />
    </div>
  );
};

export default MyProjects;