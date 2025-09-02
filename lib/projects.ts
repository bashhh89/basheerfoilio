export interface Project {
  id: number;
  title: string;
  client: string;
  challenge: string;
  solution: string;
  result: string;
  tech: string[];
  demoUrl: string;
  liveUrl: string;
  category: string;
  color: string;
  status?: 'published' | 'draft';
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "AI Content Management System",
    client: "Digital Marketing Agency",
    challenge: "Team spending 20+ hours/week creating blog content manually",
    solution: "Built AI-powered content generator with idea suggestions, auto-writing, and SEO optimization",
    result: "90% faster content creation - 5 minutes vs 3 hours per post",
    tech: ["OpenAI GPT-4", "Next.js", "Custom AI Workflows", "Real-time Generation"],
    demoUrl: "/demo/blog-generator",
    liveUrl: "/blog/new",
    category: "Content Automation",
    color: "from-blue-500 to-cyan-500",
    status: "published",
    featured: true
  },
  {
    id: 2,
    title: "Executive Dashboard & Analytics",
    client: "SaaS Startup CEO",
    challenge: "No centralized view of business metrics and content performance",
    solution: "Custom admin dashboard with real-time analytics, content management, and AI insights",
    result: "CEO saves 10+ hours/week on reporting and content oversight",
    tech: ["React Dashboard", "Real-time Analytics", "AI Insights", "Custom Charts"],
    demoUrl: "/demo/dashboard",
    liveUrl: "/dashboard",
    category: "Business Intelligence",
    color: "from-purple-500 to-pink-500",
    status: "published",
    featured: true
  },
  {
    id: 3,
    title: "Interactive Portfolio Showcase",
    client: "Consulting Firm",
    challenge: "Static portfolio wasn't engaging prospects or showing capabilities",
    solution: "Dynamic showcase with live demos, case studies, and interactive elements",
    result: "300% increase in qualified leads and client engagement",
    tech: ["Interactive UI", "Live Demos", "Dynamic Content", "Mobile Optimized"],
    demoUrl: "/demo/portfolio",
    liveUrl: "/portfolio",
    category: "Lead Generation",
    color: "from-green-500 to-emerald-500",
    status: "published",
    featured: true
  },
  {
    id: 4,
    title: "AI Customer Support System",
    client: "E-commerce Platform",
    challenge: "Customer queries overwhelming support team",
    solution: "Intelligent AI assistant handling common questions with escalation workflows",
    result: "70% reduction in support tickets, 24/7 availability",
    tech: ["Conversational AI", "Smart Routing", "Knowledge Base", "Multi-language"],
    demoUrl: "/demo/support-ai",
    liveUrl: "/contact",
    category: "Customer Experience",
    color: "from-orange-500 to-red-500",
    status: "published",
    featured: false
  },
  {
    id: 5,
    title: "Automated Page Generation System",
    client: "Web Development Agency",
    challenge: "Creating custom landing pages taking weeks per client",
    solution: "AI-powered page builder generating professional pages from simple prompts",
    result: "Page creation time reduced from 2 weeks to 30 minutes",
    tech: ["AI Page Builder", "Template Engine", "SEO Optimization", "Custom Styling"],
    demoUrl: "/demo/page-builder",
    liveUrl: "/pages/new",
    category: "Web Development",
    color: "from-indigo-500 to-blue-500",
    status: "published",
    featured: false
  }
];

export const getFeaturedProjects = () => projects.filter(p => p.featured);
export const getPublishedProjects = () => projects.filter(p => p.status === 'published');
export const getProjectById = (id: number) => projects.find(p => p.id === id);
