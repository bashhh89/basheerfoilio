export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  category: string;
  features: string[];
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
  status: 'draft' | 'published' | 'archived';
  createdAt: Date;
  updatedAt: Date;
  featured: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  tags: string[];
  imageUrl?: string;
  status: 'draft' | 'published' | 'archived';
  createdAt: Date;
  updatedAt: Date;
  featured: boolean;
}

export interface Page {
  id: string;
  title: string;
  slug: string;
  content: string;
  metaDescription?: string;
  status: 'draft' | 'published' | 'archived';
  createdAt: Date;
  updatedAt: Date;
  showInNavigation: boolean;
}

export interface SolutionCategory {
  id: string;
  name: string;
  description: string;
  slug: string;
  order: number;
}

export interface Analytics {
  id: string;
  pageViews: number;
  uniqueVisitors: number;
  demoInteractions: number;
  inquiries: number;
  date: Date;
}

// Unified content interfaces for our new system
export interface BaseContent {
  id: string;
  title: string;
  shortDescription: string;
  content: string;
  category: string;
  tags: string[];
  status: 'draft' | 'published' | 'archived';
  createdAt: Date;
  updatedAt: Date;
  type: 'blog' | 'page' | 'project';
}

export interface UnifiedBlogPost extends BaseContent {
  type: 'blog';
  author: string;
  excerpt: string;
  featured: boolean;
  slug: string;
}

export interface UnifiedPage extends BaseContent {
  type: 'page';
  slug: string;
  showInNavigation: boolean;
  metaDescription: string;
}

export interface UnifiedProject extends BaseContent {
  type: 'project';
  features: string[];
  technologies: string[];
  demoUrl?: string;
  featured: boolean;
}