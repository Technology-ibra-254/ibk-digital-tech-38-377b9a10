import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Navigation from "@/components/Navigation";
import SubpageFooter from "@/components/SubpageFooter";

import { useScrollReveal } from "@/hooks/useScrollReveal";

interface TechInfo {
  title: string;
  category: string;
  description: string;
  detailedDescription: string;
  useCases: string[];
  advantages: string[];
  myExperience: string;
  projects: string[];
  heroImage?: string;
  ctaTitle: string;
  ctaDescription: string;
  layoutStyle?: 'overview-grid' | 'sidebar' | 'stacked' | 'magazine' | 'compact' | 'full-width';
}

// Color mapping for each technology
const techColors: Record<string, string> = {
  javascript: "#EAB308", // yellow-500
  java: "#EA580C", // orange-600
  php: "#9333EA", // purple-600
  react: "#06B6D4", // cyan-500
  vue: "#16A34A", // green-600
  nodejs: "#15803D", // green-700
  jquery: "#2563EB", // blue-600
  bootstrap: "#7C3AED", // purple-700
  tailwind: "#0891B2", // cyan-600
  html5: "#F97316", // orange-500
  css: "#3B82F6", // blue-500
  sass: "#DB2777", // pink-600
  canva: "#22D3EE", // cyan-400
  figma: "#A855F7", // purple-500
  "adobe-xd": "#EC4899", // pink-500
  photoshop: "#2563EB", // blue-600
  ai: "#C084FC", // purple-400
  sql: "#3B82F6", // blue-500
  api: "#10B981", // green-500
  github: "#111827", // gray-900
  gitlab: "#EA580C" // orange-600
};

