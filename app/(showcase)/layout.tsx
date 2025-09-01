import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ShowcaseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/" className="font-bold text-xl">
              Basheer<span className="text-muted-foreground">Folio</span>
            </Link>
            <nav className="hidden md:flex gap-6">
              <Link 
                href="/" 
                className="text-sm font-medium transition-colors hover:text-foreground/80"
              >
                Home
              </Link>
              <Link 
                href="/portfolio" 
                className="text-sm font-medium transition-colors hover:text-foreground/80"
              >
                Solutions Hub
              </Link>
              <Link 
                href="/about" 
                className="text-sm font-medium transition-colors hover:text-foreground/80"
              >
                About
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/contact">
              <Button variant="outline" className="hidden md:flex">
                Contact Me
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button>
                Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </header>
      <main className="flex-1">
        {children}
      </main>
      <footer className="border-t bg-background">
        <div className="container flex flex-col md:flex-row items-center justify-between py-10 md:py-8">
          <div className="flex flex-col items-center md:items-start gap-4 md:gap-2">
            <Link href="/" className="font-bold">
              BasheerFolio
            </Link>
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} All rights reserved.
            </p>
          </div>
          <div className="flex items-center gap-4 mt-6 md:mt-0">
            <Link 
              href="/privacy" 
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Privacy
            </Link>
            <Link 
              href="/terms" 
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Terms
            </Link>
            <Link 
              href="/contact" 
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
