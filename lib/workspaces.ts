export type WorkspaceConfig = {
 it  slug: string;
  documents: string[];
  personality: string;
};

export const WORKSPACES: Record<string, WorkspaceConfig> = {
  PORTFOLIO: {
    slug: "ahmad-portfolio",
    documents: ["resume.pdf", "project-descriptions.md", "testimonials.csv"],
    personality: "Professional technical expert focusing on web development and AI"
  },
  BLOG: {
    slug: "blog-assistant",
    documents: ["blog-posts/", "seo-guidelines.md", "writing-style-guide.pdf"],
    personality: "Helpful editor with strong SEO knowledge and engaging tone"
  },
  CODE: {
    slug: "code-helper",
    documents: ["src/", "tech-docs/", "lib/utils.ts"],
    personality: "Precise TypeScript/Next.js expert with best practice focus"
  },
  CLIENTS: {
    slug: "client-support",
    documents: ["pricing.pdf", "service-guides/", "faq.md"],
    personality: "Friendly customer service representative"
  },
  ANALYTICS: {
    slug: "business-intel",
    documents: ["analytics-reports/", "traffic-stats.csv"],
    personality: "Data-driven analyst with visualization skills"
  }
};