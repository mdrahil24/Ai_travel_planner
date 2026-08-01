"use client";

import { Navigation, Compass } from "lucide-react";
import { Card } from "@/components/ui/card";

interface MapViewerProps {
  destination: string;
  activities?: { title: string; locationName: string }[];
}

export function MapViewer({ destination, activities = [] }: MapViewerProps) {
  const mapSearchQuery = encodeURIComponent(destination);
  const mapEmbedUrl = `https://maps.google.com/maps?q=${mapSearchQuery}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

  return (
    <Card className="overflow-hidden border-gray-200/70 dark:border-gray-800 shadow-md">
      <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Compass className="h-5 w-5 text-blue-400 animate-spin-slow" />
          <h3 className="font-bold text-sm">Interactive Destination Map — {destination}</h3>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          <Navigation className="h-3.5 w-3.5 text-emerald-400" />
          <span>{activities.length} Places pinned</span>
        </div>
      </div>
      <div className="relative w-full h-[380px] bg-slate-100 dark:bg-slate-900">
        <iframe
          title={`Map of ${destination}`}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          src={mapEmbedUrl}
          className="w-full h-full grayscale-[20%] contrast-[105%]"
        />
      </div>
    </Card>
  );
}
