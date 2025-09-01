import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { blogApi } from "@/lib/data";

export default function BlogPage() {
  const posts = blogApi.getAll().filter(p => p.status === 'published');

  return (
    <div className="container py-12 md:py-24">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight mb-4">Blog</h1>
          <p className="text-xl text-muted-foreground">
            Insights, tutorials, and thoughts on AI and business automation.
          </p>
        </div>

        <div className="grid gap-8">
          {posts.map((post) => (
            <Card key={post.id} className="overflow-hidden">
              {post.imageUrl && (
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={post.imageUrl} 
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <CardHeader>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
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
                <CardTitle className="text-2xl">
                  <Link href={`/blog/${post.slug}`} className="hover:text-primary">
                    {post.title}
                  </Link>
                </CardTitle>
                <CardDescription className="text-base">
                  {post.excerpt}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag, i) => (
                      <span key={i} className="px-2 py-1 text-xs bg-muted rounded-md">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <Link href={`/blog/${post.slug}`}>
                    <Button variant="outline">Read More</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {posts.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-lg font-semibold mb-2">No blog posts yet</h3>
            <p className="text-muted-foreground">Check back soon for new content!</p>
          </div>
        )}
      </div>
    </div>
  );
}
