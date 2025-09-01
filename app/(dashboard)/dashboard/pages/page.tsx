import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { pagesApi } from "@/lib/data";

export default function PagesManagementPage() {
  const pages = pagesApi.getAll();

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Pages</h1>
          <p className="text-muted-foreground">
            Manage your website pages and content.
          </p>
        </div>
        <Link href="/dashboard/pages/new">
          <Button>Create New Page</Button>
        </Link>
      </div>

      <div className="grid gap-4">
        {pages.map((page) => (
          <Card key={page.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    {page.title}
                    <span className={`px-2 py-1 text-xs rounded-md ${
                      page.status === 'published' 
                        ? 'bg-green-500/20 text-green-500' 
                        : page.status === 'draft'
                        ? 'bg-yellow-500/20 text-yellow-500'
                        : 'bg-gray-500/20 text-gray-500'
                    }`}>
                      {page.status}
                    </span>
                    {page.showInNavigation && (
                      <span className="px-2 py-1 text-xs rounded-md bg-blue-500/20 text-blue-500">
                        In Navigation
                      </span>
                    )}
                  </CardTitle>
                  <CardDescription>/{page.slug}</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Link href={`/dashboard/pages/${page.id}/edit`}>
                    <Button variant="outline" size="sm">Edit</Button>
                  </Link>
                  <Link href={`/${page.slug}`}>
                    <Button variant="ghost" size="sm">View</Button>
                  </Link>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>{page.metaDescription || 'No meta description'}</span>
                <span>Updated: {page.updatedAt.toLocaleDateString()}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {pages.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <h3 className="text-lg font-semibold mb-2">No pages yet</h3>
            <p className="text-muted-foreground mb-4">Create your first page to get started.</p>
            <Link href="/dashboard/pages/new">
              <Button>Create Page</Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
