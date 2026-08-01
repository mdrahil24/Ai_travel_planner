"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Plus, 
  Plane, 
  Calendar, 
  MapPin, 
  DollarSign, 
  Trash2, 
  Share2, 
  Eye, 
  Sparkles, 
  Clock 
} from "lucide-react";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { TripPlan } from "@/types";

export default function DashboardPage() {
  const [trips, setTrips] = useState<TripPlan[]>([
    {
      id: "trip-1",
      title: "Spring Break in Tokyo & Kyoto",
      destination: "Tokyo, Japan",
      startDate: "2026-04-10",
      endDate: "2026-04-17",
      durationDays: 7,
      budgetTotal: 2200,
      currency: "USD",
      travelStyle: "standard",
      companion: "couple",
      interests: ["Culture", "Food", "Anime", "Temples"],
      itinerary: [],
      hotels: [],
      restaurants: [],
      coverImageUrl: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80",
      createdAt: "2026-03-01",
      updatedAt: "2026-03-01",
    },
    {
      id: "trip-2",
      title: "Romantic Getaway in Paris",
      destination: "Paris, France",
      startDate: "2026-06-01",
      endDate: "2026-06-05",
      durationDays: 5,
      budgetTotal: 1800,
      currency: "USD",
      travelStyle: "luxury",
      companion: "couple",
      interests: ["Museums", "Wine", "Architecture"],
      itinerary: [],
      hotels: [],
      restaurants: [],
      coverImageUrl: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
      createdAt: "2026-02-15",
      updatedAt: "2026-02-15",
    },
  ]);

  const handleDeleteTrip = (id: string) => {
    setTrips(trips.filter((t) => t.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 sm:px-6 py-8">
        {/* Header Title Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
              My Travel Dashboard
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Manage your saved itineraries, generated trips, and favorite destinations
            </p>
          </div>

          <Link href="/create-trip">
            <Button variant="gradient" size="default" className="gap-2 shadow-lg shadow-blue-500/20">
              <Plus className="h-5 w-5" />
              <span>Create New Trip</span>
            </Button>
          </Link>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <Card className="p-5 border-gray-200/70 dark:border-gray-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Trips</p>
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{trips.length}</h3>
              </div>
              <div className="h-11 w-11 rounded-2xl bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-600">
                <Plane className="h-5 w-5" />
              </div>
            </div>
          </Card>

          <Card className="p-5 border-gray-200/70 dark:border-gray-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Days Planned</p>
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">
                  {trips.reduce((acc, curr) => acc + curr.durationDays, 0)} Days
                </h3>
              </div>
              <div className="h-11 w-11 rounded-2xl bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600">
                <Clock className="h-5 w-5" />
              </div>
            </div>
          </Card>

          <Card className="p-5 border-gray-200/70 dark:border-gray-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Planned Budget</p>
                <h3 className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                  ${trips.reduce((acc, curr) => acc + curr.budgetTotal, 0).toLocaleString()}
                </h3>
              </div>
              <div className="h-11 w-11 rounded-2xl bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center text-emerald-600">
                <DollarSign className="h-5 w-5" />
              </div>
            </div>
          </Card>
        </div>

        {/* Trips Grid Tabs */}
        <Tabs defaultValue="all" className="w-full space-y-6">
          <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-800 pb-2">
            <TabsList className="bg-transparent gap-2 p-0 h-auto">
              <TabsTrigger value="all" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white rounded-lg px-4 py-2">
                All Trips ({trips.length})
              </TabsTrigger>
              <TabsTrigger value="favorites" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white rounded-lg px-4 py-2">
                Favorites
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="all">
            {trips.length === 0 ? (
              <Card className="p-12 text-center border-dashed border-2">
                <div className="max-w-sm mx-auto space-y-4">
                  <div className="h-16 w-16 rounded-full bg-blue-50 dark:bg-blue-950 flex items-center justify-center text-blue-600 mx-auto">
                    <Sparkles className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold">No trips created yet</h3>
                  <p className="text-sm text-gray-500">
                    Use our AI trip generator to build your first detailed daily itinerary in seconds.
                  </p>
                  <Link href="/create-trip" className="inline-block">
                    <Button variant="gradient">Create Your First Trip</Button>
                  </Link>
                </div>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {trips.map((trip) => (
                  <Card key={trip.id} className="overflow-hidden group hover:shadow-xl transition-all duration-300">
                    <div className="relative h-44 w-full overflow-hidden">
                      <img
                        src={trip.coverImageUrl}
                        alt={trip.destination}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3">
                        <Badge variant="secondary" className="bg-black/50 text-white backdrop-blur-md border-none">
                          {trip.travelStyle.toUpperCase()}
                        </Badge>
                      </div>
                      <div className="absolute top-3 right-3 flex items-center gap-1.5">
                        <Button
                          variant="glass"
                          size="icon"
                          className="h-8 w-8 bg-black/50 text-white hover:text-red-400 border-none"
                          onClick={() => handleDeleteTrip(trip.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <CardContent className="p-5 space-y-4">
                      <div>
                        <h3 className="font-bold text-lg text-gray-900 dark:text-white line-clamp-1">
                          {trip.title}
                        </h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-1">
                          <MapPin className="h-3.5 w-3.5 text-blue-500" />
                          <span>{trip.destination}</span>
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs py-2 border-y border-gray-100 dark:border-gray-800 text-gray-600 dark:text-gray-300">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-gray-400" />
                          <span>{trip.durationDays} Days</span>
                        </div>
                        <div className="flex items-center gap-1.5 font-semibold text-emerald-600 dark:text-emerald-400">
                          <DollarSign className="h-3.5 w-3.5" />
                          <span>${trip.budgetTotal}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-1">
                        <Link href={`/trip/${trip.id}`} className="flex-1">
                          <Button variant="outline" size="sm" className="w-full gap-1.5">
                            <Eye className="h-4 w-4" />
                            <span>View Itinerary</span>
                          </Button>
                        </Link>
                        <Button variant="ghost" size="icon" className="h-9 w-9">
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="favorites">
            <Card className="p-12 text-center">
              <p className="text-gray-500">Your saved favorite trips will appear here.</p>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      <Footer />
    </div>
  );
}
