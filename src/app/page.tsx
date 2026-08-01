"use client";

import Link from "next/link";
import { 
  Sparkles, 
  MapPin, 
  Calendar, 
  DollarSign, 
  ArrowRight, 
  Compass, 
  ShieldCheck, 
  Star, 
  Hotel 
} from "lucide-react";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function LandingPage() {
  const destinations = [
    {
      city: "Tokyo, Japan",
      tag: "Cultural & Futuristic",
      days: "5 Days",
      budget: "$1,200",
      image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80",
    },
    {
      city: "Paris, France",
      tag: "Romantic & Gourmet",
      days: "4 Days",
      budget: "$1,500",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
    },
    {
      city: "Bali, Indonesia",
      tag: "Tropical Paradise",
      days: "7 Days",
      budget: "$850",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
    },
    {
      city: "Rome, Italy",
      tag: "Historic & Culinary",
      days: "5 Days",
      budget: "$1,100",
      image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-24 lg:pt-20 lg:pb-32 bg-gradient-to-b from-blue-50/50 via-white to-slate-50 dark:from-slate-950 dark:via-blue-950/20 dark:to-slate-950">
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <Badge variant="secondary" className="px-4 py-1.5 text-sm rounded-full gap-2 border-indigo-200 dark:border-indigo-800">
              <Sparkles className="h-4 w-4 text-blue-600 animate-pulse" />
              <span>Next-Gen AI Travel Assistant Powered by GPT-4o</span>
            </Badge>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight text-gray-900 dark:text-white">
              Plan Your Dream Trip in <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">Seconds, Not Hours</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto font-normal">
              Tell us where you want to go, your travel budget, and preferred style. Our AI crafts complete daily itineraries, handpicked hotel recommendations, and interactive Google Maps routes.
            </p>

            {/* Quick Generator Search Widget */}
            <div className="pt-4 max-w-2xl mx-auto">
              <Card className="p-3 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl shadow-2xl border-gray-200/80 dark:border-gray-800">
                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <div className="relative w-full flex-1">
                    <MapPin className="absolute left-3.5 top-3.5 h-5 w-5 text-gray-400" />
                    <Input
                      type="text"
                      placeholder="Where to? (e.g. Kyoto, Barcelona, NYC)"
                      className="pl-11 h-12 text-base border-transparent bg-gray-100/80 dark:bg-gray-800/80 focus-visible:ring-blue-600"
                    />
                  </div>
                  <Button asChild variant="gradient" size="lg" className="w-full sm:w-auto h-12 px-6 font-bold gap-2">
                    <Link href="/create-trip">
                      <Sparkles className="h-5 w-5" />
                      <span>Generate Trip</span>
                    </Link>
                  </Button>
                </div>
              </Card>
            </div>

            {/* Trust Badges */}
            <div className="pt-8 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-medium">
              <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-emerald-500" /> 100% Free AI Itineraries</span>
              <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-blue-500" /> Google Places Verified</span>
              <span className="flex items-center gap-1.5"><Star className="h-4 w-4 text-amber-500 fill-amber-500" /> 4.9/5 Rating (10k+ Trips)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-16 bg-white dark:bg-slate-900 border-y border-gray-100 dark:border-gray-800">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Popular Destinations</h2>
              <p className="text-gray-500 dark:text-gray-400 mt-1">Explore trending itineraries created by our AI community</p>
            </div>
            <Link href="/create-trip" className="mt-4 sm:mt-0 text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1">
              <span>Create custom itinerary</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {destinations.map((dest, idx) => (
              <Card key={idx} className="overflow-hidden group hover:-translate-y-1 transition-all duration-300">
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.city}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge variant="glass" className="bg-black/40 text-white backdrop-blur-md border-none">
                      {dest.tag}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-5">
                  <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2">{dest.city}</h3>
                  <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                    <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {dest.days}</span>
                    <span className="flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400"><DollarSign className="h-3.5 w-3.5" /> Est. {dest.budget}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Core AI Features */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Everything You Need for Effortless Travel</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2">Engineered to eliminate travel planning stress from start to finish</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-8 border-gray-200/60 dark:border-gray-800">
              <div className="h-12 w-12 rounded-2xl bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-600 mb-6">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">AI Daily Itineraries</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                Receive hour-by-hour day plans tailored precisely to your style, whether you are a budget backpacker or luxury seeker.
              </p>
            </Card>

            <Card className="p-8 border-gray-200/60 dark:border-gray-800">
              <div className="h-12 w-12 rounded-2xl bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 mb-6">
                <Hotel className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Hotels & Dining</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                Handpicked accommodation options with price estimates, user ratings, direct booking links, and local food spots.
              </p>
            </Card>

            <Card className="p-8 border-gray-200/60 dark:border-gray-800">
              <div className="h-12 w-12 rounded-2xl bg-violet-100 dark:bg-violet-900/50 flex items-center justify-center text-violet-600 mb-6">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Google Maps & Weather</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                Interactive map coordinates for every attraction along with real-time weather forecasts and budget tracking calculators.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Footer Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-4 sm:px-6 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold">Ready for Your Next Great Adventure?</h2>
          <p className="text-blue-100 max-w-xl mx-auto">Create a personalized travel plan in under 60 seconds completely free.</p>
          <Button asChild size="lg" className="bg-white text-blue-700 hover:bg-blue-50 font-bold px-8 shadow-xl">
            <Link href="/create-trip">
              Start Planning Now
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
