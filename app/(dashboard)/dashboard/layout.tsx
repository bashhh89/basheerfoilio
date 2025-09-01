import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  LayoutDashboard, 
  BarChart3, 
  FolderCode, 
  FileText, 
  FileCode, 
  Mail, 
  Settings, 
  Sparkles,
  PlusCircle
} from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-50 hidden w-64 flex-col border-r border-border bg-card md:flex">
        <div className="flex h-16 items-center border-b border-border px-6">
          <Link href="/dashboard" className="flex items-center gap-2 font-bold">
            <span className="text-lg">Admin</span>
            <span className="text-muted-foreground text-sm">Dashboard</span>
          </Link>
        </div>
        <div className="flex flex-1 flex-col gap-1 p-4">
          <nav className="grid gap-1">
            <Link
              href="/dashboard"
              className="flex items-center gap-3 rounded-md px-3 py-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <LayoutDashboard className="h-4 w-4" />
              Dashboard
            </Link>
            <Link
              href="/dashboard/projects"
              className="flex items-center gap-3 rounded-md px-3 py-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <FolderCode className="h-4 w-4" />
              Projects
            </Link>
            <Link
              href="/dashboard/blog"
              className="flex items-center gap-3 rounded-md px-3 py-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <FileText className="h-4 w-4" />
              Blog Posts
            </Link>
            <Link
              href="/dashboard/pages"
              className="flex items-center gap-3 rounded-md px-3 py-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <FileCode className="h-4 w-4" />
              Pages
            </Link>
            <Link
              href="/dashboard/ai-assistant"
              className="flex items-center gap-3 rounded-md px-3 py-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <Sparkles className="h-4 w-4" />
              AI Assistant
            </Link>
            <div className="border-t border-border my-2"></div>
            <Link
              href="/dashboard/projects/new"
              className="flex items-center gap-3 rounded-md px-3 py-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <PlusCircle className="h-4 w-4" />
              New Project
            </Link>
            <Link
              href="/dashboard/blog/new"
              className="flex items-center gap-3 rounded-md px-3 py-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <PlusCircle className="h-4 w-4" />
              New Blog Post
            </Link>
            <Link
              href="/dashboard/pages/new"
              className="flex items-center gap-3 rounded-md px-3 py-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <PlusCircle className="h-4 w-4" />
              New Page
            </Link>
          </nav>
        </div>
        <div className="mt-auto border-t border-border p-4">
          <Link href="/">
            <Button variant="outline" className="w-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mr-2 h-4 w-4"
              >
                <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
              Back to Home
            </Button>
          </Link>
        </div>
      </aside>
      
      {/* Mobile Header */}
      <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b border-border bg-card px-4 md:hidden">
        <Link href="/dashboard" className="flex items-center gap-2 font-bold">
          <span>Admin</span>
          <span className="text-muted-foreground text-sm">Dashboard</span>
        </Link>
      </header>

      {/* Main Content */}
      <main className="md:pl-64">
        <div className="container mx-auto p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
