"use client";

import Link from "next/link";
import { Plane, Sparkles, User } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-200/80 bg-white/80 backdrop-blur-md dark:border-gray-800/80 dark:bg-gray-950/80">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-gray-900 dark:text-white">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 shadow-md shadow-blue-500/20 text-white">
            <Plane className="h-5 w-5" />
          </div>
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent font-extrabold">
            RoamAI
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-gray-600 dark:text-gray-300">
          <Link href="/" className="hover:text-blue-600 transition-colors">
            Explore
          </Link>
          <Link href="/create-trip" className="flex items-center gap-1.5 hover:text-blue-600 transition-colors">
            <Sparkles className="h-4 w-4 text-blue-500" />
            <span>AI Trip Planner</span>
          </Link>
          <Link href="/dashboard" className="hover:text-blue-600 transition-colors">
            Dashboard
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Button asChild variant="gradient" size="sm" className="hidden sm:inline-flex gap-1.5">
            <Link href="/create-trip">
              <Sparkles className="h-4 w-4" />
              <span>Create Trip</span>
            </Link>
          </Button>

          <Button asChild variant="outline" size="sm" className="gap-2">
            <Link href="/login">
              <User className="h-4 w-4" />
              <span>Sign In</span>
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
