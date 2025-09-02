"use client";

import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ContentGenerator } from "@/components/ai/content-generator";
import { ContentAPI } from "@/lib/content-store";
import { ProjectBadge } from "@/components/project-badge";

export default function NewPagePage() {
  const router = useRouter();

  const handleSave = (content: any) => {
    const newPage = ContentAPI.createPage({
      ...content,
      slug: content.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || '',
      metaDescription: content.shortDescription,
      showInNavigation: false
    });
    
    router.push("/dashboard/pages");
  };

  return (
    <div className="flex flex-col gap-8">
      <ProjectBadge projectName="Automated Page Generation System" />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Create New Page</h1>
          <p className="text-muted-foreground">
            Add a new page to your website using AI assistance.
          </p>
        </div>
        <Link href="/dashboard/pages">
          <Button variant="outline">Back to Pages</Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>AI-Powered Page Creation</CardTitle>
          <CardDescription>
            Use AI to generate ideas and content for your new page.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ContentGenerator 
            type="page" 
            onSave={handleSave}
          />
        </CardContent>
      </Card>
    </div>
  );
}