const techData: Record<string, TechInfo> = {
  vue: {
    title: "Vue.js",
    category: "Frontend Framework",
    description: "Progressive JavaScript framework for building user interfaces",
    detailedDescription: "Vue.js is a progressive, incrementally-adoptable JavaScript framework for building web interfaces. With an approachable core library focused on the view layer and an ecosystem that supports advanced features, Vue enables developers to create sophisticated single-page applications with ease.",
    useCases: [
      "Single-page applications (SPAs)",
      "Progressive web apps (PWAs)",
      "Interactive user interfaces",
      "Component-based architectures",
      "Real-time dashboards"
    ],
    advantages: [
      "Gentle learning curve and clear documentation",
      "Flexible and incrementally adoptable",
      "Reactive data binding system",
      "Powerful component system",
      "Excellent performance with virtual DOM"
    ],
    myExperience: "We've worked with Vue.js to build dynamic and responsive user interfaces. Its intuitive API and component-based architecture make it a pleasure to work with for creating maintainable applications.",
    projects: [
      "Built a real-time analytics dashboard using Vue.js with reactive data visualization",
      "Developed a full-featured e-commerce SPA with Vue Router and Vuex state management"
    ],
    heroImage: "/lovable-uploads/vue-hero.jpg",
    ctaTitle: "Ready to build reactive interfaces?",
    ctaDescription: "Let's create a dynamic, component-based application with Vue.js that delivers exceptional user experiences."
  },
  canva: {
    title: "Canva",
    category: "Design Tool",
    description: "Quick graphic design tool for creating social media posts, presentations, and marketing materials with drag-and-drop simplicity.",
    heroImage: "/lovable-uploads/canva-hero-new.webp",
    detailedDescription: "Canva is a user-friendly graphic design platform that democratizes design by making it accessible to everyone. With its intuitive drag-and-drop interface, vast library of templates, and powerful editing tools, Canva enables rapid creation of professional-quality graphics without requiring extensive design experience.",
    useCases: [
      "Social media graphics and post designs",
      "Marketing materials and promotional content",
      "Presentations and pitch decks",
      "Business cards and branding materials",
      "Infographics and data visualizations",
      "Video content and animations"
    ],
    advantages: [
      "Intuitive drag-and-drop interface",
      "Extensive template library",
      "Cloud-based collaboration",
      "Brand kit for consistent branding",
      "Quick turnaround for projects",
      "Affordable pricing options"
    ],
    myExperience: "We use Canva extensively for rapid prototyping of marketing materials and social media content. It's our go-to tool for client presentations and quick design iterations. The platform's collaborative features make it easy to work with clients in real-time.",
    projects: [
      "Social media campaigns for multiple clients",
      "Marketing materials for product launches",
      "Presentation decks for business pitches",
      "Brand identity packages for small businesses"
    ],
    ctaTitle: "Need eye-catching designs fast?",
    ctaDescription: "Let's create stunning marketing materials and social media content with Canva that captures attention and drives engagement."
  },
  figma: {
    title: "Figma",
    category: "UI/UX Design Tool",
    description: "Collaborative interface design tool for creating wireframes, prototypes, and high-fidelity UI/UX designs with real-time team collaboration.",
    heroImage: "/lovable-uploads/figma-hero.jpg",
    detailedDescription: "Figma is a powerful cloud-based design tool that revolutionizes the way teams collaborate on interface design. It combines the power of traditional design tools with real-time collaboration features, making it the industry standard for modern UI/UX design workflows.",
    useCases: [
      "Website and mobile app interface design",
      "Interactive prototypes and user flows",
      "Design systems and component libraries",
      "Wireframing and low-fidelity mockups",
      "User experience testing and feedback",
      "Team collaboration and design handoff"
    ],
    advantages: [
      "Real-time multiplayer collaboration",
      "Browser-based, no installation required",
      "Powerful prototyping capabilities",
      "Component and variant systems",
      "Developer handoff with code export",
      "Version history and branching"
    ],
    myExperience: "Figma is our primary tool for all UI/UX design work. We've built complete design systems and interactive prototypes for web and mobile applications. The collaboration features have streamlined our workflow with developers and clients significantly.",
    projects: [
      "Complete website redesigns with interactive prototypes",
      "Mobile app UI/UX for iOS and Android",
      "Design systems for enterprise applications",
      "Dashboard and admin panel interfaces"
    ],
    ctaTitle: "Want professional UI/UX design?",
    ctaDescription: "Let's collaborate in Figma to create beautiful, user-friendly interfaces with interactive prototypes that bring your vision to life."
  },
  "adobe-xd": {
    title: "Adobe XD",
    category: "UI/UX Design Tool",
    description: "All-in-one UX/UI design platform for designing websites and mobile apps, creating interactive prototypes, and sharing designs with teams.",
    heroImage: "/lovable-uploads/adobe-xd-hero.jpg",
    detailedDescription: "Adobe XD is a comprehensive design and prototyping tool for creating user experiences across web and mobile platforms. Part of the Adobe Creative Cloud suite, it offers powerful features for wireframing, visual design, interaction design, and collaboration.",
    useCases: [
      "Website and mobile app design",
      "Interactive prototypes with transitions",
      "Design systems and shared libraries",
      "Wireframing and user flows",
      "Voice prototyping and interactions",
      "Design specs and developer handoff"
    ],
    advantages: [
      "Seamless Adobe Creative Cloud integration",
      "Fast performance and responsive interface",
      "Advanced prototyping with auto-animate",
      "Repeat grid for efficient layouts",
      "Voice prototyping capabilities",
      "Co-editing and shared cloud documents"
    ],
    myExperience: "We use Adobe XD for creating interactive prototypes and design systems that integrate seamlessly with other Adobe tools. Its auto-animate feature is excellent for demonstrating complex interactions and micro-animations.",
    projects: [
      "Mobile app prototypes with advanced interactions",
      "Responsive web design systems",
      "Interactive product demos and presentations",
      "Voice UI prototypes for smart devices"
    ],
    ctaTitle: "Need professional design and prototyping?",
    ctaDescription: "Let's use Adobe XD to create stunning designs and interactive prototypes that showcase your product's full potential."
  },
  photoshop: {
    title: "Photoshop",
    category: "Image Editing Software",
    description: "Professional image editing and manipulation software for creating stunning visuals, photo retouching, and digital artwork.",
    heroImage: "/lovable-uploads/photoshop-hero.jpeg",
    detailedDescription: "Adobe Photoshop is the industry-standard raster graphics editor used by professionals worldwide. With its comprehensive suite of tools for photo editing, digital painting, and graphic design, Photoshop offers unmatched power and precision for visual content creation.",
    useCases: [
      "Professional photo retouching and enhancement",
      "Digital art and illustration creation",
      "Web graphics and UI elements",
      "Photo manipulation and compositing",
      "Print design and advertising materials",
      "Mockups and visual presentations"
    ],
    advantages: [
      "Industry-standard professional tool",
      "Extensive editing capabilities",
      "Advanced layer and masking system",
      "Powerful selection and retouching tools",
      "Support for various file formats",
      "Integration with Adobe Creative Cloud"
    ],
    myExperience: "We leverage Photoshop for all high-end image editing, creating custom graphics, and preparing assets for web and print. Our expertise includes photo manipulation, color correction, and creating polished marketing visuals.",
    projects: [
      "Product photography editing for e-commerce",
      "Marketing campaign visuals and hero images",
      "Website graphics and custom illustrations",
      "Brand photography and portrait retouching"
    ],
    ctaTitle: "Need stunning visual content?",
    ctaDescription: "Let's use Photoshop to create professional-grade images, custom graphics, and eye-catching marketing visuals for your brand."
  },
  ai: {
    title: "Artificial Intelligence",
    category: "Emerging Technology",
    description: "Leveraging AI technologies and machine learning for intelligent automation, data analysis, and innovative solutions.",
    heroImage: "/lovable-uploads/ai-hero.jpeg",
    detailedDescription: "Artificial Intelligence represents the cutting edge of technology, enabling machines to learn, reason, and make decisions. From natural language processing to computer vision, AI is transforming how we build software solutions and solve complex problems.",
    useCases: [
      "Intelligent chatbots and virtual assistants",
      "Predictive analytics and data insights",
      "Image recognition and computer vision",
      "Natural language processing applications",
      "Automated content generation",
      "Recommendation systems and personalization"
    ],
    advantages: [
      "Automates complex decision-making processes",
      "Provides data-driven insights",
      "Scales intelligent operations efficiently",
      "Improves user experience with personalization",
      "Reduces operational costs through automation",
      "Continuous learning and improvement"
    ],
    myExperience: "We integrate AI technologies into web applications to create intelligent, adaptive solutions. Our work includes implementing chatbots, recommendation systems, and leveraging AI APIs for enhanced functionality.",
    projects: [
      "AI-powered chatbot for customer service",
      "Intelligent content recommendation engine",
      "Automated image tagging and classification",
      "Natural language search functionality"
    ],
    ctaTitle: "Ready to integrate AI solutions?",
    ctaDescription: "Let's leverage artificial intelligence to create smart, automated systems that enhance user experience and drive business efficiency."
  },
  wix: {
    title: "WIX",
    category: "Website Builder",
    description: "Website builder platform for creating professional websites with customizable templates and drag-and-drop functionality.",
    heroImage: "/lovable-uploads/wix-hero.jpg",
    detailedDescription: "WIX is a versatile website building platform that allows users to create professional websites without coding knowledge. It offers a wide range of templates, a powerful drag-and-drop editor, and integrated features for e-commerce, blogging, and business management.",
    useCases: [
      "Small business websites and portfolios",
      "E-commerce stores and online shops",
      "Blog and content websites",
      "Landing pages and promotional sites",
      "Event websites and booking systems",
      "Restaurant and hospitality websites"
    ],
    advantages: [
      "No coding knowledge required",
      "Extensive template library",
      "Built-in SEO tools",
      "E-commerce integration",
      "Mobile-responsive designs",
      "App marketplace for extended functionality"
    ],
    myExperience: "We use WIX for clients who need quick deployment and easy content management. It's excellent for small businesses that want professional websites without the complexity of custom development.",
    projects: [
      "Business websites for local companies",
      "Portfolio sites for creative professionals",
      "E-commerce stores for small retailers",
      "Event and booking websites"
    ],
    ctaTitle: "Need a website quickly?",
    ctaDescription: "Let's use WIX to create a professional, easy-to-manage website that gets your business online fast."
  },
  html5: {
    title: "HTML5",
    category: "Markup Language",
    description: "The latest markup language standard for structuring web content, providing semantic elements and multimedia support.",
    heroImage: "/lovable-uploads/html5-hero-new.jpg",
    detailedDescription: "HTML5 is the fifth and current major version of HTML, the standard markup language for creating web pages. It introduces semantic elements, native audio and video support, canvas for graphics, and improved form controls, making it essential for modern web development.",
    useCases: [
      "Structuring web page content and layout",
      "Semantic markup for accessibility and SEO",
      "Embedding multimedia content",
      "Creating interactive canvas graphics",
      "Building progressive web applications",
      "Form creation and validation"
    ],
    advantages: [
      "Semantic elements for better structure",
      "Native multimedia support",
      "Improved accessibility features",
      "Better SEO optimization",
      "Canvas and SVG support",
      "Offline application support"
    ],
    myExperience: "HTML5 is the foundation of all our web development projects. We use semantic HTML to create well-structured, accessible, and SEO-friendly websites. Our expertise includes leveraging HTML5 APIs for advanced functionality.",
    projects: [
      "Progressive web applications",
      "Responsive websites with semantic markup",
      "Interactive web experiences with Canvas",
      "Accessible websites for diverse users"
    ],
    ctaTitle: "Building a modern website?",
    ctaDescription: "Let's use HTML5 to create a well-structured, accessible, and SEO-optimized foundation for your web presence."
  },
  css: {
    title: "CSS",
    category: "Styling Language",
    description: "Styling language that controls the visual presentation of web pages, including layouts, colors, fonts, and animations.",
    heroImage: "/lovable-uploads/css-hero.jpeg",
    detailedDescription: "Cascading Style Sheets (CSS) is the language used to describe the presentation of web pages. Modern CSS3 includes powerful features like flexbox, grid, animations, and transitions, enabling the creation of beautiful, responsive designs without JavaScript.",
    useCases: [
      "Responsive layout design",
      "Visual styling and theming",
      "Animations and transitions",
      "Typography and color management",
      "Grid and flexbox layouts",
      "Mobile-first design"
    ],
    advantages: [
      "Complete control over visual presentation",
      "Responsive design capabilities",
      "Animation without JavaScript",
      "CSS Grid and Flexbox for layouts",
      "Custom properties (variables)",
      "Browser support and compatibility"
    ],
    myExperience: "We're proficient in modern CSS3, including advanced layout techniques with Grid and Flexbox. We create responsive, mobile-first designs and leverage CSS animations for engaging user experiences.",
    projects: [
      "Responsive websites with complex layouts",
      "Animated UI components and interactions",
      "Custom design systems and themes",
      "Mobile-first web applications"
    ],
    ctaTitle: "Want beautiful, responsive styling?",
    ctaDescription: "Let's use modern CSS to create visually stunning, mobile-first designs with smooth animations that captivate users."
  },
  javascript: {
    title: "JavaScript",
    category: "Programming Language",
    description: "Powerful programming language that adds interactivity and dynamic functionality to websites and web applications.",
    heroImage: "/lovable-uploads/javascript-hero-new.png",
    detailedDescription: "JavaScript is the programming language of the web, enabling interactive and dynamic user experiences. As a versatile, high-level language, it powers everything from simple website interactions to complex single-page applications and server-side development.",
    useCases: [
      "Interactive web applications",
      "Dynamic content updates",
      "Form validation and processing",
      "API integration and data fetching",
      "Browser automation and manipulation",
      "Single-page applications (SPAs)"
    ],
    advantages: [
      "Runs in all modern browsers",
      "Versatile for front-end and back-end",
      "Large ecosystem and community",
      "Asynchronous programming support",
      "Event-driven architecture",
      "Extensive library and framework support"
    ],
    myExperience: "JavaScript is our primary programming language for web development. We use modern ES6+ features, async/await patterns, and functional programming principles to build robust applications.",
    projects: [
      "Interactive web applications with dynamic content",
      "Real-time data visualization dashboards",
      "Single-page applications with complex state",
      "API integrations and data processing"
    ],
    ctaTitle: "Need interactive web features?",
    ctaDescription: "Let's harness JavaScript to build dynamic, responsive applications that deliver exceptional user experiences."
  },
  jquery: {
    title: "jQuery",
    category: "JavaScript Library",
    description: "JavaScript library that simplifies DOM manipulation, event handling, and AJAX operations for faster development.",
    heroImage: "/lovable-uploads/jquery-hero.jpg",
    detailedDescription: "jQuery is a fast, small, and feature-rich JavaScript library that simplifies HTML document traversal, event handling, animation, and Ajax. While modern frameworks have reduced its necessity, it remains valuable for legacy projects and quick prototyping.",
    useCases: [
      "Simplified DOM manipulation",
      "Cross-browser compatibility",
      "AJAX requests and data loading",
      "Event handling and delegation",
      "Animation and effects",
      "Plugin ecosystem integration"
    ],
    advantages: [
      "Simplifies JavaScript syntax",
      "Excellent cross-browser support",
      "Large plugin ecosystem",
      "Easy DOM traversal and manipulation",
      "Simplified AJAX operations",
      "Quick prototyping capabilities"
    ],
    myExperience: "We use jQuery primarily for maintaining legacy projects and for rapid prototyping. It's excellent for adding quick interactions without the overhead of larger frameworks.",
    projects: [
      "Legacy website maintenance and updates",
      "Quick prototypes and proof-of-concepts",
      "WordPress theme development",
      "Interactive landing pages"
    ],
    ctaTitle: "Maintaining legacy code?",
    ctaDescription: "Let's use jQuery to update and maintain your existing projects with efficient DOM manipulation and cross-browser compatibility."
  },
  nodejs: {
    title: "Node.js",
    category: "JavaScript Runtime",
    description: "JavaScript runtime environment for building fast, scalable server-side applications and backend services.",
    heroImage: "/lovable-uploads/nodejs-hero-new.png",
    detailedDescription: "Node.js is a powerful JavaScript runtime built on Chrome's V8 engine that enables server-side JavaScript execution. It's designed for building scalable network applications and is particularly well-suited for real-time, data-intensive applications.",
    useCases: [
      "RESTful API development",
      "Real-time applications (chat, gaming)",
      "Microservices architecture",
      "Server-side rendering",
      "Command-line tools and utilities",
      "Backend services and APIs"
    ],
    advantages: [
      "JavaScript on both client and server",
      "Non-blocking We/O for high performance",
      "Large npm package ecosystem",
      "Excellent for real-time applications",
      "Scalable and efficient",
      "Active community support"
    ],
    myExperience: "We build robust backend services with Node.js, specializing in RESTful APIs, authentication systems, and real-time applications. We're experienced with Express.js and various Node.js frameworks.",
    projects: [
      "RESTful APIs for web and mobile apps",
      "Real-time chat and notification systems",
      "Authentication and user management systems",
      "Data processing and automation tools"
    ],
    ctaTitle: "Need powerful backend solutions?",
    ctaDescription: "Let's build scalable, high-performance server-side applications with Node.js that handle complex data and real-time operations."
  },
  bootstrap: {
    title: "Bootstrap",
    category: "CSS Framework",
    description: "Popular CSS framework providing pre-built responsive components and grid system for rapid web development.",
    heroImage: "/lovable-uploads/bootstrap-hero.png",
    detailedDescription: "Bootstrap is the world's most popular front-end framework for building responsive, mobile-first websites. It provides a comprehensive collection of pre-styled components, a powerful grid system, and JavaScript plugins for common UI patterns.",
    useCases: [
      "Responsive website layouts",
      "Admin dashboards and panels",
      "Rapid prototyping",
      "Business websites and landing pages",
      "Mobile-first applications",
      "Internal tools and applications"
    ],
    advantages: [
      "Comprehensive component library",
      "Responsive grid system",
      "Mobile-first approach",
      "Customizable with Sass variables",
      "Extensive documentation",
      "Large community and resources"
    ],
    myExperience: "We use Bootstrap for rapid prototyping and building responsive layouts quickly. It's our framework of choice for admin dashboards and internal tools where speed of development is crucial.",
    projects: [
      "Admin dashboards and control panels",
      "Business websites and portfolios",
      "Rapid prototypes and MVPs",
      "Internal business applications"
    ],
    ctaTitle: "Want rapid development?",
    ctaDescription: "Let's use Bootstrap to create responsive, professional websites and dashboards quickly with pre-built components."
  },
  tailwind: {
    title: "Tailwind CSS",
    category: "CSS Framework",
    description: "Utility-first CSS framework for building custom designs quickly with low-level utility classes.",
    heroImage: "/lovable-uploads/tailwind-css-hero.jpeg",
    detailedDescription: "Tailwind CSS is a utility-first CSS framework that provides low-level utility classes to build custom designs directly in your markup. Unlike traditional frameworks, it doesn't impose design decisions, giving you complete creative freedom while maintaining consistency.",
    useCases: [
      "Custom design implementations",
      "Component-based architectures",
      "Rapid UI development",
      "Design system creation",
      "Responsive layouts",
      "Modern web applications"
    ],
    advantages: [
      "Highly customizable and flexible",
      "No opinionated design decisions",
      "Excellent performance with purging",
      "Responsive design utilities",
      "Active development and community",
      "JIT compiler for optimal output"
    ],
    myExperience: "Tailwind CSS is our preferred framework for modern web development. We use it to build custom, responsive designs efficiently. This very portfolio is built with Tailwind CSS, showcasing its power and flexibility.",
    projects: [
      "Modern web applications and SPAs",
      "Custom design systems",
      "E-commerce platforms",
      "This portfolio website"
    ],
    ctaTitle: "Need custom designs fast?",
    ctaDescription: "Let's build beautiful, unique interfaces with Tailwind CSS that perfectly match your brand while maintaining excellent performance."
  },
  sass: {
    title: "SASS",
    category: "CSS Preprocessor",
    description: "CSS preprocessor that adds variables, nesting, and functions for more maintainable and organized stylesheets.",
    heroImage: "/lovable-uploads/sass-hero.png",
    detailedDescription: "SASS (Syntactically Awesome Style Sheets) is a CSS preprocessor that extends CSS with features like variables, nesting, mixins, and functions. It helps write more maintainable and organized stylesheets, especially in large projects.",
    useCases: [
      "Large-scale stylesheet organization",
      "Theme and variable management",
      "Reusable style mixins",
      "Complex CSS calculations",
      "Modular stylesheet architecture",
      "Design system implementation"
    ],
    advantages: [
      "Variables for consistent theming",
      "Nesting for better organization",
      "Mixins for reusable styles",
      "Functions and calculations",
      "Modular file structure",
      "Better code maintainability"
    ],
    myExperience: "We use SASS to structure complex stylesheets with variables, mixins, and modular architecture. It's essential for maintaining large projects and creating flexible design systems.",
    projects: [
      "Design systems with theming",
      "Large-scale web applications",
      "Component libraries",
      "Enterprise websites"
    ],
    ctaTitle: "Want better CSS organization?",
    ctaDescription: "Let's use SASS to create maintainable, scalable stylesheets with variables, mixins, and modular architecture for your project."
  },
  react: {
    title: "React.js",
    category: "JavaScript Library",
    description: "Modern JavaScript library for building user interfaces with reusable components and efficient rendering.",
    heroImage: "/lovable-uploads/react-hero.jpg",
    detailedDescription: "React is a powerful JavaScript library for building user interfaces, developed and maintained by Meta. It revolutionizes web development with its component-based architecture, virtual DOM, and declarative approach to building interactive UIs.",
    useCases: [
      "Single-page applications (SPAs)",
      "Progressive web applications",
      "Dynamic user interfaces",
      "Mobile applications (React Native)",
      "Component-based architectures",
      "Real-time data applications"
    ],
    advantages: [
      "Component reusability",
      "Virtual DOM for performance",
      "Large ecosystem and community",
      "React Hooks for state management",
      "Server-side rendering support",
      "Strong developer tools"
    ],
    myExperience: "React is our primary framework for building modern web applications. We're proficient with React Hooks, state management, and performance optimization. This portfolio is built entirely with React, demonstrating our expertise.",
    projects: [
      "Single-page applications",
      "E-commerce platforms",
      "Real-time dashboards",
      "This portfolio website"
    ],
    ctaTitle: "Building modern React apps?",
    ctaDescription: "Let's create powerful, component-based applications with React that deliver smooth user experiences and optimal performance."
  },
  java: {
    title: "Java",
    category: "Programming Language",
    description: "Object-oriented programming language used for building enterprise applications, Android apps, and backend systems.",
    heroImage: "/lovable-uploads/java-hero-new.jpg",
    detailedDescription: "Java is a versatile, object-oriented programming language that has been a cornerstone of enterprise development for decades. Known for its 'write once, run anywhere' philosophy, Java powers everything from Android apps to large-scale enterprise systems.",
    useCases: [
      "Enterprise application development",
      "Android mobile applications",
      "Backend services and APIs",
      "Microservices architecture",
      "Desktop applications",
      "Big data processing"
    ],
    advantages: [
      "Platform independence",
      "Strong typing and reliability",
      "Extensive standard library",
      "Robust security features",
      "Excellent performance",
      "Large enterprise ecosystem"
    ],
    myExperience: "We use Java for building robust backend systems and enterprise applications. Our experience includes Spring Boot for microservices and Java for Android development.",
    projects: [
      "Enterprise backend systems",
      "RESTful API services",
      "Microservices architectures",
      "Data processing applications"
    ],
    ctaTitle: "Need enterprise-grade solutions?",
    ctaDescription: "Let's build robust, scalable backend systems with Java that handle complex business logic and high-performance requirements."
  },
  api: {
    title: "API Integration",
    category: "Development Skill",
    description: "Application Programming Interfaces that enable different software systems to communicate and share data seamlessly.",
    heroImage: "/lovable-uploads/api-hero.jpg",
    detailedDescription: "APIs (Application Programming Interfaces) are the backbone of modern web development, enabling different applications to communicate and share data. We specialize in both consuming third-party APIs and building custom APIs for various applications.",
    useCases: [
      "Third-party service integration",
      "Microservices communication",
      "Mobile app backends",
      "Data synchronization",
      "Payment processing",
      "Social media integration"
    ],
    advantages: [
      "Seamless system integration",
      "Reusable services",
      "Platform independence",
      "Scalable architecture",
      "Data standardization",
      "Efficient development"
    ],
    myExperience: "We have extensive experience building RESTful APIs and integrating various third-party services including payment gateways, social media APIs, and cloud services. We focus on security, performance, and proper documentation.",
    projects: [
      "Custom RESTful API development",
      "Payment gateway integrations",
      "Social media API integrations",
      "Cloud service implementations"
    ],
    ctaTitle: "Need seamless integrations?",
    ctaDescription: "Let's connect your systems with powerful API integrations that enable smooth data flow and third-party service connections."
  },
  php: {
    title: "PHP",
    category: "Programming Language",
    description: "Server-side scripting language for building dynamic websites, content management systems, and web applications.",
    heroImage: "/lovable-uploads/php-hero.jpg",
    detailedDescription: "PHP is a widely-used server-side scripting language designed for web development. It powers a significant portion of the web, including popular platforms like WordPress, and remains a solid choice for building dynamic websites and applications.",
    useCases: [
      "Content management systems (WordPress, Drupal)",
      "E-commerce platforms",
      "Dynamic website development",
      "RESTful API development",
      "Database-driven applications",
      "Custom web applications"
    ],
    advantages: [
      "Easy to learn and use",
      "Excellent web hosting support",
      "Large community and resources",
      "Strong database integration",
      "Mature ecosystem",
      "Cost-effective development"
    ],
    myExperience: "We use PHP for custom web applications, WordPress development, and building dynamic websites. Our expertise includes modern PHP practices with frameworks and custom CMS development.",
    projects: [
      "Custom WordPress themes and plugins",
      "E-commerce websites",
      "Custom content management systems",
      "Dynamic web applications"
    ],
    ctaTitle: "Building dynamic PHP applications?",
    ctaDescription: "Let's create powerful, database-driven websites and custom CMSs with PHP that handle your content management needs efficiently."
  },
  sql: {
    title: "SQL",
    category: "Database Language",
    description: "Database query language for managing and manipulating relational databases, storing and retrieving data efficiently.",
    heroImage: "/lovable-uploads/sql-hero.png",
    detailedDescription: "SQL (Structured Query Language) is the standard language for managing relational databases. It's essential for storing, retrieving, updating, and managing data in database systems like MySQL, PostgreSQL, and SQL Server.",
    useCases: [
      "Database design and management",
      "Data querying and retrieval",
      "Database optimization",
      "Data analysis and reporting",
      "Transaction management",
      "Data integrity enforcement"
    ],
    advantages: [
      "Industry-standard language",
      "Powerful data manipulation",
      "ACID compliance",
      "Excellent performance",
      "Strong data integrity",
      "Mature and reliable"
    ],
    myExperience: "We're proficient in SQL database design, query optimization, and data management. We work with MySQL and PostgreSQL for building efficient, scalable database solutions.",
    projects: [
      "Database schema design and optimization",
      "Complex query development",
      "Data migration and transformation",
      "Reporting and analytics systems"
    ],
    ctaTitle: "Managing complex databases?",
    ctaDescription: "Let's design and optimize SQL databases that efficiently store, retrieve, and manage your data with optimal performance."
  },
  github: {
    title: "Github",
    category: "Version Control Platform",
    description: "Version control platform for hosting code repositories, collaborating with teams, and managing project workflows.",
    heroImage: "/lovable-uploads/github-hero.jpeg",
    detailedDescription: "GitHub is the world's leading platform for version control and collaboration. It allows developers to host code repositories, track changes, collaborate with teams, and manage project workflows using Git version control system.",
    useCases: [
      "Source code management",
      "Team collaboration",
      "Code review and pull requests",
      "Project documentation",
      "CI/CD pipelines",
      "Open source contributions"
    ],
    advantages: [
      "Industry-standard platform",
      "Excellent collaboration features",
      "Integrated CI/CD with Actions",
      "Large developer community",
      "Project management tools",
      "Free for public repositories"
    ],
    myExperience: "We use GitHub daily for version control, collaboration, and project management. We're proficient with Git workflows, branching strategies, and GitHub Actions for continuous integration.",
    projects: [
      "All development projects with version control",
      "Open source contributions",
      "Team collaboration and code reviews",
      "Automated deployments with GitHub Actions"
    ],
    ctaTitle: "Need version control & collaboration?",
    ctaDescription: "Let's set up efficient Git workflows and collaboration systems with GitHub to manage your codebase and team projects effectively."
  },
  gitlab: {
    title: "Gitlab",
    category: "DevOps Platform",
    description: "DevOps platform providing version control, CI/CD pipelines, and project management tools in one unified system.",
    heroImage: "/lovable-uploads/gitlab-hero.jpg",
    detailedDescription: "GitLab is a complete DevOps platform delivered as a single application. It provides Git repository management, CI/CD pipelines, security scanning, and project management tools, making it a comprehensive solution for the entire development lifecycle.",
    useCases: [
      "Version control and repository hosting",
      "CI/CD pipeline automation",
      "DevOps workflows",
      "Security scanning and testing",
      "Project management and tracking",
      "Container registry"
    ],
    advantages: [
      "Complete DevOps platform",
      "Built-in CI/CD pipelines",
      "Self-hosting options",
      "Integrated security features",
      "Project management tools",
      "Container registry included"
    ],
    myExperience: "We use GitLab for enterprise projects requiring comprehensive DevOps workflows. We're experienced with GitLab CI/CD pipelines, merge requests, and project management features.",
    projects: [
      "Enterprise development workflows",
      "Automated CI/CD pipelines",
      "Team collaboration and code reviews",
      "DevOps automation"
    ],
    ctaTitle: "Need complete DevOps solutions?",
    ctaDescription: "Let's implement GitLab for your enterprise workflows with integrated CI/CD, security scanning, and comprehensive project management."
  }
};

