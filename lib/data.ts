import { Project, BlogPost, Page, SolutionCategory } from './types';

// Mock data storage - In a real app, this would be a database
let projects: Project[] = [
  {
    id: '1',
    title: 'Autonomous Marketing Assistant',
    shortDescription: 'A complete system that turns a single keyword into a suite of marketing content.',
    longDescription: 'Save hours of manual work with this end-to-end solution that handles research, content creation, and preparation for distribution across multiple channels.',
    category: 'automation',
    features: ['AI-powered research', 'Blog post generation', 'Social media snippets', 'Content scheduling preparation'],
    technologies: ['OpenAI GPT-4', 'React', 'Node.js', 'MongoDB'],
    demoUrl: '/demo/autonomous-marketer',
    status: 'published',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
    featured: true,
  },
  {
    id: '2',
    title: 'Intelligent Document Processor',
    shortDescription: 'Extract, organize, and analyze information from any document format.',
    longDescription: 'Transform unstructured documents into structured data with this powerful tool that handles PDFs, images, scans, and more with exceptional accuracy.',
    category: 'automation',
    features: ['Multi-format support', 'Template learning', 'Data extraction API', 'Custom classification models'],
    technologies: ['Python', 'OpenCV', 'TensorFlow', 'FastAPI'],
    demoUrl: '/demo/document-processor',
    status: 'published',
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-02-01'),
    featured: true,
  },
  {
    id: '3',
    title: 'AI Automation Expert',
    shortDescription: 'Interactive demo showcasing process automation analysis and implementation.',
    longDescription: 'Experience how I analyze your business processes and design custom automation solutions that save time and reduce costs.',
    category: 'automation',
    features: ['Process analysis', 'ROI calculation', 'Implementation roadmap', 'Risk assessment'],
    technologies: ['AI/ML', 'Process Mining', 'API Integration', 'Custom Development'],
    demoUrl: '/demo/ai-automation-expert',
    status: 'published',
    createdAt: new Date('2024-03-01'),
    updatedAt: new Date('2024-03-01'),
    featured: true,
  },
  {
    id: '4',
    title: 'AI Chatbot Developer',
    shortDescription: 'Interactive chatbot builder with live demos and requirement analysis.',
    longDescription: 'Explore different chatbot architectures and see how I build intelligent conversational AI that transforms customer interactions.',
    category: 'ai-assistant',
    features: ['Natural language processing', 'Multi-platform deployment', 'Custom training', 'Analytics dashboard'],
    technologies: ['OpenAI', 'Custom NLP', 'React', 'API Integration'],
    demoUrl: '/demo/ai-chatbot-developer',
    status: 'published',
    createdAt: new Date('2024-03-01'),
    updatedAt: new Date('2024-03-01'),
    featured: true,
  },
  {
    id: '5',
    title: 'AI Agent Developer',
    shortDescription: 'Build autonomous AI agents that think, decide, and act independently.',
    longDescription: 'Experience how I design and develop intelligent agents that can autonomously handle complex multi-step workflows and decision-making processes.',
    category: 'ai-assistant',
    features: ['Multi-agent orchestration', 'Autonomous decision making', 'Workflow automation', 'Real-time learning'],
    technologies: ['LangChain', 'Multi-Agent Systems', 'Python', 'API Orchestration'],
    demoUrl: '/demo/ai-agent-developer',
    status: 'published',
    createdAt: new Date('2024-03-01'),
    updatedAt: new Date('2024-03-01'),
    featured: true,
  },
];

let blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Building AI-Powered Business Solutions',
    slug: 'building-ai-powered-business-solutions',
    excerpt: 'Learn how AI can transform your business processes and drive efficiency.',
    content: '# Building AI-Powered Business Solutions\n\nArtificial Intelligence is revolutionizing how businesses operate...',
    author: 'Basheer',
    tags: ['AI', 'Business', 'Automation'],
    status: 'published',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
    featured: true,
  },
];

let pages: Page[] = [
  {
    id: '1',
    title: 'About',
    slug: 'about',
    content: '# About Me\n\nI\'m a passionate AI developer focused on creating practical business solutions...',
    metaDescription: 'Learn about my background and approach to AI development.',
    status: 'published',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
    showInNavigation: true,
  },
  {
    id: '2',
    title: 'Contact',
    slug: 'contact',
    content: '# Contact Me\n\nReady to discuss your next AI project? Let\'s connect!',
    metaDescription: 'Get in touch to discuss your AI project needs.',
    status: 'published',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
    showInNavigation: true,
  },
];

