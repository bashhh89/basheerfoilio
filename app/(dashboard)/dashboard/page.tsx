"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ContentAPI } from "@/lib/content-store";
import { ProjectBadge } from "@/components/project-badge";
import { 
  FileText, 
  FileCode, 
  Layout, 
  PlusCircle, 
  TrendingUp, 
  Users, 
  MessageCircle,
  Lightbulb
} from "lucide-react";

export default function DashboardPage() {
  const blogs = ContentAPI.getBlogs();
  const pages = ContentAPI.getPages();
  const projects = ContentAPI.getProjects();

  const featuredBlogs = ContentAPI.getFeaturedBlogs();
  const featuredProjects = ContentAPI.getFeaturedProjects();
  const navigationPages = ContentAPI.getNavigationPages();

  return (
    <div className="flex flex-col gap-8">
      <ProjectBadge projectName="Executive Dashboard & Analytics" />
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Manage your portfolio content and AI assistant.
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Blogs</p>
                <h3 className="text-2xl font-bold">{blogs.length}</h3>
              </div>
              <FileText className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Pages</p>
                <h3 className="text-2xl font-bold">{pages.length}</h3>
              </div>
              <Layout className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Projects</p>
                <h3 className="text-2xl font-bold">{projects.length}</h3>
              </div>
              <FileCode className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Featured Items</p>
                <h3 className="text-2xl font-bold">{featuredBlogs.length + featuredProjects.length}</h3>
              </div>
              <TrendingUp className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="hover:bg-muted/50 transition-colors">
          <Link href="/dashboard/blog/new">
            <CardContent className="p-6 flex flex-col items-center text-center gap-3">
              <FileText className="h-10 w-10 text-blue-500" />
              <h3 className="font-semibold">Create Blog Post</h3>
              <p className="text-sm text-muted-foreground">
                Write a new blog post with AI assistance
              </p>
              <Button variant="outline" size="sm" className="mt-2">
                <PlusCircle className="h-4 w-4 mr-2" />
                New Blog
              </Button>
            </CardContent>
          </Link>
        </Card>

        <Card className="hover:bg-muted/50 transition-colors">
          <Link href="/dashboard/pages/new">
            <CardContent className="p-6 flex flex-col items-center text-center gap-3">
              <Layout className="h-10 w-10 text-green-500" />
              <h3 className="font-semibold">Create Page</h3>
              <p className="text-sm text-muted-foreground">
                Add a new page to your website
              </p>
              <Button variant="outline" size="sm" className="mt-2">
                <PlusCircle className="h-4 w-4 mr-2" />
                New Page
              </Button>
            </CardContent>
          </Link>
        </Card>

        <Card className="hover:bg-muted/50 transition-colors">
          <Link href="/dashboard/projects/new">
            <CardContent className="p-6 flex flex-col items-center text-center gap-3">
              <FileCode className="h-10 w-10 text-purple-500" />
              <h3 className="font-semibold">Add Project</h3>
              <p className="text-sm text-muted-foreground">
                Showcase a new project in your portfolio
              </p>
              <Button variant="outline" size="sm" className="mt-2">
                <PlusCircle className="h-4 w-4 mr-2" />
                New Project
              </Button>
            </CardContent>
          </Link>
        </Card>
      </div>

      {/* AI Assistant Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-yellow-500" />
              AI Assistant
            </CardTitle>
            <CardDescription>
              Your AI-powered content creation assistant
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <MessageCircle className="h-8 w-8 text-blue-500" />
              <div>
                <h4 className="font-medium">Content Generation</h4>
                <p className="text-sm text-muted-foreground">
                  Generate ideas and content for all your content types
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <TrendingUp className="h-8 w-8 text-green-500" />
              <div>
                <h4 className="font-medium">Smart Suggestions</h4>
                <p className="text-sm text-muted-foreground">
                  Get AI-powered suggestions for your content
                </p>
              </div>
            </div>
            <Link href="/dashboard/ai-assistant">
              <Button className="w-full">
                Open AI Assistant
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Your latest content creations
            </CardDescription>
          </CardHeader>
          <CardContent>
            {blogs.length === 0 && pages.length === 0 && projects.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">
                No content created yet. Start by creating your first item!
              </p>
            ) : (
              <div className="space-y-4">
                {[...blogs, ...pages, ...projects]
                  .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                  .slice(0, 5)
                  .map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      {item.type === 'blog' && <FileText className="h-4 w-4 text-blue-500" />}
                      {item.type === 'page' && <Layout className="h-4 w-4 text-green-500" />}
                      {item.type === 'project' && <FileCode className="h-4 w-4 text-purple-500" />}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{item.title}</p>
                        <p className="text-xs text-muted-foreground capitalize">
                          {item.type} • {new Date(item.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <span className="text-xs px-2 py-1 bg-muted rounded-full capitalize">
                        {item.status}
                      </span>
                    </div>
                  ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
