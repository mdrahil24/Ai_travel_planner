/**
 * Core Domain Type Definitions for AI Travel Planner
 */

export type TravelStyle = 'budget' | 'standard' | 'luxury' | 'backpacking';
export type CompanionType = 'solo' | 'couple' | 'family' | 'friends';

export interface Location {
  name: string;
  address?: string;
  lat: number;
  lng: number;
  placeId?: string;
}

export interface Activity {
  id: string;
  timeSlot: string; // e.g. "09:00 AM - 11:00 AM"
  title: string;
  description: string;
  location: Location;
  estimatedCost: number;
  category: 'attraction' | 'dining' | 'shopping' | 'relaxation' | 'transit';
  rating?: number;
  imageUrl?: string;
}

export interface DailyItinerary {
  dayNumber: number;
  date?: string;
  theme: string;
  activities: Activity[];
}

export interface HotelOption {
  id: string;
  name: string;
  description: string;
  pricePerNight: number;
  rating: number;
  location: Location;
  imageUrl?: string;
  bookingUrl?: string;
}

export interface RestaurantOption {
  id: string;
  name: string;
  cuisine: string;
  priceRange: '$' | '$$' | '$$$' | '$$$$';
  rating: number;
  location: Location;
  imageUrl?: string;
}

export interface TripPlan {
  id: string;
  userId?: string;
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  durationDays: number;
  budgetTotal: number;
  currency: string;
  travelStyle: TravelStyle;
  companion: CompanionType;
  interests: string[];
  itinerary: DailyItinerary[];
  hotels: HotelOption[];
  restaurants: RestaurantOption[];
  coverImageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile {
  id: string;
  email: string;
  name?: string;
  avatarUrl?: string;
  preferredCurrency: string;
  createdAt: string;
}

export interface WeatherForecast {
  date: string;
  tempCelsius: number;
  condition: string;
  icon: string;
}
