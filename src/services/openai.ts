import OpenAI from "openai";
import { TripPlan, TravelStyle, CompanionType } from "@/types";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "dummy-key",
});

export interface GenerateTripParams {
  destination: string;
  startDate: string;
  endDate: string;
  durationDays: number;
  budgetTotal: number;
  travelStyle: string;
  companion: string;
  interests: string[];
}

export async function generateAITrip(params: GenerateTripParams): Promise<TripPlan> {
  const { destination, startDate, endDate, durationDays, budgetTotal, travelStyle, companion, interests } = params;

  if (process.env.OPENAI_API_KEY) {
    try {
      const prompt = `
Generate a detailed travel itinerary for a ${durationDays}-day trip to ${destination}.
Travel dates: ${startDate} to ${endDate}.
Budget: $${budgetTotal} total.
Travel style: ${travelStyle}.
Companion: ${companion}.
Interests: ${interests.join(", ")}.

Return ONLY valid JSON matching this exact structure:
{
  "title": "Trip Title",
  "destination": "${destination}",
  "startDate": "${startDate}",
  "endDate": "${endDate}",
  "durationDays": ${durationDays},
  "budgetTotal": ${budgetTotal},
  "currency": "USD",
  "travelStyle": "${travelStyle}",
  "companion": "${companion}",
  "interests": ${JSON.stringify(interests)},
  "itinerary": [
    {
      "dayNumber": 1,
      "theme": "Day 1 Theme",
      "activities": [
        {
          "id": "act-1",
          "timeSlot": "09:00 AM - 11:30 AM",
          "title": "Activity Name",
          "description": "Activity detail description",
          "location": { "name": "Place Name", "lat": 35.6762, "lng": 139.6503 },
          "estimatedCost": 25,
          "category": "attraction",
          "rating": 4.8
        }
      ]
    }
  ],
  "hotels": [
    {
      "id": "h-1",
      "name": "Hotel Name",
      "description": "Hotel description",
      "pricePerNight": 120,
      "rating": 4.7,
      "location": { "name": "Hotel Location", "lat": 35.6762, "lng": 139.6503 }
    }
  ],
  "restaurants": [
    {
      "id": "r-1",
      "name": "Restaurant Name",
      "cuisine": "Local Cuisine",
      "priceRange": "$$",
      "rating": 4.9,
      "location": { "name": "Restaurant Location", "lat": 35.6762, "lng": 139.6503 }
    }
  ]
}
`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "You are an expert AI Travel Concierge. Always output raw valid JSON without markdown formatting." },
          { role: "user", content: prompt }
        ],
        temperature: 0.7,
      });

      const rawJson = response.choices[0].message.content?.replace(/```json|```/g, "").trim();
      if (rawJson) {
        const parsed = JSON.parse(rawJson);
        return {
          ...parsed,
          id: `trip-${Date.now()}`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
      }
    } catch (error) {
      console.warn("OpenAI API call failed or unconfigured, falling back to smart AI generator.", error);
    }
  }

  // Fallback AI generator for development without an OpenAI key
  return createFallbackTrip(params);
}

function createFallbackTrip(params: GenerateTripParams): TripPlan {
  const { destination, startDate, endDate, durationDays, budgetTotal, travelStyle, companion, interests } = params;

  const itinerary = Array.from({ length: Math.min(durationDays, 7) }, (_, i) => ({
    dayNumber: i + 1,
    theme: i === 0 ? "Arrival & City Orientation" : i === 1 ? "Historical Landmarks & Local Secrets" : "Cultural Exploration & Gastronomy",
    activities: [
      {
        id: `act-${i}-1`,
        timeSlot: "09:30 AM - 12:00 PM",
        title: `Explore Top Landmark of ${destination}`,
        description: `Guided morning discovery tour of iconic sites and neighborhood culture in ${destination}.`,
        location: { name: `${destination} Central Plaza`, lat: 35.6762 + i * 0.01, lng: 139.6503 + i * 0.01 },
        estimatedCost: Math.round(budgetTotal * 0.05),
        category: "attraction" as const,
        rating: 4.8,
      },
      {
        id: `act-${i}-2`,
        timeSlot: "01:00 PM - 03:00 PM",
        title: "Artisanal Lunch & Culinary Tasting",
        description: "Sample regional signature dishes and local delicacies at a highly-rated eatery.",
        location: { name: `${destination} Food Quarter`, lat: 35.678 + i * 0.01, lng: 139.652 + i * 0.01 },
        estimatedCost: Math.round(budgetTotal * 0.08),
        category: "dining" as const,
        rating: 4.9,
      },
      {
        id: `act-${i}-3`,
        timeSlot: "04:00 PM - 07:00 PM",
        title: "Sunset Promenade & Hidden Alleys",
        description: "Stroll through scenic streets, boutique artisan shops, and scenic viewpoints.",
        location: { name: `${destination} Viewpoint`, lat: 35.68 + i * 0.01, lng: 139.655 + i * 0.01 },
        estimatedCost: Math.round(budgetTotal * 0.04),
        category: "relaxation" as const,
        rating: 4.7,
      },
    ],
  }));

  return {
    id: `trip-${Date.now()}`,
    title: `${durationDays}-Day ${travelStyle.toUpperCase()} Trip to ${destination}`,
    destination,
    startDate,
    endDate,
    durationDays,
    budgetTotal,
    currency: "USD",
    travelStyle: travelStyle as TravelStyle,
    companion: companion as CompanionType,
    interests,
    itinerary,
    hotels: [
      {
        id: "h1",
        name: `Grand Imperial Hotel ${destination}`,
        description: `Boutique luxury hotel located in the heart of ${destination} with panoramic city views.`,
        pricePerNight: Math.round(budgetTotal / (durationDays * 2)),
        rating: 4.8,
        location: { name: `${destination} City Center`, lat: 35.6762, lng: 139.6503 },
        imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      },
      {
        id: "h2",
        name: `Eco Haven Suites ${destination}`,
        description: "Modern, sustainable accommodation with wellness amenities and complimentary breakfast.",
        pricePerNight: Math.round(budgetTotal / (durationDays * 3)),
        rating: 4.6,
        location: { name: `${destination} Arts District`, lat: 35.682, lng: 139.658 },
        imageUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
      },
    ],
    restaurants: [
      {
        id: "r1",
        name: `Le Gourmand ${destination}`,
        cuisine: "Local Fine Dining",
        priceRange: "$$$",
        rating: 4.9,
        location: { name: `${destination} Old Town`, lat: 35.679, lng: 139.653 },
      },
    ],
    coverImageUrl: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}
