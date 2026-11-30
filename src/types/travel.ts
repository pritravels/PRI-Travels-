export type CurrencyCode = 'USD' | 'LKR' | 'EUR';

export type TourCategory = 'All Expeditions' | 'Heritage & Culture' | 'Wildlife Safari' | 'Scenic Highlands';

export interface ItineraryDay {
  day: number;
  title: string;
  location: string;
  description: string;
  stay: string;
  highlights: string[];
}

export interface TourPackage {
  id: string;
  title: string;
  badge: string;
  badgeVariant: 'secondary' | 'tertiary' | 'primary-dark' | 'neutral';
  durationLabel: string;
  days: number;
  nights: number;
  rating: number;
  reviewsCount: number;
  routeSummary: string;
  categories: TourCategory[];
  regions: string[];
  experiences: string[];
  highlights: string[];
  priceUsd: number;
  imageUrl: string;
  imageAlt: string;
  overview: string;
  inclusions: string[];
  itinerary: ItineraryDay[];
}

export interface Destination {
  id: string;
  name: string;
  kicker: string;
  metaNote?: string;
  regionKey: string;
  summary: string;
  fullDescription: string;
  bestSeason: string;
  elevationOrCoast: string;
  featured: boolean;
  imageUrl: string;
  imageAlt: string;
  signatureExperiences: string[];
  recommendedStay: string;
  relatedTourIds: string[];
}

export interface ExperienceItem {
  id: string;
  icon: string;
  iconBgClass: string;
  title: string;
  description: string;
  locations: string;
  duration: string;
  bestTime: string;
  category: TourCategory;
  fullDetails: string;
}

export interface TravelGuideArticle {
  id: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  imageAlt: string;
  author: string;
  authorRole: string;
  sections: {
    heading: string;
    body: string;
  }[];
  proTip: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  origin: string;
  tripName: string;
  avatarUrl?: string;
  initials?: string;
  initialsTone?: 'secondary' | 'tertiary';
}

export interface SearchFilters {
  region: string;
  when: string;
  guests: string;
  experience: string;
}

export interface CustomTripDraft {
  days: number;
  rhythms: string[];
  region?: string;
  when?: string;
  guests?: string;
  experience?: string;
  tourId?: string;
  tourTitle?: string;
}

export interface SubmittedInquiry {
  id: string;
  createdAt: string;
  fullName: string;
  email: string;
  whatsapp: string;
  travelDates: string;
  guests: string;
  days: number;
  rhythms: string[];
  tourTitle?: string;
  notes: string;
  estimatedTotalUsd: number;
}
