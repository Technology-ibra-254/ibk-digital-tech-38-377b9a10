import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const TechCard = ({ title, description, techId, heroImage, index, buttonText = 'Learn more', accentColor = 'text-tech-navy' }: { title: string; description: string; techId: string; heroImage?: string; index: number; buttonText?: string; accentColor?: string }) => {
  const scrollClass = index % 2 === 0 ? 'scroll-reveal-left' : 'scroll-reveal-right';
  
  return (
    <Link to={`/tech/${techId}`} className={scrollClass} style={{ transitionDelay: `${index * 0.08}s` }}>
      <div className="relative bg-background/50 backdrop-blur-sm border border-border/20 rounded-lg p-6 hover:border-tech-navy/50 transition-all duration-300 hover:shadow-lg cursor-pointer group overflow-hidden">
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
          {/* Logo Icon */}
          {heroImage && (
            <div className="mb-4 w-16 h-16 rounded-lg overflow-hidden border border-border/30 bg-background/80">
              <img 
                src={heroImage} 
                alt={`${title} logo`}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <h3 className="text-xl font-bold text-foreground mb-3 font-poppins group-hover:text-tech-navy transition-colors">{title}</h3>
          <p className="text-foreground/70 leading-relaxed font-nunito">{description}</p>
          <div className={`mt-4 ${accentColor} text-base font-bold flex items-center gap-2 font-nunito`}>
            {buttonText}
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

const ToolsSection = () => {
  const techCategories = [
    {
      category: "Programming Languages & Frameworks",
      categoryColor: "text-tech-navy",
      technologies: [
        {
          id: "html5",
          title: "HTML5",
          description: "The latest markup language standard for structuring web content, providing semantic elements and multimedia support.",
          heroImage: "/lovable-uploads/html5-hero-new.jpg",
          buttonText: "Markup Skills",
          accentColor: "text-orange-500"
        },
        {
          id: "css",
          title: "CSS",
          description: "Styling language that controls the visual presentation of web pages, including layouts, colors, fonts, and animations.",
          heroImage: "/lovable-uploads/css-hero.jpeg",
          buttonText: "Styling Expertise",
          accentColor: "text-blue-500"
        },
        {
          id: "javascript",
          title: "JavaScript",
          description: "Powerful programming language that adds interactivity and dynamic functionality to websites and web applications.",
          heroImage: "/lovable-uploads/javascript-hero-new.png",
          buttonText: "My JS Work",
          accentColor: "text-yellow-500"
        },
        {
          id: "java",
          title: "Java",
          description: "Object-oriented programming language used for building enterprise applications, Android apps, and backend systems.",
          heroImage: "/lovable-uploads/java-hero-new.jpg",
          buttonText: "How I Use Java",
          accentColor: "text-orange-600"
        },
        {
          id: "php",
          title: "PHP",
          description: "Server-side scripting language for building dynamic websites, content management systems, and web applications.",
          heroImage: "/lovable-uploads/php-hero.jpg",
          buttonText: "My PHP Projects",
          accentColor: "text-purple-600"
        },
        {
          id: "react",
          title: "React.js",
          description: "Modern JavaScript library for building user interfaces with reusable components and efficient rendering.",
          heroImage: "/lovable-uploads/react-hero.jpg",
          buttonText: "My React Apps",
          accentColor: "text-cyan-500"
        },
        {
          id: "vue",
          title: "Vue.js",
          description: "Progressive JavaScript framework for building user interfaces",
          heroImage: "/lovable-uploads/vue-hero.jpg",
          buttonText: "Vue Projects",
          accentColor: "text-green-600"
        },
        {
          id: "nodejs",
          title: "Node.js",
          description: "JavaScript runtime environment for building fast, scalable server-side applications and backend services.",
          heroImage: "/lovable-uploads/nodejs-hero-new.png",
          buttonText: "Backend Solutions",
          accentColor: "text-green-700"
        },
        {
          id: "jquery",
          title: "jQuery",
          description: "JavaScript library that simplifies DOM manipulation, event handling, and AJAX operations for faster development.",
          heroImage: "/lovable-uploads/jquery-hero.jpg",
          buttonText: "jQuery in Action",
          accentColor: "text-blue-600"
        },
        {
          id: "bootstrap",
          title: "Bootstrap",
          description: "Popular CSS framework providing pre-built responsive components and grid system for rapid web development.",
          heroImage: "/lovable-uploads/bootstrap-hero.png",
          buttonText: "My Approach",
          accentColor: "text-purple-700"
        },
        {
          id: "tailwind",
          title: "Tailwind CSS",
          description: "Utility-first CSS framework for building custom designs quickly with low-level utility classes.",
          heroImage: "/lovable-uploads/tailwind-css-hero.jpeg",
          buttonText: "Design System",
          accentColor: "text-cyan-600"
        },
        {
          id: "sass",
          title: "SASS",
          description: "CSS preprocessor that adds variables, nesting, and functions for more maintainable and organized stylesheets.",
          heroImage: "/lovable-uploads/sass-hero.png",
          buttonText: "Advanced CSS",
          accentColor: "text-pink-600"
        }
      ]
    },
    {
      category: "Design Tools",
      categoryColor: "text-tech-red",
      heroImages: [
        "/lovable-uploads/design-hero-1.jpg",
        "/lovable-uploads/design-hero-2.jpg",
        "/lovable-uploads/design-hero-3.jpg",
        "/lovable-uploads/design-hero-4.jpg"
      ],
      technologies: [
        {
          id: "canva",
          title: "Canva",
          description: "Quick graphic design tool for creating social media posts, presentations, and marketing materials with drag-and-drop simplicity.",
          heroImage: "/lovable-uploads/canva-hero-new.webp",
          buttonText: "My Designs",
          accentColor: "text-cyan-400"
        },
        {
          id: "figma",
          title: "Figma",
          description: "Collaborative interface design tool for creating wireframes, prototypes, and high-fidelity UI/UX designs with real-time team collaboration.",
          heroImage: "/lovable-uploads/figma-hero.jpg",
          buttonText: "UI/UX Work",
          accentColor: "text-purple-500"
        },
        {
          id: "adobe-xd",
          title: "Adobe XD",
          description: "All-in-one UX/UI design platform for designing websites and mobile apps, creating interactive prototypes, and sharing designs with teams.",
          heroImage: "/lovable-uploads/adobe-xd-hero.jpg",
          buttonText: "Design Work",
          accentColor: "text-pink-500"
        },
        {
          id: "photoshop",
          title: "Photoshop",
          description: "Professional image editing and manipulation software for creating stunning visuals, photo retouching, and digital artwork.",
          heroImage: "/lovable-uploads/photoshop-hero.jpeg",
          buttonText: "My Graphics",
          accentColor: "text-blue-600"
        },
        {
          id: "ai",
          title: "Artificial Intelligence",
          description: "Leveraging AI technologies and machine learning for intelligent automation, data analysis, and innovative solutions.",
          heroImage: "/lovable-uploads/ai-hero.jpeg",
          buttonText: "AI Integration",
          accentColor: "text-purple-400"
        }
      ]
    },
    {
      category: "Database Tools",
      categoryColor: "text-tech-yellow",
      heroImages: [
        "/lovable-uploads/database-hero-1.jpg",
        "/lovable-uploads/database-hero-2.png",
        "/lovable-uploads/database-hero-3.png"
      ],
      technologies: [
        {
          id: "sql",
          title: "SQL",
          description: "Database query language for managing and manipulating relational databases, storing and retrieving data efficiently.",
          heroImage: "/lovable-uploads/sql-hero.png",
          buttonText: "Database Work",
          accentColor: "text-blue-500"
        },
        {
          id: "api",
          title: "API",
          description: "Application Programming Interfaces that enable different software systems to communicate and share data seamlessly.",
          heroImage: "/lovable-uploads/api-hero.jpg",
          buttonText: "Integration Work",
          accentColor: "text-green-500"
        },
        {
          id: "github",
          title: "Github",
          description: "Version control platform for hosting code repositories, collaborating with teams, and managing project workflows.",
          heroImage: "/lovable-uploads/github-hero.jpeg",
          buttonText: "My Repositories",
          accentColor: "text-gray-900"
        },
        {
          id: "gitlab",
          title: "Gitlab",
          description: "DevOps platform providing version control, CI/CD pipelines, and project management tools in one unified system.",
          heroImage: "/lovable-uploads/gitlab-hero.jpg",
          buttonText: "DevOps Projects",
          accentColor: "text-orange-600"
        }
      ]
    }
  ];

  const mainHeroImages = [
    "/lovable-uploads/tech-stack-hero-new.png",
    "/lovable-uploads/tech-stack-hero-2.jpg",
    "/lovable-uploads/tech-stack-hero-3.jpg",
    "/lovable-uploads/tech-stack-hero-4.jpg",
    "/lovable-uploads/tech-stack-hero-5.jpg"
  ];

  const [mainHeroSlide, setMainHeroSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMainHeroSlide((prev) => (prev + 1) % mainHeroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 bg-transparent relative overflow-hidden scroll-reveal">
      {/* Header above image */}
      <div className="container mx-auto px-4 mb-6">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground font-poppins text-left">
          Tech Stack & Skills
        </h2>
      </div>

      {/* Sliding Hero Images */}
      <div className="w-full mb-8 relative overflow-hidden h-[250px] md:h-[350px]">
        <div 
          className="flex transition-transform duration-1000 ease-in-out h-full"
          style={{ transform: `translateX(-${mainHeroSlide * 100}%)` }}
        >
          {mainHeroImages.map((img, imgIndex) => (
            <img 
              key={imgIndex}
              src={img} 
              alt={`Tech Stack Hero ${imgIndex + 1}`}
              className="w-full h-full object-cover flex-shrink-0"
              style={{ minWidth: '100%' }}
            />
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Description below image */}
        <div className="text-left mb-12">
          <p className="text-lg text-foreground/70 max-w-2xl leading-relaxed font-nunito">
            Mastering industry-leading tools and programming languages to deliver 
            exceptional digital solutions tailored to your needs.
          </p>
        </div>

        <div className="max-w-6xl mx-auto space-y-16">
          {techCategories.map((category, categoryIndex) => {
            const [currentSlide, setCurrentSlide] = useState(0);
            
            useEffect(() => {
              if (category.heroImages && category.heroImages.length > 1) {
                const interval = setInterval(() => {
                  setCurrentSlide((prev) => (prev + 1) % category.heroImages!.length);
                }, 4000);
                return () => clearInterval(interval);
              }
            }, [category.heroImages]);

            return (
            <div key={categoryIndex}>
              {/* Category Hero Image - Full Width */}
              {'heroImage' in category && typeof category.heroImage === 'string' && (
                <div className="w-screen -ml-[calc((100vw-100%)/2)] mb-8">
                  <img 
                    src={category.heroImage} 
                    alt={`${category.category} hero`}
                    className="w-full h-auto object-cover"
                    style={{ display: 'block' }}
                  />
                </div>
              )}
              {/* Sliding Hero Images */}
              {category.heroImages && category.heroImages.length > 0 && (
                <div className="w-screen -ml-[calc((100vw-100%)/2)] mb-8 relative overflow-hidden h-[250px] md:h-[350px]">
                  <div 
                    className="flex transition-transform duration-1000 ease-in-out h-full"
                    style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                  >
                    {category.heroImages.map((img, imgIndex) => (
                      <img 
                        key={imgIndex}
                        src={img} 
                        alt={`${category.category} hero ${imgIndex + 1}`}
                        className="w-full h-full object-cover flex-shrink-0"
                        style={{ minWidth: '100%' }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <h3 className={`text-2xl md:text-3xl font-bold ${category.categoryColor} mb-8 text-left font-poppins`}>
                {category.category}
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.technologies.map((tech, index) => (
                  <TechCard 
                    key={tech.id} 
                    title={tech.title} 
                    description={tech.description} 
                    techId={tech.id} 
                    heroImage={tech.heroImage}
                    index={index}
                    buttonText={tech.buttonText}
                    accentColor={tech.accentColor}
                  />
                ))}
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;
