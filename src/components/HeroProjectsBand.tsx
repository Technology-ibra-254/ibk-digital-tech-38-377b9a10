import * as React from 'react';
import { toast } from "sonner";

const scrollingProjects = [
  { title: 'LECQAY VENTURES', image: '/lovable-uploads/lecqay-construction-new.jpg', link: 'https://lecqayventures.netlify.app/' },
  { title: 'YB PRINTING', image: '/lovable-uploads/yb-printing-latest.jpg', link: 'https://ybprintingsolutions.netlify.app/' },
  { title: 'Pokoloko Photography', image: '/lovable-uploads/pokoloko-photography-new.jpg', link: 'https://pokolokophotography.netlify.app/' },
  { title: 'Kirewe Senior School', image: '/lovable-uploads/9f243561-9cd1-4491-b0e8-a708161f04f4.png', link: 'https://kirewesecondaryschool.netlify.app/' },
  { title: 'IBsearchAI', image: '/lovable-uploads/ibsearchai-logo.png', link: 'https://ibsearchai.vercel.app' },
  { title: 'IBlooks Photo Editor', image: '/lovable-uploads/iblooks-photo-editor.jpg', link: 'https://iblooksphotoeditor.vercel.app/' },
  { title: 'Rahisi Digital', image: '/lovable-uploads/rahisi-digital.jpg', link: 'https://rahisidigital.vercel.app/' },
  { title: 'ViDownloader', image: '/lovable-uploads/vidownloader-project.jpg', link: 'https://vidownloader.ibkdigitaltech.com' },
  { title: 'Radio Tech', image: '/lovable-uploads/radiotech-project.jpg', link: 'https://www.radiotech.ibkdigitaltech.com/' },
  { title: 'iCube', image: '/lovable-uploads/icube-project.jpg', link: 'https://icube.ibkdigitaltech.com/' },
  { title: 'BazePlay', image: '/lovable-uploads/bazeplay-project.png', link: '#dev' },
  { title: 'Chamayetu', image: '/lovable-uploads/chamayetu-project.png', link: '#dev' },
  { title: 'iBlix Movie Streams', image: '/lovable-uploads/iblix-project.png', link: '#dev' },
  { title: 'MediCare ERP', image: '/lovable-uploads/medicare-project.png', link: '#dev' },
  { title: 'Noor Qur\'an Audio', image: '/lovable-uploads/noorquran-project.jpg', link: '#dev' },
];

/**
 * Auto-scrolling band of project squares — sits directly below the red quick-links bar.
 * Solid tech-navy background, sharp corners on cards.
 */
const HeroProjectsBand = () => {
  const handleProjectClick = (e: React.MouseEvent, project: typeof scrollingProjects[0]) => {
    if (project.link === '#dev') {
      e.preventDefault();
      toast.info(`🚧 ${project.title} is currently under development. Stay tuned!`, {
        duration: 3000,
      });
    }
  };

  return (
    <section className="bg-tech-navy py-5 overflow-hidden border-b border-white/10">
      <p className="text-tech-yellow/80 text-[11px] uppercase tracking-[0.25em] text-center mb-1.5 font-nunito font-bold">
        Our Projects
      </p>
      <p className="text-white/50 text-xs md:text-sm text-center mb-4 font-nunito max-w-lg mx-auto px-4">
        Crafting digital experiences that empower brands.
      </p>
      <div className="flex animate-scroll-left w-max gap-4">
        {[...scrollingProjects, ...scrollingProjects].map((project, i) => (
          <a
            key={i}
            href={project.link === '#dev' ? undefined : project.link}
            target={project.link === '#dev' ? undefined : "_blank"}
            rel={project.link === '#dev' ? undefined : "noopener noreferrer"}
            onClick={(e) => handleProjectClick(e, project)}
            className="flex-shrink-0 group relative cursor-pointer"
          >
            <div className="w-[110px] h-[110px] md:w-[140px] md:h-[140px] overflow-hidden border border-white/10 bg-white/5 group-hover:border-tech-yellow/40 transition-all duration-500">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent pt-5 pb-1.5 px-1">
                <span className="text-white text-[9px] md:text-[10px] font-bold text-center block truncate font-nunito drop-shadow-md">
                  {project.title}
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default HeroProjectsBand;
