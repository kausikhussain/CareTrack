import Link from "next/link";
import { Activity } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "./ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <Activity className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            <span className="text-xl font-bold tracking-tight text-blue-900 dark:text-blue-100">
              CareTrack
            </span>
          </Link>
        </div>
        
        <nav className="hidden md:flex flex-1 items-center justify-center gap-6 text-sm font-medium">
          <Link href="#features" className="transition-colors hover:text-blue-600">Features</Link>
          <Link href="#how-it-works" className="transition-colors hover:text-blue-600">How it Works</Link>
          <Link href="#testimonials" className="transition-colors hover:text-blue-600">Testimonials</Link>
        </nav>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          <Link href="/auth/login">
            <Button variant="outline" className="hidden sm:inline-flex">Sign In</Button>
          </Link>
          <Link href="/auth/register">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">Get Started</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
