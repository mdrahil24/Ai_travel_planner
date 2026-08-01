"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  Sparkles, 
  MapPin, 
  Calendar, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2 
} from "lucide-react";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function CreateTripPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Form State
  const [destination, setDestination] = useState("");
  const [startDate, setStartDate] = useState("2026-05-15");
  const [endDate, setEndDate] = useState("2026-05-20");
  const [durationDays, setDurationDays] = useState(5);
  const [budgetTotal, setBudgetTotal] = useState(1500);
  const [travelStyle, setTravelStyle] = useState("standard");
  const [companion, setCompanion] = useState("couple");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    "Culture & History",
    "Local Food & Dining"
  ]);

  const styleOptions = [
    { id: "budget", name: "Budget & Backpacker", desc: "Hostels, street food, public transit", icon: "💰" },
    { id: "standard", name: "Standard & Comfort", desc: "3-4★ hotels, mixed dining, top attractions", icon: "⚖️" },
    { id: "luxury", name: "Luxury & Executive", desc: "5★ resorts, fine dining, private transfers", icon: "👑" },
  ];

  const companionOptions = [
    { id: "solo", name: "Solo Explorer", desc: "Independent travel & flexible pacing", icon: "🎒" },
    { id: "couple", name: "Romantic Couple", desc: "Scenic views, dining & cozy spots", icon: "❤️" },
    { id: "family", name: "Family with Kids", desc: "Kid-friendly activities & spacious stays", icon: "👨‍👩‍👧" },
    { id: "friends", name: "Group of Friends", desc: "Nightlife, group tours & adventure", icon: "🎉" },
  ];

  const interestTags = [
    "Culture & History",
    "Local Food & Dining",
    "Nature & Parks",
    "Shopping & Markets",
    "Nightlife & Bars",
    "Museums & Art",
    "Relaxation & Spa",
    "Beach & Water Sports",
  ];

  const toggleInterest = (tag: string) => {
    if (selectedInterests.includes(tag)) {
      setSelectedInterests(selectedInterests.filter((t) => t !== tag));
    } else {
      setSelectedInterests([...selectedInterests, tag]);
    }
  };

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/generate-trip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          destination,
          startDate,
          endDate,
          durationDays,
          budgetTotal,
          travelStyle,
          companion,
          interests: selectedInterests,
        }),
      });

      const data = await res.json();
      if (data.success && data.trip) {
        // Save to local storage for demo persistence
        localStorage.setItem(`trip-${data.trip.id}`, JSON.stringify(data.trip));
        router.push(`/trip/${data.trip.id}`);
      }
    } catch (err) {
      console.error("Trip generation failed:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 sm:px-6 py-10 max-w-3xl">
        {/* Step Progress Indicator */}
        <div className="flex items-center justify-between mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2 flex-1">
              <div
                className={`h-9 w-9 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                  step === s
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30 ring-4 ring-blue-100 dark:ring-blue-900"
                    : step > s
                    ? "bg-emerald-500 text-white"
                    : "bg-gray-200 text-gray-500 dark:bg-gray-800"
                }`}
              >
                {step > s ? <CheckCircle2 className="h-5 w-5" /> : s}
              </div>
              <div
                className={`h-1 flex-1 rounded-full ${
                  step > s ? "bg-emerald-500" : "bg-gray-200 dark:bg-gray-800"
                } ${s === 3 ? "hidden" : ""}`}
              />
            </div>
          ))}
        </div>

        {/* STEP 1: Destination & Dates */}
        {step === 1 && (
          <Card className="p-6 sm:p-8 border-gray-200/80 dark:border-gray-800 shadow-xl">
            <CardHeader className="p-0 mb-6">
              <Badge variant="secondary" className="w-fit mb-2">Step 1 of 3</Badge>
              <CardTitle className="text-2xl font-bold">Where & When are you traveling?</CardTitle>
              <CardDescription>Enter your target destination and estimated trip dates</CardDescription>
            </CardHeader>

            <CardContent className="p-0 space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                  Destination City or Country
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-3.5 h-5 w-5 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="e.g. Barcelona, Spain or Kyoto, Japan"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="pl-11 h-12 text-base"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                    Start Date
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
                    <Input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="pl-10 h-11 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                    End Date
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
                    <Input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="pl-10 h-11 text-sm"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                  Duration (Days): <span className="text-blue-600 font-extrabold">{durationDays} Days</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="14"
                  value={durationDays}
                  onChange={(e) => setDurationDays(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>

              <div className="pt-4 flex justify-end">
                <Button
                  variant="gradient"
                  size="lg"
                  disabled={!destination.trim()}
                  onClick={() => setStep(2)}
                  className="gap-2 font-bold"
                >
                  <span>Continue to Budget</span>
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* STEP 2: Budget & Style */}
        {step === 2 && (
          <Card className="p-6 sm:p-8 border-gray-200/80 dark:border-gray-800 shadow-xl">
            <CardHeader className="p-0 mb-6">
              <Badge variant="secondary" className="w-fit mb-2">Step 2 of 3</Badge>
              <CardTitle className="text-2xl font-bold">What is your Budget & Travel Style?</CardTitle>
              <CardDescription>Tailor accommodations and activity price ranges</CardDescription>
            </CardHeader>

            <CardContent className="p-0 space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300">
                    Total Estimated Budget
                  </label>
                  <span className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400">
                    ${budgetTotal.toLocaleString()} USD
                  </span>
                </div>
                <input
                  type="range"
                  min="300"
                  max="10000"
                  step="100"
                  value={budgetTotal}
                  onChange={(e) => setBudgetTotal(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">
                  Travel Style Preference
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {styleOptions.map((opt) => (
                    <div
                      key={opt.id}
                      onClick={() => setTravelStyle(opt.id)}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        travelStyle === opt.id
                          ? "border-blue-600 bg-blue-50/50 dark:bg-blue-950/40"
                          : "border-gray-200 dark:border-gray-800 hover:border-gray-300"
                      }`}
                    >
                      <div className="text-2xl mb-1">{opt.icon}</div>
                      <h4 className="font-bold text-sm text-gray-900 dark:text-white">{opt.name}</h4>
                      <p className="text-xs text-gray-500 mt-1">{opt.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">
                  Who are you traveling with?
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {companionOptions.map((comp) => (
                    <div
                      key={comp.id}
                      onClick={() => setCompanion(comp.id)}
                      className={`p-3 rounded-xl border-2 cursor-pointer text-center transition-all ${
                        companion === comp.id
                          ? "border-blue-600 bg-blue-50/50 dark:bg-blue-950/40"
                          : "border-gray-200 dark:border-gray-800 hover:border-gray-300"
                      }`}
                    >
                      <div className="text-xl mb-1">{comp.icon}</div>
                      <h4 className="font-bold text-xs">{comp.name}</h4>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex justify-between">
                <Button variant="outline" onClick={() => setStep(1)} className="gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back</span>
                </Button>
                <Button variant="gradient" size="lg" onClick={() => setStep(3)} className="gap-2 font-bold">
                  <span>Continue to Interests</span>
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* STEP 3: Interests & AI Generation */}
        {step === 3 && (
          <Card className="p-6 sm:p-8 border-gray-200/80 dark:border-gray-800 shadow-xl">
            <CardHeader className="p-0 mb-6">
              <Badge variant="secondary" className="w-fit mb-2">Step 3 of 3</Badge>
              <CardTitle className="text-2xl font-bold">Select Your Travel Interests</CardTitle>
              <CardDescription>Choose topics you want AI to prioritize in your daily plan</CardDescription>
            </CardHeader>

            <CardContent className="p-0 space-y-6">
              <div className="flex flex-wrap gap-2.5">
                {interestTags.map((tag) => {
                  const active = selectedInterests.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleInterest(tag)}
                      className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all ${
                        active
                          ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20"
                          : "bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>

              {/* Trip Parameters Summary */}
              <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-gray-200 dark:border-gray-800 space-y-2 text-xs">
                <h4 className="font-bold text-gray-900 dark:text-white uppercase tracking-wider">Trip Summary</h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-gray-600 dark:text-gray-300">
                  <div><strong>Destination:</strong> {destination}</div>
                  <div><strong>Duration:</strong> {durationDays} Days</div>
                  <div><strong>Budget:</strong> ${budgetTotal}</div>
                  <div><strong>Style:</strong> {travelStyle}</div>
                </div>
              </div>

              <div className="pt-4 flex justify-between items-center">
                <Button variant="outline" onClick={() => setStep(2)} className="gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back</span>
                </Button>

                <Button
                  variant="gradient"
                  size="lg"
                  disabled={loading}
                  onClick={handleGenerate}
                  className="px-8 font-bold gap-2 shadow-xl shadow-blue-500/25"
                >
                  <Sparkles className="h-5 w-5 animate-spin" />
                  <span>{loading ? "Crafting AI Itinerary..." : "Generate AI Trip"}</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </main>

      <Footer />
    </div>
  );
}
