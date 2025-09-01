import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { blogApi } from "@/lib/data";

export default function BlogPage() {
  const posts = blogApi.getAll();

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Blog Posts</h1>
          <p className="text-muted-foreground">
            Manage your blog content and articles.
          </p>
        </div>
        <Link href="/dashboard/blog/new">
          <Button>Write New Post</Button>
        </Link>
      </div>

      <div className="grid gap-4">
        {posts.map((post) => (
          <Card key={post.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    {post.title}
                    <span className={`px-2 py-1 text-xs rounded-md ${
                      post.status === 'published' 
                        ? 'bg-green-500/20 text-green-500' 
                        : post.status === 'draft'
                        ? 'bg-yellow-500/20 text-yellow-500'
                        : 'bg-gray-500/20 text-gray-500'
                    }`}>
                      {post.status}
                    </span>
                    {post.featured && (
                      <span className="px-2 py-1 text-xs rounded-md bg-blue-500/20 text-blue-500">
                        Featured
                      </span>
                    )}
                  </CardTitle>
                  <CardDescription>{post.excerpt}</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Link href={`/dashboard/blog/${post.id}/edit`}>
                    <Button variant="outline" size="sm">Edit</Button>
                  </Link>
                  <Link href={`/blog/${post.slug}`}>
                    <Button variant="ghost" size="sm">View</Button>
                  </Link>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-3">
                {post.tags.map((tag, i) => (
                  <span key={i} className="px-2 py-1 text-xs bg-muted rounded-md">
                    #{tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>By {post.author}</span>
                <span>Updated: {post.updatedAt.toLocaleDateString()}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {posts.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <h3 className="text-lg font-semibold mb-2">No blog posts yet</h3>
            <p className="text-muted-foreground mb-4">Start sharing your knowledge by creating your first post.</p>
            <Link href="/dashboard/blog/new">
              <Button>Write First Post</Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
