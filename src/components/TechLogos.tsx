import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const LOGOS = [
  { id: "html5", name: "HTML5", image: "/lovable-uploads/html5-hero-new.jpg" },
  { id: "css", name: "CSS", image: "/lovable-uploads/css-hero.jpeg" },
  { id: "javascript", name: "JavaScript", image: "/lovable-uploads/javascript-hero-new.png" },
  { id: "java", name: "Java", image: "/lovable-uploads/java-hero-new.jpg" },
  { id: "php", name: "PHP", image: "/lovable-uploads/php-hero.jpg" },
  { id: "react", name: "React.js", image: "/lovable-uploads/react-hero.jpg" },
  { id: "vue", name: "Vue.js", image: "/lovable-uploads/vue-hero.jpg" },
  { id: "nodejs", name: "Node.js", image: "/lovable-uploads/nodejs-hero-new.png" },
  { id: "jquery", name: "jQuery", image: "/lovable-uploads/jquery-hero.jpg" },
  { id: "bootstrap", name: "Bootstrap", image: "/lovable-uploads/bootstrap-hero.png" },
  { id: "tailwind", name: "Tailwind CSS", image: "/lovable-uploads/tailwind-css-hero.jpeg" },
  { id: "sass", name: "SASS", image: "/lovable-uploads/sass-hero.png" },
  { id: "canva", name: "Canva", image: "/lovable-uploads/canva-hero-new.webp" },
  { id: "figma", name: "Figma", image: "/lovable-uploads/figma-hero.jpg" },
  { id: "adobe-xd", name: "Adobe XD", image: "/lovable-uploads/adobe-xd-hero.jpg" },
  { id: "photoshop", name: "Photoshop", image: "/lovable-uploads/photoshop-hero.jpeg" },
  { id: "ai", name: "Artificial Intelligence", image: "/lovable-uploads/ai-hero.jpeg" },
  { id: "sql", name: "SQL", image: "/lovable-uploads/sql-hero.png" },
  { id: "api", name: "API", image: "/lovable-uploads/api-hero.jpg" },
  { id: "github", name: "Github", image: "/lovable-uploads/github-hero.jpeg" },
  { id: "gitlab", name: "Gitlab", image: "/lovable-uploads/gitlab-hero.jpg" },
];

/** Picture logos of the tech stack; each opens its detail page. */
const TechLogos = ({ className }: { className?: string }) => (
  <ul className={cn("grid grid-cols-4 gap-2 sm:grid-cols-7", className)}>
    {LOGOS.map(({ id, name, image }) => (
      <li key={id}>
        <Link to={`/tech/${id}`} title={name} className="block overflow-hidden rounded-md shadow-sm transition-transform hover:-translate-y-0.5">
          <img src={image} alt={name} className="aspect-video w-full bg-white object-cover" />
        </Link>
      </li>
    ))}
  </ul>
);

export default TechLogos;
