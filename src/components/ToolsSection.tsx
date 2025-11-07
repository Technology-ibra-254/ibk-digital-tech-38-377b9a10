import { Link } from "react-router-dom";

const TechCard = ({ title, description, techId, heroImage }: { title: string; description: string; techId: string; heroImage?: string }) => {
  return (
    <Link to={`/tech/${techId}`}>
      <div className="relative bg-background/50 backdrop-blur-sm border border-border/20 rounded-lg p-6 hover:border-tech-orange/50 transition-all duration-300 hover:shadow-lg cursor-pointer group overflow-hidden">
        {/* Background Image */}
        {heroImage && (
          <div 
            className="absolute inset-0 z-0 opacity-10 group-hover:opacity-20 transition-opacity duration-300"
            style={{
              backgroundImage: `url(${heroImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-background via-background/80 to-transparent"></div>
          </div>
        )}
        
        {/* Content */}
        <div className="relative z-10">
          <h3 className="text-xl font-bold text-foreground mb-3 font-poppins group-hover:text-tech-orange transition-colors">{title}</h3>
          <p className="text-foreground/70 leading-relaxed font-nunito">{description}</p>
          <div className="mt-4 text-tech-orange text-sm font-semibold flex items-center gap-2 font-nunito">
            Learn more
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

const ToolsSection = () => {
  const technologies = [
    {
      id: "vue",
      title: "Vue.js",
      description: "Progressive JavaScript framework for building user interfaces",
      heroImage: "/lovable-uploads/vue-hero.jpg"
    },
    {
      id: "canva",
      title: "Canva",
      description: "Quick graphic design tool for creating social media posts, presentations, and marketing materials with drag-and-drop simplicity.",
      heroImage: "/lovable-uploads/canva-hero.jpg"
    },
    {
      id: "figma",
      title: "Figma",
      description: "Collaborative interface design tool for creating wireframes, prototypes, and high-fidelity UI/UX designs with real-time team collaboration.",
      heroImage: "/lovable-uploads/figma-hero.jpg"
    },
    {
      id: "photoshop",
      title: "Photoshop",
      description: "Professional image editing and manipulation software for creating stunning visuals, photo retouching, and digital artwork.",
      heroImage: "/lovable-uploads/photoshop-hero.jpeg"
    },
    {
      id: "html5",
      title: "HTML5",
      description: "The latest markup language standard for structuring web content, providing semantic elements and multimedia support.",
      heroImage: "/lovable-uploads/css-hero.jpeg"
    },
    {
      id: "css",
      title: "CSS",
      description: "Styling language that controls the visual presentation of web pages, including layouts, colors, fonts, and animations.",
      heroImage: "/lovable-uploads/css-hero.jpeg"
    },
    {
      id: "javascript",
      title: "JavaScript",
      description: "Powerful programming language that adds interactivity and dynamic functionality to websites and web applications.",
      heroImage: "/lovable-uploads/javascript-hero.jpeg"
    },
    {
      id: "jquery",
      title: "jQuery",
      description: "JavaScript library that simplifies DOM manipulation, event handling, and AJAX operations for faster development.",
      heroImage: "/lovable-uploads/jquery-hero.jpg"
    },
    {
      id: "nodejs",
      title: "Node.js",
      description: "JavaScript runtime environment for building fast, scalable server-side applications and backend services."
    },
    {
      id: "bootstrap",
      title: "Bootstrap",
      description: "Popular CSS framework providing pre-built responsive components and grid system for rapid web development.",
      heroImage: "/lovable-uploads/bootstrap-hero.png"
    },
    {
      id: "tailwind",
      title: "Tailwind CSS",
      description: "Utility-first CSS framework for building custom designs quickly with low-level utility classes."
    },
    {
      id: "sass",
      title: "SASS",
      description: "CSS preprocessor that adds variables, nesting, and functions for more maintainable and organized stylesheets.",
      heroImage: "/lovable-uploads/sass-hero.png"
    },
    {
      id: "react",
      title: "React.js",
      description: "Modern JavaScript library for building user interfaces with reusable components and efficient rendering.",
      heroImage: "/lovable-uploads/react-hero.jpg"
    },
    {
      id: "java",
      title: "Java",
      description: "Object-oriented programming language used for building enterprise applications, Android apps, and backend systems.",
      heroImage: "/lovable-uploads/java-hero.png"
    },
    {
      id: "api",
      title: "API",
      description: "Application Programming Interfaces that enable different software systems to communicate and share data seamlessly.",
      heroImage: "/lovable-uploads/api-hero.jpg"
    },
    {
      id: "php",
      title: "PHP",
      description: "Server-side scripting language for building dynamic websites, content management systems, and web applications.",
      heroImage: "/lovable-uploads/php-hero.jpg"
    },
    {
      id: "sql",
      title: "SQL",
      description: "Database query language for managing and manipulating relational databases, storing and retrieving data efficiently.",
      heroImage: "/lovable-uploads/sql-hero.png"
    },
    {
      id: "github",
      title: "Github",
      description: "Version control platform for hosting code repositories, collaborating with teams, and managing project workflows.",
      heroImage: "/lovable-uploads/github-hero.jpeg"
    },
    {
      id: "gitlab",
      title: "Gitlab",
      description: "DevOps platform providing version control, CI/CD pipelines, and project management tools in one unified system.",
      heroImage: "/lovable-uploads/gitlab-hero.jpg"
    }
  ];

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

        <div className="max-w-3xl mx-auto animate-fade-in mb-16">
          <div 
            className="rounded-2xl overflow-hidden shadow-lg backdrop-blur-sm border border-border/20 p-4 md:p-8 relative aspect-square"
            style={{
              backgroundImage: `url(/lovable-uploads/workspace-background.jpg)`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          >
            <div className="absolute inset-0 bg-background/30 backdrop-blur-[2px]"></div>
            <div className="relative z-10 h-full flex items-center justify-center">
              <img 
                src="/lovable-uploads/tech-stack-latest.png"
                alt="Tech Stack - Vue.js, Canva, Figma, Photoshop, HTML5, CSS, JavaScript, jQuery, Node JS, Bootstrap, Tailwind, SASS, React JS, Java, API, PHP, SQL, Github, Gitlab"
                className="w-full h-auto object-contain"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-foreground mb-8 text-center font-poppins">How I Use Each Technology</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technologies.map((tech, index) => (
              <div key={index} className="scroll-reveal" style={{ animationDelay: `${index * 0.05}s` }}>
                <TechCard title={tech.title} description={tech.description} techId={tech.id} heroImage={tech.heroImage} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;
