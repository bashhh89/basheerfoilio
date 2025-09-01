"use client";

import { useState, useEffect } from "react";
import { ContentAPI } from "@/lib/content-store";

export default function TestContentPage() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [pages, setPages] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);

  useEffect(() => {
    // Fetch initial content
    setBlogs(ContentAPI.getBlogs());
    setPages(ContentAPI.getPages());
    setProjects(ContentAPI.getProjects());
  }, []);

  const createTestContent = () => {
    // Create a test blog
    const blog = ContentAPI.createBlog({
      title: "Test Blog Post",
      shortDescription: "This is a test blog post",
      content: "This is the full content of the test blog post.",
      category: "test",
      tags: ["test", "blog"],
      status: "published",
      featured: true
    });

    // Create a test page
    const page = ContentAPI.createPage({
      title: "Test Page",
      shortDescription: "This is a test page",
      content: "This is the full content of the test page.",
      category: "test",
      tags: ["test", "page"],
      status: "published",
      showInNavigation: true
    });

    // Create a test project
    const project = ContentAPI.createProject({
      title: "Test Project",
      shortDescription: "This is a test project",
      content: "This is the full content of the test project.",
      category: "test",
      tags: ["test", "project"],
      status: "published",
      features: ["Feature 1", "Feature 2"],
      technologies: ["React", "Next.js"],
      featured: true
    });

    // Update state
    setBlogs([...blogs, blog]);
    setPages([...pages, page]);
    setProjects([...projects, project]);
  };

  return (
    <div className="container py-12">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold">Content System Test</h1>
        <p className="text-muted-foreground">
          This page tests the unified content creation system.
        </p>

        <button 
          onClick={createTestContent}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
        >
          Create Test Content
        </button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border rounded-lg p-4">
            <h2 className="text-xl font-semibold mb-4">Blogs ({blogs.length})</h2>
            {blogs.map(blog => (
              <div key={blog.id} className="mb-3 p-3 bg-muted rounded">
                <h3 className="font-medium">{blog.title}</h3>
                <p className="text-sm text-muted-foreground">{blog.shortDescription}</p>
              </div>
            ))}
          </div>

          <div className="border rounded-lg p-4">
            <h2 className="text-xl font-semibold mb-4">Pages ({pages.length})</h2>
            {pages.map(page => (
              <div key={page.id} className="mb-3 p-3 bg-muted rounded">
                <h3 className="font-medium">{page.title}</h3>
                <p className="text-sm text-muted-foreground">{page.shortDescription}</p>
              </div>
            ))}
          </div>

          <div className="border rounded-lg p-4">
            <h2 className="text-xl font-semibold mb-4">Projects ({projects.length})</h2>
            {projects.map(project => (
              <div key={project.id} className="mb-3 p-3 bg-muted rounded">
                <h3 className="font-medium">{project.title}</h3>
                <p className="text-sm text-muted-foreground">{project.shortDescription}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}