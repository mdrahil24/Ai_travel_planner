"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  MapPin,
  Calendar,
  Clock,
  Star,
  Hotel,
  ArrowLeft,
  Heart,
  Users,
  Sparkles,
  Printer,
} from "lucide-react";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { WeatherWidget } from "@/components/common/WeatherWidget";
import { BudgetCalculator } from "@/components/common/BudgetCalculator";
import { CurrencyConverter } from "@/components/common/CurrencyConverter";
import { MapViewer } from "@/components/common/MapViewer";
import { TripPlan } from "@/types";
import { formatCurrency } from "@/utils";

export default function TripDetailPage() {
  const params = useParams();
  const tripId = params.id as string;
  const [trip, setTrip] = useState<TripPlan | null>(null);
  const [activeDay, setActiveDay] = useState("1");
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(`trip-${tripId}`);
    if (stored) {
      setTrip(JSON.parse(stored));
    }
  }, [tripId]);

  if (!trip) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
        <Navbar />
        <main className="flex-1 flex items-center justify-center p-8">
          <div className="text-center space-y-4">
            <div className="h-16 w-16 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center mx-auto animate-pulse">
              <Sparkles className="h-8 w-8 text-blue-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Loading Your Trip Itinerary...</h2>
            <p className="text-sm text-gray-500">
              No trip found.{" "}
              <Link href="/create-trip" className="text-blue-600 underline font-semibold">
                Create a new trip
              </Link>
            </p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const totalActivities = trip.itinerary.reduce((acc, day) => acc + day.activities.length, 0);
  const totalEstimatedCost = trip.itinerary.reduce(
    (acc, day) => acc + day.activities.reduce((a, act) => a + act.estimatedCost, 0),
    0
  );

  const currentDayActivities = trip.itinerary.find((d) => String(d.dayNumber) === activeDay)?.activities || [];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Navbar />

      <main className="flex-1">
        {/* Hero Banner */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden">
          <img
            src={trip.coverImageUrl || "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1600&q=80"}
            alt={trip.destination}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 container mx-auto">
            <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-white/80 hover:text-white text-sm font-medium mb-3 transition-colors">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Dashboard</span>
            </Link>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">{trip.title}</h1>
            <div className="flex flex-wrap items-center gap-3 mt-3 text-sm text-white/80">
              <span className="flex items-center gap-1"><MapPin className="h-4 w-4 text-blue-400" /> {trip.destination}</span>
              <span className="flex items-center gap-1"><Calendar className="h-4 w-4 text-indigo-400" /> {trip.durationDays} Days</span>
              <span className="flex items-center gap-1"><Users className="h-4 w-4 text-emerald-400" /> {trip.companion}</span>
              <Badge variant="glass" className="bg-white/20 text-white backdrop-blur-md">
                {trip.travelStyle.toUpperCase()}
              </Badge>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 py-8">
          {/* Action Buttons Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <Button
                variant={isFavorite ? "default" : "outline"}
                size="sm"
                className="gap-1.5"
                onClick={() => setIsFavorite(!isFavorite)}
              >
                <Heart className={`h-4 w-4 ${isFavorite ? "fill-white" : ""}`} />
                <span>{isFavorite ? "Saved to Favorites" : "Save to Favorites"}</span>
              </Button>
              <Button variant="outline" size="sm" className="gap-1.5" onClick={() => window.print()}>
                <Printer className="h-4 w-4" />
                <span>Print / Save PDF</span>
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="py-1 px-3 text-xs font-semibold">
                Budget: {formatCurrency(trip.budgetTotal)}
              </Badge>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            <Card className="p-4 border-gray-200/70 dark:border-gray-800 shadow-sm">
              <p className="text-xs font-semibold text-gray-500 uppercase">Total Budget</p>
              <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">{formatCurrency(trip.budgetTotal)}</p>
            </Card>
            <Card className="p-4 border-gray-200/70 dark:border-gray-800 shadow-sm">
              <p className="text-xs font-semibold text-gray-500 uppercase">Est. Activity Cost</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{formatCurrency(totalEstimatedCost)}</p>
            </Card>
            <Card className="p-4 border-gray-200/70 dark:border-gray-800 shadow-sm">
              <p className="text-xs font-semibold text-gray-500 uppercase">Total Activities</p>
              <p className="text-2xl font-bold text-blue-600 mt-1">{totalActivities}</p>
            </Card>
            <Card className="p-4 border-gray-200/70 dark:border-gray-800 shadow-sm">
              <p className="text-xs font-semibold text-gray-500 uppercase">Destination</p>
              <p className="text-lg font-bold text-indigo-600 dark:text-indigo-400 mt-1 truncate">{trip.destination}</p>
            </Card>
          </div>

          {/* Main Grid: Left side details, Right side widgets */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left 2 columns: Itinerary, Hotels, Restaurants */}
            <div className="lg:col-span-2 space-y-8">
              {/* Google Map Viewer */}
              <MapViewer
                destination={trip.destination}
                activities={currentDayActivities.map((a) => ({ title: a.title, locationName: a.location.name }))}
              />

              {/* Main Content Tabs */}
              <Tabs defaultValue="itinerary" className="space-y-6">
                <TabsList className="bg-gray-100 dark:bg-gray-800 p-1 rounded-xl">
                  <TabsTrigger value="itinerary" className="rounded-lg font-semibold">Daily Itinerary</TabsTrigger>
                  <TabsTrigger value="hotels" className="rounded-lg font-semibold">Recommended Hotels</TabsTrigger>
                  <TabsTrigger value="restaurants" className="rounded-lg font-semibold">Dining & Cafes</TabsTrigger>
                </TabsList>

                {/* Itinerary Tab */}
                <TabsContent value="itinerary" className="space-y-6">
                  {/* Day Selector */}
                  <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-hide">
                    {trip.itinerary.map((day) => (
                      <button
                        key={day.dayNumber}
                        onClick={() => setActiveDay(String(day.dayNumber))}
                        className={`flex-shrink-0 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                          activeDay === String(day.dayNumber)
                            ? "bg-blue-600 text-white shadow-lg shadow-blue-500/25"
                            : "bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        Day {day.dayNumber}
                      </button>
                    ))}
                  </div>

                  {/* Activities Timeline */}
                  {trip.itinerary
                    .filter((day) => String(day.dayNumber) === activeDay)
                    .map((day) => (
                      <div key={day.dayNumber} className="space-y-4">
                        <div className="flex items-center gap-3 mb-4 p-4 rounded-xl bg-blue-50/50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/50">
                          <div className="h-10 w-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-extrabold text-lg shadow-md shadow-blue-500/20">
                            {day.dayNumber}
                          </div>
                          <div>
                            <h3 className="font-bold text-lg text-gray-900 dark:text-white">{day.theme}</h3>
                            <p className="text-xs text-gray-500">{day.activities.length} planned experiences</p>
                          </div>
                        </div>

                        <div className="space-y-4 relative before:absolute before:left-5 before:top-3 before:bottom-3 before:w-0.5 before:bg-blue-200 dark:before:bg-blue-900">
                          {day.activities.map((activity) => (
                            <Card key={activity.id} className="ml-10 relative overflow-hidden hover:shadow-md transition-all border-gray-200/70 dark:border-gray-800">
                              <div className="absolute -left-[2.35rem] top-6 h-3.5 w-3.5 rounded-full bg-blue-600 ring-4 ring-white dark:ring-slate-950" />
                              <CardContent className="p-5">
                                <div className="flex items-start justify-between gap-3">
                                  <div className="flex-1 space-y-2">
                                    <div className="flex items-center gap-2">
                                      <Badge variant="default" className="text-[10px] px-2 font-bold uppercase">
                                        {activity.category}
                                      </Badge>
                                      <span className="text-xs text-gray-500 font-medium flex items-center gap-1">
                                        <Clock className="h-3 w-3 text-blue-500" />
                                        {activity.timeSlot}
                                      </span>
                                    </div>
                                    <h4 className="font-bold text-base text-gray-900 dark:text-white">{activity.title}</h4>
                                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{activity.description}</p>
                                    <div className="flex items-center gap-4 text-xs text-gray-500 pt-1">
                                      <span className="flex items-center gap-1 font-medium">
                                        <MapPin className="h-3.5 w-3.5 text-blue-500" />
                                        {activity.location.name}
                                      </span>
                                      {activity.rating && (
                                        <span className="flex items-center gap-0.5 text-amber-600 font-bold">
                                          <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                                          {activity.rating}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                  <div className="text-right flex-shrink-0">
                                    <p className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">
                                      {formatCurrency(activity.estimatedCost)}
                                    </p>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </div>
                    ))}
                </TabsContent>

                {/* Hotels Tab */}
                <TabsContent value="hotels">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {trip.hotels.map((hotel) => (
                      <Card key={hotel.id} className="overflow-hidden hover:shadow-lg transition-all border-gray-200/70 dark:border-gray-800">
                        {hotel.imageUrl && (
                          <div className="h-48 w-full overflow-hidden">
                            <img
                              src={hotel.imageUrl}
                              alt={hotel.name}
                              className="h-full w-full object-cover hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                        )}
                        <CardContent className="p-5 space-y-3">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-bold text-lg text-gray-900 dark:text-white">{hotel.name}</h3>
                              <p className="text-xs text-gray-500 flex items-center gap-1 mt-1 font-medium">
                                <MapPin className="h-3.5 w-3.5 text-blue-500" />
                                {hotel.location.name}
                              </p>
                            </div>
                            <div className="flex items-center gap-1 text-amber-600">
                              <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                              <span className="font-bold text-sm">{hotel.rating}</span>
                            </div>
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-300">{hotel.description}</p>
                          <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-800">
                            <p className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400">
                              {formatCurrency(hotel.pricePerNight)}
                              <span className="text-xs text-gray-400 font-normal"> /night</span>
                            </p>
                            <Button variant="outline" size="sm" className="font-semibold">
                              <Hotel className="h-4 w-4 mr-1.5" />
                              Book Stay
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                {/* Restaurants Tab */}
                <TabsContent value="restaurants">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {trip.restaurants.map((rest) => (
                      <Card key={rest.id} className="p-5 hover:shadow-lg transition-all border-gray-200/70 dark:border-gray-800 space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-bold text-lg text-gray-900 dark:text-white">{rest.name}</h3>
                            <p className="text-xs text-gray-500 mt-0.5 font-medium">{rest.cuisine} Cuisine</p>
                          </div>
                          <div className="flex items-center gap-1 text-amber-600">
                            <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                            <span className="font-bold text-sm">{rest.rating}</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100 dark:border-gray-800">
                          <span className="flex items-center gap-1 text-gray-500 font-medium text-xs">
                            <MapPin className="h-3.5 w-3.5 text-blue-500" />
                            {rest.location.name}
                          </span>
                          <Badge variant="success" className="font-bold">{rest.priceRange}</Badge>
                        </div>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Right Side Widgets (Weather, Budget, Currency) */}
            <div className="space-y-6">
              <WeatherWidget destination={trip.destination} />
              <BudgetCalculator totalBudget={trip.budgetTotal} />
              <CurrencyConverter />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