let categories: SolutionCategory[] = [
  {
    id: '1',
    name: 'Process Automation',
    description: 'AI solutions that automate repetitive business processes',
    slug: 'automation',
    order: 1,
  },
  {
    id: '2',
    name: 'Data & Intelligence',
    description: 'Tools for data analysis and business intelligence',
    slug: 'data-intelligence',
    order: 2,
  },
  {
    id: '3',
    name: 'Customer Experience',
    description: 'AI-powered customer service and engagement tools',
    slug: 'customer-experience',
    order: 3,
  },
  {
    id: '4',
    name: 'AI Assistants',
    description: 'Intelligent chatbots and virtual assistants',
    slug: 'ai-assistant',
    order: 4,
  },
];

// Projects API
export const projectsApi = {
  getAll: (): Project[] => projects,
  getById: (id: string): Project | undefined => projects.find(p => p.id === id),
  getByCategory: (category: string): Project[] => projects.filter(p => p.category === category && p.status === 'published'),
  getFeatured: (): Project[] => projects.filter(p => p.featured && p.status === 'published'),
  create: (project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>): Project => {
    const newProject: Project = {
      ...project,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    projects.push(newProject);
    return newProject;
  },
  update: (id: string, updates: Partial<Project>): Project | null => {
    const index = projects.findIndex(p => p.id === id);
    if (index === -1) return null;
    projects[index] = { ...projects[index], ...updates, updatedAt: new Date() };
    return projects[index];
  },
  delete: (id: string): boolean => {
    const index = projects.findIndex(p => p.id === id);
    if (index === -1) return false;
    projects.splice(index, 1);
    return true;
  },
};

// Blog Posts API
export const blogApi = {
  getAll: (): BlogPost[] => blogPosts,
  getById: (id: string): BlogPost | undefined => blogPosts.find(p => p.id === id),
  getBySlug: (slug: string): BlogPost | undefined => blogPosts.find(p => p.slug === slug && p.status === 'published'),
  getFeatured: (): BlogPost[] => blogPosts.filter(p => p.featured && p.status === 'published'),
  create: (post: Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt'>): BlogPost => {
    const newPost: BlogPost = {
      ...post,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    blogPosts.push(newPost);
    return newPost;
  },
  update: (id: string, updates: Partial<BlogPost>): BlogPost | null => {
    const index = blogPosts.findIndex(p => p.id === id);
    if (index === -1) return null;
    blogPosts[index] = { ...blogPosts[index], ...updates, updatedAt: new Date() };
    return blogPosts[index];
  },
  delete: (id: string): boolean => {
    const index = blogPosts.findIndex(p => p.id === id);
    if (index === -1) return false;
    blogPosts.splice(index, 1);
    return true;
  },
};

// Pages API
export const pagesApi = {
  getAll: (): Page[] => pages,
  getById: (id: string): Page | undefined => pages.find(p => p.id === id),
  getBySlug: (slug: string): Page | undefined => pages.find(p => p.slug === slug && p.status === 'published'),
  getNavigationPages: (): Page[] => pages.filter(p => p.showInNavigation && p.status === 'published'),
  create: (page: Omit<Page, 'id' | 'createdAt' | 'updatedAt'>): Page => {
    const newPage: Page = {
      ...page,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    pages.push(newPage);
    return newPage;
  },
  update: (id: string, updates: Partial<Page>): Page | null => {
    const index = pages.findIndex(p => p.id === id);
    if (index === -1) return null;
    pages[index] = { ...pages[index], ...updates, updatedAt: new Date() };
    return pages[index];
  },
  delete: (id: string): boolean => {
    const index = pages.findIndex(p => p.id === id);
    if (index === -1) return false;
    pages.splice(index, 1);
    return true;
  },
};

// Categories API
export const categoriesApi = {
  getAll: (): SolutionCategory[] => categories.sort((a, b) => a.order - b.order),
  getById: (id: string): SolutionCategory | undefined => categories.find(c => c.id === id),
  create: (category: Omit<SolutionCategory, 'id'>): SolutionCategory => {
    const newCategory: SolutionCategory = {
      ...category,
      id: Date.now().toString(),
    };
    categories.push(newCategory);
    return newCategory;
  },
  update: (id: string, updates: Partial<SolutionCategory>): SolutionCategory | null => {
    const index = categories.findIndex(c => c.id === id);
    if (index === -1) return null;
    categories[index] = { ...categories[index], ...updates };
    return categories[index];
  },
  delete: (id: string): boolean => {
    const index = categories.findIndex(c => c.id === id);
    if (index === -1) return false;
    categories.splice(index, 1);
    return true;
  },
};
