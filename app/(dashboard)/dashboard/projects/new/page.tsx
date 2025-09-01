"use client";

import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ContentGenerator } from "@/components/ai/content-generator";
import { ContentAPI } from "@/lib/content-store";

export default function NewProjectPage() {
  const router = useRouter();

  const handleSave = (content: any) => {
    const newProject = ContentAPI.createProject({
      ...content,
      shortDescription: content.shortDescription,
      longDescription: content.content,
      features: [],
      technologies: [],
      demoUrl: "",
      githubUrl: "",
      imageUrl: "",
      featured: false
    });
    
    router.push("/dashboard/projects");
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Create New Project</h1>
          <p className="text-muted-foreground">
            Add a new project to your portfolio using AI assistance.
          </p>
        </div>
        <Link href="/dashboard/projects">
          <Button variant="outline">Back to Projects</Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>AI-Powered Project Creation</CardTitle>
          <CardDescription>
            Use AI to generate ideas and content for your new project.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ContentGenerator 
            type="project" 
            onSave={handleSave}
          />
        </CardContent>
      </Card>
    </div>
  );
}
