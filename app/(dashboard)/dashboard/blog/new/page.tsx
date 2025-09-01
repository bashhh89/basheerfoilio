"use client";

import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ContentGenerator } from "@/components/ai/content-generator";
import { ContentAPI } from "@/lib/content-store";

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

      <Card>
        <CardHeader>
          <CardTitle>AI-Powered Blog Creation</CardTitle>
          <CardDescription>
            Use AI to generate ideas and content for your new blog post.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ContentGenerator 
            type="blog" 
            onSave={handleSave}
          />
        </CardContent>
      </Card>
    </div>
  );
}
