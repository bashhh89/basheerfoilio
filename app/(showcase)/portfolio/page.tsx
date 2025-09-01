import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { projectsApi, categoriesApi } from "@/lib/data";

export default function PortfolioPage() {
  const categories = categoriesApi.getAll();
  const allProjects = projectsApi.getAll().filter(p => p.status === 'published');

  return (
    <div className="container py-12 md:py-24">
      <div className="mx-auto flex max-w-5xl flex-col gap-8">
        <div className="flex flex-col gap-2 text-center">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            The AI Solutions Hub
          </h1>
          <p className="text-muted-foreground md:text-lg max-w-3xl mx-auto">
            These aren't just demos – they're production-ready solutions that can be customized 
            to your specific needs or licensed for immediate implementation.
          </p>
        </div>

        <Tabs defaultValue={categories[0]?.slug || "all"} className="w-full">
          <TabsList className="w-full justify-start mb-8 overflow-x-auto">
            <TabsTrigger value="all">All Projects</TabsTrigger>
            {categories.map((category) => (
              <TabsTrigger key={category.id} value={category.slug}>
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="all" className="mt-0">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {allProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
            {allProjects.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No projects published yet.</p>
              </div>
            )}
          </TabsContent>

          {categories.map((category) => (
            <TabsContent key={category.id} value={category.slug} className="mt-0">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {projectsApi.getByCategory(category.slug).map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
              {projectsApi.getByCategory(category.slug).length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">No projects in this category yet.</p>
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>

        {/* Call to Action */}
        <div className="mt-12 flex flex-col items-center gap-6 rounded-lg border p-8 text-center">
          <h2 className="text-2xl font-bold">Need a Custom Solution?</h2>
          <p className="text-muted-foreground max-w-2xl">
            Don't see exactly what you need? I specialize in building custom AI solutions 
            tailored to your specific business requirements.
          </p>
          <Link href="/contact">
            <Button size="lg">Schedule a Consultation</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: any }) {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>{project.title}</CardTitle>
        <CardDescription>{project.shortDescription}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-sm text-muted-foreground mb-4">
          {project.longDescription}
        </p>
        <div className="flex flex-col gap-2">
          <h4 className="text-sm font-medium">Key Features:</h4>
          <ul className="text-sm text-muted-foreground space-y-1 list-disc pl-4">
            {project.features.map((feature: string, i: number) => (
              <li key={i}>{feature}</li>
            ))}
          </ul>
        </div>
        {project.technologies.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-3">
            {project.technologies.slice(0, 4).map((tech: string, i: number) => (
              <span key={i} className="px-2 py-1 text-xs bg-muted rounded-md">
                {tech}
              </span>
            ))}
          </div>
        )}
      </CardContent>
      <CardFooter className="flex gap-2">
        {project.demoUrl && (
          <Link href={project.demoUrl}>
            <Button>Try Live Demo</Button>
          </Link>
        )}
        <Link href="/contact">
          <Button variant="outline">Get a Quote</Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
