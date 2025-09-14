import { useState } from "react";

interface ProjectsFilterProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const ProjectsFilter = ({ categories, activeCategory, onCategoryChange }: ProjectsFilterProps) => {
  return (
    <div className="flex flex-wrap justify-center gap-3 mb-12 animate-fade-in">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 transform hover:scale-105 ${
            activeCategory === category
              ? 'bg-primary text-primary-foreground shadow-lg'
              : 'bg-background/60 text-foreground/70 hover:bg-background/80 hover:text-foreground border border-border'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default ProjectsFilter;