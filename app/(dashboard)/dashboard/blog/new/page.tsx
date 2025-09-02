"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ContentGenerator } from "@/components/ai/content-generator";
import { ContentAPI } from "@/lib/content-store";
import { ProjectBadge } from "@/components/project-badge";

export default function NewBlogPostPage() {
  const router = useRouter();

  const handleSave = (content: any) => {
    const newPost = ContentAPI.createBlog({
      ...content,
      author: "Ahmad Basheer",
      excerpt: content.shortDescription,
      slug: content.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || '',
      featured: false,
      imageUrl: ""
    });
    
    router.push("/dashboard/blog");
  };

  return (
    <div className="flex flex-col gap-8">
      <ProjectBadge projectName="AI Content Management System" />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Write New Blog Post</h1>
          <p className="text-muted-foreground">
            Create and publish a new blog post using AI assistance.
          </p>
        </div>
        <Link href="/dashboard/blog">
          <Button variant="outline">Back to Blog</Button>
        </Link>
      </div>

      <ContentGenerator
        type="blog"
        onSave={handleSave}
      />
    </div>
  );
}
