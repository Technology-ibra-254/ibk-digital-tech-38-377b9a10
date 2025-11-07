const ToolsSection = () => {
  return (
    <section className="py-20 bg-transparent relative overflow-hidden scroll-reveal">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 font-poppins">
            <span className="dark:bg-gradient-to-r dark:from-white dark:via-white dark:to-white dark:bg-clip-text dark:text-transparent">Tech Stack</span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto leading-relaxed font-nunito">
            Mastering industry-leading tools and programming languages to deliver 
            exceptional digital solutions tailored to your needs.
          </p>
        </div>

        <div className="max-w-4xl mx-auto animate-fade-in">
          <div className="rounded-2xl overflow-hidden shadow-lg bg-background/50 backdrop-blur-sm border border-border/20 p-4 md:p-8">
            <img 
              src="/lovable-uploads/tech-stack-icons.jpg"
              alt="Tech Stack - Canva, Figma, Photoshop, WIX, HTML5, CSS, JavaScript, jQuery, Node JS, Bootstrap, Tailwind, SASS, React JS, Java, API, PHP, SQL, Github, Gitlab"
              className="w-full h-auto object-contain"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;