const TechDetail = () => {
  const { techId } = useParams<{ techId: string }>();
  const navigate = useNavigate();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  useScrollReveal();

  // Scroll to top when page loads or techId changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [techId]);

  const tech = techId ? techData[techId] : null;
  const accentColor = techId ? techColors[techId] || "#001F3F" : "#001F3F"; // Default to tech-navy

  const handleWhatsAppContact = () => {
    const message = encodeURIComponent(`Hi! We're interested in discussing ${tech?.title} for our project.`);
    window.open(`https://wa.me/254758444760?text=${message}`, '_blank');
    setIsDialogOpen(false);
  };

  const handleEmailContact = () => {
    setIsDialogOpen(false);
    navigate('/booking');
  };

  if (!tech) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Technology Not Found</h1>
          <Button onClick={() => {
            navigate('/');
            setTimeout(() => {
              const toolsSection = document.getElementById('tools');
              if (toolsSection) {
                toolsSection.scrollIntoView({ behavior: 'smooth' });
              }
            }, 100);
          }}>
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-[10rem] md:pt-[8.5rem] pb-16 relative overflow-hidden scroll-reveal-up">
        {/* Background Image */}
        {tech.heroImage && (
          <div 
            className="absolute inset-0 z-0"
            style={{
              backgroundImage: `url(${tech.heroImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          >
            {/* Black and blue gradient overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/50 to-black/50" style={{ backgroundColor: `${accentColor}40` }}></div>
          </div>
        )}
        
        {/* Fallback gradient if no hero image */}
        {!tech.heroImage && (
          <div className="absolute inset-0 z-0 bg-gradient-to-br from-black to-black" style={{ backgroundColor: accentColor }}></div>
        )}
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block px-4 py-2 rounded-full mb-6" style={{ backgroundColor: `${accentColor}33` }}>
              <span className="font-semibold font-nunito" style={{ color: accentColor }}>{tech.category}</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white font-poppins drop-shadow-lg">
              {tech.title}
            </h1>
            <p className="text-xl text-white/90 font-nunito drop-shadow-md">
              {tech.description}
            </p>
          </div>
        </div>
      </section>

      {/* Content Section - Unique layout per tech category */}
      <section className="py-20 bg-background scroll-reveal-up">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto space-y-12">
            
            {/* Overview - varies by category */}
            <div className="scroll-reveal stagger-2">
              {tech.category.includes('Framework') || tech.category.includes('Library') ? (
                <>
                  <h2 className="text-3xl font-bold mb-6 text-foreground font-poppins">Why {tech.title}?</h2>
                  <div className="p-6 border-l-4" style={{ borderColor: accentColor, backgroundColor: `${accentColor}08` }}>
                    <p className="text-lg text-foreground/80 leading-relaxed font-nunito">
                      {tech.detailedDescription}
                    </p>
                  </div>
                </>
              ) : tech.category.includes('Design') ? (
                <>
                  <h2 className="text-3xl font-bold mb-6 text-foreground font-poppins">About {tech.title}</h2>
                  <p className="text-lg text-foreground/80 leading-relaxed font-nunito mb-4">
                    {tech.detailedDescription}
                  </p>
                  <div className="h-1 w-20" style={{ backgroundColor: accentColor }} />
                </>
              ) : tech.category.includes('Language') || tech.category.includes('Runtime') ? (
                <>
                  <h2 className="text-3xl font-bold mb-6 text-foreground font-poppins">Deep Dive into {tech.title}</h2>
                  <div className="grid md:grid-cols-3 gap-4 mb-6">
                    <div className="md:col-span-2">
                      <p className="text-lg text-foreground/80 leading-relaxed font-nunito">{tech.detailedDescription}</p>
                    </div>
                    <div className="p-4 border" style={{ borderColor: `${accentColor}40`, backgroundColor: `${accentColor}08` }}>
                      <p className="text-sm font-bold text-foreground font-poppins mb-1">Category</p>
                      <p className="text-foreground/70 font-nunito text-sm">{tech.category}</p>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <h2 className="text-3xl font-bold mb-6 text-foreground font-poppins">Overview</h2>
                  <p className="text-lg text-foreground/80 leading-relaxed font-nunito">{tech.detailedDescription}</p>
                </>
              )}
            </div>

            {/* Use Cases - varies */}
            <div className="scroll-reveal stagger-3">
              {tech.category.includes('Framework') || tech.category.includes('Library') ? (
                <>
                  <h2 className="text-3xl font-bold mb-6 text-foreground font-poppins">What We Build With It</h2>
                  <div className="space-y-3">
                    {tech.useCases.map((useCase, index) => (
                      <div key={index} className="flex items-start gap-4 p-3" style={{ backgroundColor: index % 2 === 0 ? `${accentColor}08` : 'transparent' }}>
                        <div className="w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ backgroundColor: accentColor }}>
                          {index + 1}
                        </div>
                        <span className="text-foreground/80 font-nunito pt-1.5">{useCase}</span>
                      </div>
                    ))}
                  </div>
                </>
              ) : tech.category.includes('Design') ? (
                <>
                  <h2 className="text-3xl font-bold mb-6 text-foreground font-poppins">Where We Use {tech.title}</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {tech.useCases.map((useCase, index) => (
                      <div key={index} className="p-4 text-center border border-border/20 hover:shadow-md transition-shadow">
                        <span className="text-foreground/80 font-nunito text-sm">{useCase}</span>
                      </div>
                    ))}
                  </div>
                </>
              ) : tech.category.includes('Language') || tech.category.includes('Runtime') ? (
                <>
                  <h2 className="text-3xl font-bold mb-6 text-foreground font-poppins">Real-World Applications</h2>
                  <div className="relative pl-8 border-l-2" style={{ borderColor: accentColor }}>
                    {tech.useCases.map((useCase, index) => (
                      <div key={index} className="mb-5 relative">
                        <div className="absolute -left-[2.55rem] top-1 w-4 h-4 rounded-full border-2 bg-background" style={{ borderColor: accentColor }} />
                        <span className="text-foreground/80 font-nunito">{useCase}</span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <h2 className="text-3xl font-bold mb-6 text-foreground font-poppins">Common Use Cases</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {tech.useCases.map((useCase, index) => (
                      <div key={index} className="flex items-start bg-background border border-border/20 p-4" style={{ borderColor: `${accentColor}80` }}>
                        <div className="w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0" style={{ backgroundColor: accentColor }}></div>
                        <span className="text-foreground/80 font-nunito">{useCase}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Advantages - varies */}
            <div className="scroll-reveal stagger-4">
              {tech.category.includes('Framework') || tech.category.includes('Library') ? (
                <>
                  <h2 className="text-3xl font-bold mb-6 text-foreground font-poppins">Core Strengths</h2>
                  <div className="grid md:grid-cols-2 gap-3">
                    {tech.advantages.map((advantage, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 border border-border/20">
                        <div className="w-6 h-6 flex-shrink-0 flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: accentColor }}>✓</div>
                        <span className="text-foreground/80 font-nunito">{advantage}</span>
                      </div>
                    ))}
                  </div>
                </>
              ) : tech.category.includes('Design') ? (
                <>
                  <h2 className="text-3xl font-bold mb-6 text-foreground font-poppins">Why We Recommend It</h2>
                  <div className="space-y-2">
                    {tech.advantages.map((advantage, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 border-b border-border/10">
                        <div className="w-1.5 h-8" style={{ backgroundColor: accentColor }} />
                        <span className="text-foreground/80 font-nunito">{advantage}</span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <h2 className="text-3xl font-bold mb-6 text-foreground font-poppins">Key Advantages</h2>
                  <div className="space-y-3">
                    {tech.advantages.map((advantage, index) => (
                      <div key={index} className="flex items-start p-4 border-l-4" style={{ 
                        backgroundImage: `linear-gradient(to right, ${accentColor}1A, transparent)`,
                        borderColor: accentColor
                      }}>
                        <span className="text-foreground/80 font-nunito">{advantage}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Our Experience */}
            <div className="scroll-reveal stagger-5">
              <h2 className="text-3xl font-bold mb-6 text-foreground font-poppins">Our Experience</h2>
              <div className="border p-6" style={{ 
                backgroundColor: `${accentColor}0D`,
                borderColor: `${accentColor}33`
              }}>
                <p className="text-lg text-foreground/80 leading-relaxed font-nunito">
                  {tech.myExperience}
                </p>
              </div>
            </div>

            {/* Projects */}
            <div className="scroll-reveal stagger-6">
              <h2 className="text-3xl font-bold mb-6 text-foreground font-poppins">Projects Using {tech.title}</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {tech.projects.map((project, index) => (
                  <div key={index} className="bg-background border border-border/20 p-5 hover:shadow-lg transition-shadow" style={{ borderColor: `${accentColor}80` }}>
                    <div className="flex items-start">
                      <div className="w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0" style={{ backgroundColor: `${accentColor}33` }}>
                        <span className="font-bold font-poppins" style={{ color: accentColor }}>{index + 1}</span>
                      </div>
                      <span className="text-foreground/80 font-nunito">{project}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="scroll-reveal stagger-7 text-center pt-8">
              <div className="border p-8" style={{
                backgroundImage: `linear-gradient(to right, ${accentColor}1A, ${accentColor}1A)`,
                borderColor: `${accentColor}33`
              }}>
                <h3 className="text-2xl font-bold mb-4 text-foreground font-poppins">{tech.ctaTitle}</h3>
                <p className="text-foreground/70 mb-6 font-nunito">{tech.ctaDescription}</p>
                
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                  <DialogTrigger asChild>
                    <Button 
                      size="lg"
                      className="text-white font-bold font-poppins"
                      style={{ backgroundColor: accentColor }}
                    >
                      Get in Touch
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md bg-background border-border">
                    <DialogHeader>
                      <DialogTitle className="text-2xl font-bold text-foreground font-poppins">Choose Contact Method</DialogTitle>
                      <DialogDescription className="text-foreground/70 font-nunito">
                        How would you like to get in touch?
                      </DialogDescription>
                    </DialogHeader>
                    <div className="flex flex-col gap-4 py-4">
                      <Button
                        size="lg"
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-bold font-poppins"
                        onClick={handleWhatsAppContact}
                      >
                        <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                        </svg>
                        Contact via WhatsApp
                      </Button>
                      <Button
                        size="lg"
                        className="w-full font-bold font-poppins"
                        style={{ backgroundColor: accentColor }}
                        onClick={handleEmailContact}
                      >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        Send Email Message
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="scroll-reveal-up">
        <SubpageFooter />
      </section>
    </div>
  );
};

export default TechDetail;