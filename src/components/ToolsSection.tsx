import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import TechLogos from "@/components/TechLogos";

const CategoryCarousel = ({
  images,
  categoryName,
}: {
  images: string[];
  categoryName: string;
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="scroll-zoom-settle mb-8 relative overflow-hidden rounded-lg h-[220px] md:h-[320px]">
      <div
        className="flex h-full transition-transform duration-1000 ease-in-out"
        style={{ transform: `translate3d(-${currentSlide * 100}%, 0, 0)` }}
      >
        {images.map((img, imgIndex) => (
          <div key={imgIndex} className="h-full flex-[0_0_100%]">
            <img
              src={img}
              alt={`${categoryName} hero ${imgIndex + 1}`}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

const TechCard = ({ title, description, techId, heroImage, index, buttonText = 'Learn more' }: { title: string; description: string; techId: string; heroImage?: string; index: number; buttonText?: string; accentColor?: string }) => {
  return (
    <Link to={`/tech/${techId}`} className="scroll-reveal-up" style={{ transitionDelay: `${index * 0.08}s` }}>
      <div className="relative bg-card border border-border rounded-lg p-6 hover:border-primary/40 hover:shadow-md transition-all duration-300 cursor-pointer group overflow-hidden h-full">
        {/* Content */}
        <div className="relative z-10">
          {/* Logo Icon */}
          {heroImage && (
            <div className="mb-4 w-14 h-14 overflow-hidden">
              <img 
                src={heroImage} 
                alt={`${title} logo`}
                className="w-full h-full object-contain"
              />
            </div>
          )}
          <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">{title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
          <div className="mt-4 text-primary text-sm font-semibold flex items-center gap-1.5">
            {buttonText}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  );
};

const ToolsSection = ({ showLogos = true }: { showLogos?: boolean }) => {
  const techCategories = [
    {
      category: "Programming Languages & Frameworks",
      technologies: [
        {
          id: "html5",
          title: "HTML5",
          description: "The latest markup language standard for structuring web content, providing semantic elements and multimedia support.",
          heroImage: "/lovable-uploads/html5-hero-new.jpg",
          buttonText: "Markup Skills",
        },
        {
          id: "css",
          title: "CSS",
          description: "Styling language that controls the visual presentation of web pages, including layouts, colors, fonts, and animations.",
          heroImage: "/lovable-uploads/css-hero.jpeg",
          buttonText: "Styling Expertise",
        },
        {
          id: "javascript",
          title: "JavaScript",
          description: "Powerful programming language that adds interactivity and dynamic functionality to websites and web applications.",
          heroImage: "/lovable-uploads/javascript-hero-new.png",
          buttonText: "Our JS Work",
        },
        {
          id: "java",
          title: "Java",
          description: "Object-oriented programming language used for building enterprise applications, Android apps, and backend systems.",
          heroImage: "/lovable-uploads/java-hero-new.jpg",
          buttonText: "How We Use Java",
        },
        {
          id: "php",
          title: "PHP",
          description: "Server-side scripting language for building dynamic websites, content management systems, and web applications.",
          heroImage: "/lovable-uploads/php-hero.jpg",
          buttonText: "Our PHP Projects",
        },
        {
          id: "react",
          title: "React.js",
          description: "Modern JavaScript library for building user interfaces with reusable components and efficient rendering.",
          heroImage: "/lovable-uploads/react-hero.jpg",
          buttonText: "Our React Apps",
        },
        {
          id: "vue",
          title: "Vue.js",
          description: "Progressive JavaScript framework for building user interfaces",
          heroImage: "/lovable-uploads/vue-hero.jpg",
          buttonText: "Vue Projects",
        },
        {
          id: "nodejs",
          title: "Node.js",
          description: "JavaScript runtime environment for building fast, scalable server-side applications and backend services.",
          heroImage: "/lovable-uploads/nodejs-hero-new.png",
          buttonText: "Backend Solutions",
        },
        {
          id: "jquery",
          title: "jQuery",
          description: "JavaScript library that simplifies DOM manipulation, event handling, and AJAX operations for faster development.",
          heroImage: "/lovable-uploads/jquery-hero.jpg",
          buttonText: "jQuery in Action",
        },
        {
          id: "bootstrap",
          title: "Bootstrap",
          description: "Popular CSS framework providing pre-built responsive components and grid system for rapid web development.",
          heroImage: "/lovable-uploads/bootstrap-hero.png",
          buttonText: "Our Approach",
        },
        {
          id: "tailwind",
          title: "Tailwind CSS",
          description: "Utility-first CSS framework for building custom designs quickly with low-level utility classes.",
          heroImage: "/lovable-uploads/tailwind-css-hero.jpeg",
          buttonText: "Design System",
        },
        {
          id: "sass",
          title: "SASS",
          description: "CSS preprocessor that adds variables, nesting, and functions for more maintainable and organized stylesheets.",
          heroImage: "/lovable-uploads/sass-hero.png",
          buttonText: "Advanced CSS",
        }
      ]
    },
    {
      category: "Design Tools",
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
          buttonText: "Our Designs",
        },
        {
          id: "figma",
          title: "Figma",
          description: "Collaborative interface design tool for creating wireframes, prototypes, and high-fidelity UI/UX designs with real-time team collaboration.",
          heroImage: "/lovable-uploads/figma-hero.jpg",
          buttonText: "UI/UX Work",
        },
        {
          id: "adobe-xd",
          title: "Adobe XD",
          description: "All-in-one UX/UI design platform for designing websites and mobile apps, creating interactive prototypes, and sharing designs with teams.",
          heroImage: "/lovable-uploads/adobe-xd-hero.jpg",
          buttonText: "Design Work",
        },
        {
          id: "photoshop",
          title: "Photoshop",
          description: "Professional image editing and manipulation software for creating stunning visuals, photo retouching, and digital artwork.",
          heroImage: "/lovable-uploads/photoshop-hero.jpeg",
          buttonText: "Our Graphics",
        },
        {
          id: "ai",
          title: "Artificial Intelligence",
          description: "Leveraging AI technologies and machine learning for intelligent automation, data analysis, and innovative solutions.",
          heroImage: "/lovable-uploads/ai-hero.jpeg",
          buttonText: "AI Integration",
        }
      ]
    },
    {
      category: "Database Tools",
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
        },
        {
          id: "api",
          title: "API",
          description: "Application Programming Interfaces that enable different software systems to communicate and share data seamlessly.",
          heroImage: "/lovable-uploads/api-hero.jpg",
          buttonText: "Integration Work",
        },
        {
          id: "github",
          title: "Github",
          description: "Version control platform for hosting code repositories, collaborating with teams, and managing project workflows.",
          heroImage: "/lovable-uploads/github-hero.jpeg",
          buttonText: "Our Repositories",
        },
        {
          id: "gitlab",
          title: "Gitlab",
          description: "DevOps platform providing version control, CI/CD pipelines, and project management tools in one unified system.",
          heroImage: "/lovable-uploads/gitlab-hero.jpg",
          buttonText: "DevOps Projects",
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
    <section className="py-16 md:py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="scroll-reveal-up max-w-7xl mx-auto mb-10">
          <p className="section-tab">Tech stack</p>
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-4">
            Tools &amp; skills
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl leading-relaxed">
            Mastering industry-leading tools and programming languages to deliver 
            exceptional digital solutions tailored to your needs.
          </p>
        </div>

        {/* Sliding Hero Images */}
        <div className="scroll-zoom-settle max-w-7xl mx-auto mb-12 relative overflow-hidden rounded-lg h-[220px] md:h-[340px]">
          <div
            className="flex h-full transition-transform duration-1000 ease-in-out"
            style={{ transform: `translate3d(-${mainHeroSlide * 100}%, 0, 0)` }}
          >
            {mainHeroImages.map((img, imgIndex) => (
              <div key={imgIndex} className="h-full flex-[0_0_100%]">
                <img
                  src={img}
                  alt={`Tech Stack Hero ${imgIndex + 1}`}
                  className="h-full w-full object-cover"
                  loading={imgIndex === 0 ? "eager" : "lazy"}
                />
              </div>
            ))}
          </div>
        </div>

        {showLogos && <TechLogos className="max-w-7xl mx-auto -mt-8 mb-12" />}

        <div className="max-w-7xl mx-auto space-y-14">
          {techCategories.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              {/* Sliding Hero Images */}
              {category.heroImages && category.heroImages.length > 0 && (
                <CategoryCarousel images={category.heroImages} categoryName={category.category} />
              )}
              <h3 className="scroll-reveal-up text-xl md:text-2xl font-semibold text-foreground mb-6">
                {category.category}
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {category.technologies.map((tech, index) => (
                  <TechCard 
                    key={tech.id} 
                    title={tech.title} 
                    description={tech.description} 
                    techId={tech.id} 
                    heroImage={tech.heroImage}
                    index={index}
                    buttonText={tech.buttonText}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;
