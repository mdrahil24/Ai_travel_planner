"use client";

import { useState } from "react";
import { Cloud, Sun, CloudRain, CloudSnow, Thermometer, Droplets } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface WeatherDay {
  day: string;
  tempHigh: number;
  tempLow: number;
  condition: "sunny" | "cloudy" | "rainy" | "snowy";
  humidity: number;
  wind: number;
}

interface WeatherWidgetProps {
  destination: string;
}

export function WeatherWidget({ destination }: WeatherWidgetProps) {
  const [unit, setUnit] = useState<"C" | "F">("C");

  // Mock forecast data (replace with real API in production)
  const forecast: WeatherDay[] = [
    { day: "Mon", tempHigh: 28, tempLow: 19, condition: "sunny", humidity: 45, wind: 12 },
    { day: "Tue", tempHigh: 26, tempLow: 18, condition: "cloudy", humidity: 55, wind: 15 },
    { day: "Wed", tempHigh: 24, tempLow: 17, condition: "rainy", humidity: 75, wind: 20 },
    { day: "Thu", tempHigh: 27, tempLow: 19, condition: "sunny", humidity: 40, wind: 10 },
    { day: "Fri", tempHigh: 29, tempLow: 20, condition: "sunny", humidity: 38, wind: 8 },
  ];

  const toF = (c: number) => Math.round((c * 9) / 5 + 32);
  const displayTemp = (c: number) => (unit === "C" ? c : toF(c));

  const weatherIcons: Record<string, React.ReactNode> = {
    sunny: <Sun className="h-6 w-6 text-amber-500" />,
    cloudy: <Cloud className="h-6 w-6 text-gray-400" />,
    rainy: <CloudRain className="h-6 w-6 text-blue-400" />,
    snowy: <CloudSnow className="h-6 w-6 text-blue-200" />,
  };

  return (
    <Card className="border-gray-200/70 dark:border-gray-800">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Thermometer className="h-5 w-5 text-red-500" />
            Weather in {destination}
          </CardTitle>
          <div className="flex bg-gray-100 dark:bg-gray-800 rounded-lg p-0.5">
            <button
              onClick={() => setUnit("C")}
              className={`px-2.5 py-1 text-xs font-bold rounded-md transition-all ${unit === "C" ? "bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white" : "text-gray-500"}`}
            >
              °C
            </button>
            <button
              onClick={() => setUnit("F")}
              className={`px-2.5 py-1 text-xs font-bold rounded-md transition-all ${unit === "F" ? "bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white" : "text-gray-500"}`}
            >
              °F
            </button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-5 gap-2">
          {forecast.map((day) => (
            <div
              key={day.day}
              className="flex flex-col items-center gap-1.5 p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
            >
              <span className="text-xs font-bold text-gray-500">{day.day}</span>
              {weatherIcons[day.condition]}
              <span className="text-sm font-extrabold text-gray-900 dark:text-white">
                {displayTemp(day.tempHigh)}°
              </span>
              <span className="text-[10px] text-gray-400">{displayTemp(day.tempLow)}°</span>
              <div className="flex items-center gap-0.5 text-[10px] text-blue-400">
                <Droplets className="h-3 w-3" />
                {day.humidity}%
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
