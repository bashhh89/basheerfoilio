import { projectsApi } from "@/lib/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ExternalLink, Github, PlayCircle } from "lucide-react";
import { ProjectBadge } from "@/components/project-badge";

export default function PortfolioPage() {
  const projects = projectsApi.getAll().filter(p => p.status === 'published');
  const categories = [...new Set(projects.map(p => p.category))];

  return (
    <div className="min-h-screen py-12">
      <ProjectBadge projectName="Interactive Portfolio Showcase" />
      <div className="container">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold tracking-tight mb-4">
            My Portfolio
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Here's a showcase of my AI-powered solutions and projects that are transforming how businesses operate.
          </p>
        </div>

        {/* Categories Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          <Button variant="outline" className="mb-2">All Projects</Button>
          {categories.map((category) => (
            <Button key={category} variant="ghost" className="mb-2">
              {category}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.id} className="h-full flex flex-col group hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <Badge variant="secondary">{project.category}</Badge>
                  {project.featured && (
                    <Badge className="bg-gradient-to-r from-orange-500 to-red-500">Featured</Badge>
                  )}
                </div>
                <CardTitle className="group-hover:text-primary transition-colors">
                  {project.title}
                </CardTitle>
                <CardDescription>{project.shortDescription}</CardDescription>
              </CardHeader>

              <CardContent className="flex-1 flex flex-col">
                <p className="text-sm text-muted-foreground mb-4 flex-1">
                  {project.longDescription}
                </p>

                {/* Features */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium mb-2">Key Features:</h4>
                  <div className="flex flex-wrap gap-1">
                    {project.features.slice(0, 3).map((feature, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className="mb-6">
                  <h4 className="text-sm font-medium mb-2">Technologies:</h4>
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.slice(0, 4).map((tech, index) => (
                      <span key={index} className="px-2 py-1 text-xs bg-muted rounded-md">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 mt-auto">
                  {project.demoUrl && (
                    <Link href={project.demoUrl} target="_blank" className="flex-1">
                      <Button className="w-full" size="sm">
                        <PlayCircle className="w-4 h-4 mr-2" />
                        Try Demo
                      </Button>
                    </Link>
                  )}
                  <Link href="/contact" className="flex-1">
                    <Button variant="outline" size="sm" className="w-full">
                      Get Quote
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <h2 className="text-2xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-muted-foreground mb-6">
            Let's discuss how I can help you build amazing AI solutions for your business.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg">
                Get Started
              </Button>
            </Link>
            <Link href="/about">
              <Button size="lg" variant="outline">
                Learn More About Me
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
