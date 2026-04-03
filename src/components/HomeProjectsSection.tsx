import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const featuredProjects = [
  {
    id: 'lecqay',
    title: 'LECQAY VENTURES',
    description: 'Professional construction & engineering company website.',
    image: '/lovable-uploads/lecqay-construction-new.jpg',
    category: 'Construction',
    link: 'https://lecqayventures.netlify.app/',
  },
  {
    id: 'yb',
    title: 'YB PRINTING',
    description: 'Dynamic printing and branding platform with e-commerce.',
    image: '/lovable-uploads/yb-printing-latest.jpg',
    category: 'E-Commerce',
    link: 'https://ybprintingsolutions.netlify.app/',
  },
  {
    id: 'pokoloko',
    title: 'Pokoloko Photography',
    description: 'Professional photography portfolio showcase.',
    image: '/lovable-uploads/pokoloko-photography-new.jpg',
    category: 'Photography',
    link: 'https://pokolokophotography.netlify.app/',
  },
  {
    id: 'rahisi-digital',
    title: 'Rahisi Digital',
    description: 'Quick government access resource platform.',
    image: '/lovable-uploads/rahisi-digital.jpg',
    category: 'Government',
    link: 'https://rahisidigital.vercel.app/',
  },
  {
    id: 'vidownloader',
    title: 'ViDownloader',
    description: 'Fast video downloading platform.',
    image: '/lovable-uploads/vidownloader-project.jpg',
    category: 'Tool',
    link: 'https://vidownloader.ibkdigitaltech.com',
  },
  {
    id: 'radiotech',
    title: 'Radio Tech',
    description: 'Online radio streaming platform.',
    image: '/lovable-uploads/radiotech-project.jpg',
    category: 'Streaming',
    link: 'https://www.radiotech.ibkdigitaltech.com/',
  },
  {
    id: 'icube',
    title: 'iCube',
    description: 'Interactive 3D Rubik\'s cube puzzle.',
    image: '/lovable-uploads/icube-project.jpg',
    category: 'Game',
    link: 'https://icube.ibkdigitaltech.com/',
  },
  {
    id: 'bazeplay',
    title: 'BazePlay',
    description: 'Video streaming & entertainment platform.',
    image: '/lovable-uploads/bazeplay-project.png',
    category: 'Streaming',
    link: '#',
  },
  {
    id: 'chamayetu',
    title: 'Chamayetu',
    description: 'Community savings & investment platform.',
    image: '/lovable-uploads/chamayetu-project.png',
    category: 'Fintech',
    link: '#',
  },
  {
    id: 'iblix',
    title: 'iBlix Movie Streams',
    description: 'Movie streaming & discovery platform.',
    image: '/lovable-uploads/iblix-project.png',
    category: 'Streaming',
    link: '#',
  },
  {
    id: 'medicare',
    title: 'MediCare ERP',
    description: 'Hospital management & ERP solution.',
    image: '/lovable-uploads/medicare-project.png',
    category: 'Healthcare',
    link: '#',
  },
  {
    id: 'noorquran',
    title: 'Noor Qur\'an Audio',
    description: 'Qur\'an audio recitation platform.',
    image: '/lovable-uploads/noorquran-project.jpg',
    category: 'Audio',
    link: '#',
  },
];

const HomeProjectsSection = () => {
  const navigate = useNavigate();

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground font-poppins mb-3">
            My Projects
          </h2>
          <p className="text-foreground/70 text-base md:text-lg max-w-2xl mx-auto">
            A selection of recent web solutions crafted with precision and passion.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => {
                if (project.link === '#') {
                  toast.info(`🚧 ${project.title} is currently under development. Stay tuned!`, { duration: 3000 });
                } else {
                  window.open(project.link, '_blank', 'noopener,noreferrer');
                }
              }}
              className="group bg-card border border-border overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 bg-tech-navy text-white text-[11px] font-semibold uppercase tracking-wide">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-base font-bold text-foreground font-poppins mb-1 group-hover:text-tech-blue transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-3">{project.description}</p>
                <span className="inline-flex items-center gap-1.5 text-tech-blue font-semibold text-sm">
                  View Project <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-10">
          <button
            onClick={() => navigate('/my-projects')}
            className="inline-flex items-center gap-2 bg-tech-blue hover:bg-tech-blue/90 text-white font-bold text-sm px-6 py-3 transition-all duration-300 hover:scale-105"
          >
            View All Projects
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HomeProjectsSection;
