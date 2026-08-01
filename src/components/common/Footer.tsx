import Link from "next/link";
import { Plane, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-slate-900 text-white dark:border-gray-800">
      <div className="container mx-auto px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
                <Plane className="h-5 w-5" />
              </div>
              <span>RoamAI</span>
            </Link>
            <p className="text-sm text-gray-400 max-w-xs">
              AI-powered smart travel planning engine. Generate complete custom itineraries in seconds.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-sm text-gray-200 mb-3">Product</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/create-trip" className="hover:text-white transition-colors">AI Generator</Link></li>
              <li><Link href="/dashboard" className="hover:text-white transition-colors">My Trips</Link></li>
              <li><Link href="/#features" className="hover:text-white transition-colors">Features</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm text-gray-200 mb-3">Integrations</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><span className="text-gray-400">OpenAI GPT-4o</span></li>
              <li><span className="text-gray-400">Google Places & Maps</span></li>
              <li><span className="text-gray-400">Supabase DB</span></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm text-gray-200 mb-3">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400">
          <p>© {new Date().getFullYear()} RoamAI Inc. All rights reserved.</p>
          <p className="flex items-center gap-1 mt-2 sm:mt-0">
            <span>Built with</span>
            <Heart className="h-3.5 w-3.5 text-red-500 fill-red-500" />
            <span>using Next.js 15 & OpenAI</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
