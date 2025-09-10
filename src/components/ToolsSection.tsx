import { Card, CardContent } from "@/components/ui/card";

const ToolsSection = () => {
  return (
    <section className="py-20 bg-transparent relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-30">
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            <span className="dark:bg-gradient-to-r dark:from-white dark:via-white dark:to-white dark:bg-clip-text dark:text-transparent">My working tools</span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto leading-relaxed">
            Mastering industry-leading tools and programming languages to deliver 
            exceptional digital solutions tailored to your needs.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Design Tools */}
          <Card className="group relative overflow-hidden bg-card/40 border border-border/30 hover:border-border/60 transition-all duration-500 shadow-3d-card hover:shadow-3d-card-hover hover:scale-[1.02]">
            <div className="absolute inset-0 bg-gradient-to-br from-tech-violet/5 to-tech-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <CardContent className="p-8 relative z-10">
              <div className="relative mb-6">
                <div className="shining-frame">
                  <img 
                    src="/lovable-uploads/9aeeb950-de51-47da-8a1d-923f197ed8b9.png" 
                    alt="Tools Covered - Webflow, Figma, Adobe InDesign, Adobe Illustrator, Canva"
                    loading="lazy"
                    className="w-full h-48 object-contain rounded-lg bg-transparent p-4"
                  />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Design Excellence</h3>
              <p className="text-foreground/80 leading-relaxed">
                I leverage powerful design tools like <span className="text-foreground font-semibold">Webflow</span> for 
                responsive web development, <span className="text-foreground font-semibold">Figma</span> for collaborative 
                UI/UX design, and Adobe's creative suite including <span className="text-foreground font-semibold">InDesign</span> and 
                <span className="text-foreground font-semibold"> Illustrator</span> for professional graphics. 
                <span className="text-foreground font-semibold"> Canva</span> rounds out my toolkit for quick, 
                impactful visual content creation.
              </p>
            </CardContent>
          </Card>

          {/* Programming Languages */}
          <Card className="group relative overflow-hidden bg-card/40 border border-border/30 hover:border-border/60 transition-all duration-500 shadow-3d-card hover:shadow-3d-card-hover hover:scale-[1.02]">
            <div className="absolute inset-0 bg-gradient-to-br from-tech-violet/5 to-tech-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <CardContent className="p-8 relative z-10">
              <div className="relative mb-6">
                <div className="shining-frame">
                  <img 
                    src="/lovable-uploads/c1986773-fe62-42cf-9a3e-1bc7e9114627.png" 
                    alt="Master Technologies - Express.JS, React.JS, Node.JS, MongoDB, HTML, CSS, JavaScript"
                    className="w-full h-48 object-contain rounded-lg bg-transparent p-4"
                    loading="lazy"
                  />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Development Mastery</h3>
              <p className="text-foreground/80 leading-relaxed">
                I build robust full-stack websites and applications using <span className="text-foreground font-semibold">HTML</span>,
                <span className="text-foreground font-semibold"> CSS</span>, and
                <span className="text-foreground font-semibold"> JavaScript</span> as the foundation.
                I specialize in <span className="text-foreground font-semibold">React.JS</span> for dynamic frontends,
                <span className="text-foreground font-semibold"> Node.JS</span> and
                <span className="text-foreground font-semibold"> Express.JS</span> for scalable backends, and
                <span className="text-foreground font-semibold"> MongoDB</span> for flexible database solutions.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;