"use client";

import Link from "next/link";
import { Compass, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-6 text-slate-900 dark:text-slate-100">
      <div className="text-center max-w-md space-y-6">
        <div className="h-20 w-20 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center mx-auto text-blue-600">
          <Compass className="h-10 w-10 animate-spin-slow" />
        </div>
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold">404 - Page Not Found</h1>
          <p className="text-sm text-gray-500">
            Oops! The destination or page you are looking for doesn't exist or has moved.
          </p>
        </div>
        <Button asChild variant="gradient" size="lg" className="gap-2">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            <span>Return to Home</span>
          </Link>
        </Button>
      </div>
    </div>
  );
}
