'use client';

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useAuth } from '@/contexts/auth-context';
import { useEffect, useState } from 'react';

export function SiteHeader() {
  const { isAuthenticated, logout } = useAuth();
  const [mounted, setMounted] = useState(false);

  // This is needed to avoid hydration errors
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur">
        <div className="container flex h-14 items-center">
          <div className="mr-4 hidden md:flex">
            <Link href="/" className="mr-6 flex items-center space-x-2">
              <span className="hidden font-bold sm:inline-block">BasheerFolio</span>
            </Link>
          </div>
          <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
            <nav className="flex items-center">
              <Link href="/portfolio" className="text-sm font-medium transition-colors hover:text-primary">
                Solutions
              </Link>
              <Link href="/blog" className="text-sm font-medium transition-colors hover:text-primary ml-4">
                Blog
              </Link>
              <Link href="/contact" className="text-sm font-medium transition-colors hover:text-primary ml-4">
                Contact
              </Link>
            </nav>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur">
      <div className="container flex h-14 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className="hidden font-bold sm:inline-block">BasheerFolio</span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <nav className="flex items-center">
            <Link href="/portfolio" className="text-sm font-medium transition-colors hover:text-primary">
              Solutions
            </Link>
            <Link href="/blog" className="text-sm font-medium transition-colors hover:text-primary ml-4">
              Blog
            </Link>
            <Link href="/contact" className="text-sm font-medium transition-colors hover:text-primary ml-4">
              Contact
            </Link>
          </nav>
          <div className="flex items-center">
            {isAuthenticated ? (
              <>
                <Link href="/dashboard">
                  <Button variant="ghost" size="sm" className="mr-2">
                    Dashboard
                  </Button>
                </Link>
                <Button variant="outline" size="sm" onClick={logout}>
                  Logout
                </Button>
              </>
            ) : (
              <Link href="/login">
                <Button variant="outline" size="sm">
                  Login
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}