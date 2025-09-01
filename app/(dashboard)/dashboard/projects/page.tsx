import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { projectsApi } from "@/lib/data";

export default function ProjectsPage() {
  const projects = projectsApi.getAll();

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
          <p className="text-muted-foreground">
            Manage your portfolio projects and solutions.
          </p>
        </div>
        <Link href="/dashboard/projects/new">
          <Button>Add New Project</Button>
        </Link>
      </div>

      <div className="grid gap-4">
        {projects.map((project) => (
          <Card key={project.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    {project.title}
                    <span className={`px-2 py-1 text-xs rounded-md ${
                      project.status === 'published' 
                        ? 'bg-green-500/20 text-green-500' 
                        : project.status === 'draft'
                        ? 'bg-yellow-500/20 text-yellow-500'
                        : 'bg-gray-500/20 text-gray-500'
                    }`}>
                      {project.status}
                    </span>
                    {project.featured && (
                      <span className="px-2 py-1 text-xs rounded-md bg-blue-500/20 text-blue-500">
                        Featured
                      </span>
                    )}
                  </CardTitle>
                  <CardDescription>{project.shortDescription}</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Link href={`/dashboard/projects/${project.id}/edit`}>
                    <Button variant="outline" size="sm">Edit</Button>
                  </Link>
                  <Link href={`/dashboard/projects/${project.id}`}>
                    <Button variant="ghost" size="sm">View</Button>
                  </Link>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-3">
                {project.features.slice(0, 3).map((feature, i) => (
                  <span key={i} className="px-2 py-1 text-xs bg-muted rounded-md">
                    {feature}
                  </span>
                ))}
                {project.features.length > 3 && (
                  <span className="px-2 py-1 text-xs bg-muted rounded-md">
                    +{project.features.length - 3} more
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Category: {project.category}</span>
                <span>Updated: {project.updatedAt.toLocaleDateString()}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {projects.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <h3 className="text-lg font-semibold mb-2">No projects yet</h3>
            <p className="text-muted-foreground mb-4">Get started by creating your first project.</p>
            <Link href="/dashboard/projects/new">
              <Button>Create Project</Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
