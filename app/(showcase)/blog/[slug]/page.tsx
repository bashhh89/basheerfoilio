import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { blogApi } from "@/lib/data";

interface BlogPostProps {
  params: {
    slug: string;
  };
}

export default function BlogPost({ params }: BlogPostProps) {
  const post = blogApi.getBySlug(params.slug);
  
  if (!post) {
    notFound();
  }

  return (
    <div className="container py-12 md:py-24">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <Link href="/blog">
            <Button variant="outline" className="mb-6">
              ← Back to Blog
            </Button>
          </Link>
          
          {post.imageUrl && (
            <div className="aspect-video overflow-hidden rounded-lg mb-8">
              <img 
                src={post.imageUrl} 
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="mb-6">
            <h1 className="text-4xl font-bold tracking-tight mb-4">{post.title}</h1>
            <div className="flex items-center gap-2 text-muted-foreground mb-4">
              <span>By {post.author}</span>
              <span>•</span>
              <span>{post.createdAt.toLocaleDateString()}</span>
              {post.featured && (
                <>
                  <span>•</span>
                  <span className="px-2 py-1 text-xs bg-blue-500/20 text-blue-500 rounded-md">
                    Featured
                  </span>
                </>
              )}
            </div>
            <p className="text-xl text-muted-foreground">{post.excerpt}</p>
          </div>

          {post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {post.tags.map((tag, i) => (
                <span key={i} className="px-3 py-1 text-sm bg-muted rounded-md">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="prose prose-gray dark:prose-invert max-w-none">
          <div dangerouslySetInnerHTML={{ 
            __html: post.content.replace(/\n/g, '<br />') 
          }} />
        </div>

        <div className="mt-12 pt-8 border-t">
          <div className="flex items-center justify-between">
            <Link href="/blog">
              <Button variant="outline">
                ← Back to Blog
              </Button>
            </Link>
            <Link href="/contact">
              <Button>
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
