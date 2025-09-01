import { UnifiedBlogPost, UnifiedPage, UnifiedProject } from './types';

interface BaseContent {
  id: string;
  title: string;
  shortDescription: string;
  content: string;
  category: string;
  tags: string[];
  status: 'draft' | 'published' | 'archived';
  createdAt: string;
  updatedAt: string;
  type: 'blog' | 'page' | 'project';
}

interface BlogPost extends BaseContent {
  type: 'blog';
  author: string;
  excerpt: string;
  featured: boolean;
  slug: string;
}

interface Page extends BaseContent {
  type: 'page';
  slug: string;
  showInNavigation: boolean;
  metaDescription: string;
}

interface Project extends BaseContent {
  type: 'project';
  features: string[];
  technologies: string[];
  demoUrl?: string;
  featured: boolean;
}

// In-memory store (replace with database later)
const contentStore = {
  blogs: [] as BlogPost[],
  pages: [] as Page[],
  projects: [] as Project[]
};

export const ContentAPI = {
  // Blog Methods
  createBlog: (data: Partial<BlogPost>): BlogPost => {
    const blog: BlogPost = {
      id: Date.now().toString(),
      type: 'blog',
      title: data.title || '',
      shortDescription: data.shortDescription || '',
      content: data.content || '',
      category: data.category || 'general',
      tags: data.tags || [],
      status: data.status || 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      author: 'Ahmad Basheer',
      excerpt: data.shortDescription || '',
      featured: data.featured || false,
      slug: data.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || ''
    };
    
    contentStore.blogs.push(blog);
    return blog;
  },

  getBlogs: (): BlogPost[] => contentStore.blogs,
  getFeaturedBlogs: (): BlogPost[] => contentStore.blogs.filter(b => b.featured && b.status === 'published'),

  // Page Methods
  createPage: (data: Partial<Page>): Page => {
    const page: Page = {
      id: Date.now().toString(),
      type: 'page',
      title: data.title || '',
      shortDescription: data.shortDescription || '',
      content: data.content || '',
      category: data.category || 'general',
      tags: data.tags || [],
      status: data.status || 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      slug: data.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || '',
      showInNavigation: data.showInNavigation || false,
      metaDescription: data.shortDescription || ''
    };
    
    contentStore.pages.push(page);
    return page;
  },

  getPages: (): Page[] => contentStore.pages,
  getNavigationPages: (): Page[] => contentStore.pages.filter(p => p.showInNavigation && p.status === 'published'),

  // Project Methods
  createProject: (data: Partial<Project>): Project => {
    const project: Project = {
      id: Date.now().toString(),
      type: 'project',
      title: data.title || '',
      shortDescription: data.shortDescription || '',
      content: data.content || '',
      category: data.category || 'general',
      tags: data.tags || [],
      status: data.status || 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      features: data.features || [],
      technologies: data.technologies || [],
      demoUrl: data.demoUrl,
      featured: data.featured || false
    };
    
    contentStore.projects.push(project);
    return project;
  },

  getProjects: (): Project[] => contentStore.projects,
  getFeaturedProjects: (): Project[] => contentStore.projects.filter(p => p.featured && p.status === 'published')
};