import { Code, Palette, Zap, Layers, ShoppingCart, Camera, Database, Globe } from "lucide-react";

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  type: 'web' | 'graphics';
  tools?: Array<{ name: string; icon: any; color: string }>;
  link?: string;
}

export const projectsData: Project[] = [
  // Web Development Projects
  {
    id: 'lecqay-ventures',
    title: 'LECQAY VENTURES',
    description: 'Professional construction and building services website showcasing project portfolio and expertise.',
    image: '/lovable-uploads/add86777-1930-4013-858d-ab12157067d5.png',
    category: 'Construction',
    type: 'web',
    tools: [
      { name: 'HTML5', icon: Code, color: 'text-orange-500' },
      { name: 'CSS3', icon: Palette, color: 'text-foreground' },
      { name: 'JavaScript', icon: Zap, color: 'text-yellow-500' },
      { name: 'Tailwind', icon: Layers, color: 'text-cyan-500' }
    ],
    link: 'https://lecqayventures.netlify.app/'
  },
  {
    id: 'yb-printing',
    title: 'YB Printing Solutions',
    description: 'E-commerce site offering custom printing services with modern UI/UX design.',
    image: '/lovable-uploads/e93a1515-3154-42dd-a04f-08153f61ebb1.png',
    category: 'E-commerce',
    type: 'web',
    tools: [
      { name: 'React', icon: Code, color: 'text-foreground' },
      { name: 'Tailwind', icon: Layers, color: 'text-cyan-500' },
      { name: 'JavaScript', icon: Zap, color: 'text-yellow-500' },
      { name: 'E-commerce', icon: ShoppingCart, color: 'text-green-500' }
    ],
    link: 'https://ybprintingsolutions.netlify.app/'
  },
  {
    id: 'pokoloko-photography',
    title: 'Pokoloko Photography',
    description: 'Professional photography portfolio website showcasing stunning visual work and creative services.',
    image: '/lovable-uploads/715425bb-eeb5-42ec-89e0-f30b6f5293a8.png',
    category: 'Photography',
    type: 'web',
    tools: [
      { name: 'React', icon: Code, color: 'text-foreground' },
      { name: 'CSS3', icon: Palette, color: 'text-foreground' },
      { name: 'Photography', icon: Camera, color: 'text-purple-500' },
      { name: 'Portfolio', icon: Globe, color: 'text-blue-500' }
    ],
    link: 'https://pokolokophotography.netlify.app/'
  },
  {
    id: 'kirewe-hybrid',
    title: 'Kirewe Hybrid School',
    description: 'Educational institution website showcasing academic programs, facilities, and student achievements.',
    image: '/lovable-uploads/051699b6-abfd-4bab-9db9-29644e06a8af.png',
    category: 'Education',
    type: 'web',
    tools: [
      { name: 'HTML5', icon: Code, color: 'text-orange-500' },
      { name: 'CSS3', icon: Palette, color: 'text-foreground' },
      { name: 'JavaScript', icon: Zap, color: 'text-yellow-500' },
      { name: 'Education', icon: Database, color: 'text-indigo-500' }
    ],
    link: 'https://kirewesecondaryschool.netlify.app/'
  },

  // Graphics Design Projects
  {
    id: 'mimor-nail-spa',
    title: 'Mimór Nail & Spa',
    description: 'Elegant beauty and wellness promotional flyer showcasing nail and spa services',
    image: '/lovable-uploads/7b681cbc-301a-464d-b04d-9374d8b36f15.png',
    category: 'Beauty & Wellness',
    type: 'graphics'
  },
  {
    id: 'psalms-chicken',
    title: 'Psalms Chicken & Snacks Center',
    description: 'Food business promotional menu design with vibrant colors and appetizing visuals',
    image: '/lovable-uploads/b4fffb16-e81a-4143-b348-76d412971244.png',
    category: 'Food & Beverage',
    type: 'graphics'
  },
  {
    id: 'psalms-banner',
    title: 'Psalms Chicken Promotional Banner',
    description: '"Fresh & Delicious" promotional banner with contact information and food imagery',
    image: '/lovable-uploads/ad7d009c-d5f7-4b48-955c-fe3a5a95b9ff.png',
    category: 'Food & Beverage',
    type: 'graphics'
  },
  {
    id: 'makunga-commercial',
    title: 'Makunga Commercial Agencies',
    description: 'Professional fumigation campaign poster with striking visual design',
    image: '/lovable-uploads/e9d5f836-a664-42af-a1be-0677c7aefd0e.png',
    category: 'Pest Control',
    type: 'graphics'
  },
  {
    id: 'amos-viatu',
    title: 'AMOS Viatu Mix',
    description: 'Modern shopping centre promotional design with vibrant aesthetics',
    image: '/lovable-uploads/eff3a903-9511-4c6f-809d-9097a392dc8b.png',
    category: 'Retail',
    type: 'graphics'
  },
  {
    id: 'migo-migo',
    title: 'Migo Migo Store',
    description: 'Eye-catching retail poster for essential cooking supplies and staples',
    image: '/lovable-uploads/4593acf3-d981-4fba-85fe-5ce88add0188.png',
    category: 'Food & Staples',
    type: 'graphics'
  },
  {
    id: 'sp-bei-kitonga',
    title: 'SP Bei Kitonga',
    description: 'Professional shop signage design with clear branding and contact information',
    image: '/lovable-uploads/693031cd-d905-405f-826c-ad4a168e2a3f.png',
    category: 'Retail',
    type: 'graphics'
  }
];

export const getCategories = () => {
  const categories = Array.from(new Set(projectsData.map(project => project.category)));
  return ['All', ...categories];
};

export const getFilteredProjects = (category: string, type?: 'web' | 'graphics') => {
  let filtered = projectsData;
  
  if (type) {
    filtered = filtered.filter(project => project.type === type);
  }
  
  if (category !== 'All') {
    filtered = filtered.filter(project => project.category === category);
  }
  
  return filtered;
};