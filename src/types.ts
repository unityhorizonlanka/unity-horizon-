export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  location: string;
  activities: string[];
  meals: string;
  accommodation: string;
  inclusiveNotes?: string;
}

export interface TourPackage {
  id: string;
  title: string;
  duration: string;
  daysCount: number;
  price: number;
  pricePeriod?: string;
  image: string;
  shortDescription: string;
  fullDescription: string;
  category: 'trending' | 'signature' | 'adventure' | 'wellness';
  isSignature?: boolean;
  highlights: string[];
  inclusiveBadges: string[];
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
}

export interface CustomTripRequest {
  destinations: string[];
  durationDays: number;
  travelersCount: number;
  accommodationStyle: 'Eco Lodges' | 'Boutique Villas' | 'Luxury Resorts' | 'Mixed Luxury';
  specialRequirements: string[];
  dietaryPreferences?: string;
  accessibilityNeeds?: string;
  approximateBudget?: string;
  contactName?: string;
  contactEmail?: string;
  contactPhone?: string;
}

export interface MapHotspot {
  id: string;
  name: string;
  category: 'safe-zone' | 'inclusive-lodging' | 'heritage-site' | 'nature';
  coords: { x: number; y: number }; // percentage coordinates on Sri Lanka map canvas
  latitude: number;
  longitude: number;
  description: string;
  image: string;
  tags: string[];
  accessibilityScore: 'High' | 'Moderate' | 'Special Assistance Available';
  lgbtqSafe: boolean;
}

export interface BookingRequest {
  packageId?: string;
  packageName?: string;
  startDate: string;
  travelers: number;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  specialNotes?: string;
  lgbtqInclusiveCareRequested?: boolean;
  accessibilityAssistanceNeeded?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  timestamp: string;
  options?: string[];
  suggestedAction?: {
    type: 'open_booking' | 'open_custom' | 'open_whatsapp';
    label: string;
    payload?: any;
  };
}

export interface AccommodationOption {
  id: string;
  title: string;
  type: 'Eco Lodges' | 'Boutique Villas' | 'Luxury Resorts';
  tagline: string;
  description: string;
  image: string;
  features: string[];
  location: string;
  sustainabilityRating: string;
  inclusivityRating: string;
}
