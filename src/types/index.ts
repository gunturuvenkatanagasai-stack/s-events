export type ThemeMode = 'dark' | 'gold' | 'light' | 'velvet';
export type Language = 'en' | 'te' | 'hi';

export interface SiteConfig {
  name: string;
  tagline: string;
  subtagline: string;
  founder: {
    name: string;
    role: string;
    bio: string;
    quote: string;
    image: string;
  };
  contact: {
    phone: string;
    whatsapp: string;
    email: string;
    instagram: string;
    workingHours: string;
  };
  stats: Array<{
    value: string;
    numeric: number;
    suffix: string;
    label: string;
    subtext: string;
  }>;
}

export interface Branch {
  id: string;
  name: string;
  city: string;
  state: string;
  locationName: string;
  addressPlaceholder: string;
  fullAddress: string;
  phone: string;
  whatsapp: string;
  email: string;
  manager: string;
  managerPhone: string;
  googleMapEmbedUrl: string;
  googleMapDirectUrl: string;
  image: string;
  rating: number;
  reviewsCount: number;
  capacity: string;
  parkingCapacity: string;
  nearbyHotels: string[];
  amenities: string[];
}

export interface Venue {
  id: string;
  name: string;
  branchId: string;
  branchName: string;
  category: 'Royal Palace' | 'Grand Ballroom' | 'Open Lawn' | 'Boutique Hall' | 'Resort';
  capacity: {
    min: number;
    max: number;
    dining: number;
  };
  pricing: {
    startingPrice: number;
    currency: string;
    unit: string;
  };
  type: 'Indoor' | 'Outdoor' | 'Both';
  description: string;
  heroImage: string;
  images: string[];
  nightImages: string[];
  amenities: string[];
  specifications: {
    hallAreaSqFt: number;
    stageDimensions: string;
    bridalRoomsCount: number;
    guestRoomsCount: number;
    parkingCarsCount: number;
    generatorBackupKVA: number;
    acType: string;
  };
  featured: boolean;
  tour360Available: boolean;
}

export interface EventService {
  id: string;
  title: string;
  slug: string;
  category: 'Wedding' | 'Social' | 'Corporate' | 'Special';
  shortDesc: string;
  description: string;
  iconName: string;
  heroImage: string;
  galleryImages: string[];
  keyFeatures: string[];
  startingPrice: number;
}

export interface PackageItem {
  id: string;
  name: string;
  tagline: string;
  badge?: string;
  startingPrice: number;
  pricePerGuest?: number;
  featured: boolean;
  color: string;
  inclusions: {
    venue: string;
    catering: string;
    decoration: string;
    photography: string;
    entertainment: string;
    accommodation: string;
    guestCapacity: string;
    additionalFeatures: string[];
  };
}

export interface CateringCategory {
  id: string;
  name: string;
  type: 'Veg' | 'Non-Veg' | 'Both' | 'Beverages' | 'Live Counter';
  pricePerPlateRange: string;
  items: Array<{
    id: string;
    name: string;
    category: string;
    isVeg: boolean;
    popular: boolean;
    description?: string;
    isCustom?: boolean;
  }>;
}

export interface DecorationTheme {
  id: string;
  name: string;
  style: 'Royal' | 'Floral' | 'Temple' | 'Gold Crystal' | 'Traditional' | 'Modern Vintage';
  description: string;
  heroImage: string;
  colors: string[];
  startingPrice: number;
  includes: string[];
  tags: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  eventType: string;
  location: string;
  year?: string;
  theme?: string;
  description: string;
  image: string;
  branch: string;
  likes: number;
  aspectRatio?: 'square' | 'tall' | 'wide';
  isClientPhoto?: boolean;
  alt: string;
}

export interface VideoItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  thumbnail: string;
  videoUrl: string;
  description: string;
  location?: string;
  isClientVideo?: boolean;
}

export interface Testimonial {
  id: string;
  clientName: string;
  eventType: string;
  eventDate: string;
  branch: string;
  rating: number;
  reviewText: string;
  image: string;
  verified: boolean;
}

export interface FAQItem {
  id: string;
  category: 'General' | 'Booking & Payments' | 'Venues & Facilities' | 'Catering & Menu' | 'Decor & Styling';
  question: string;
  answer: string;
  keywords: string[];
}

export interface PlannerTask {
  id: string;
  stage: '12 Months' | '10 Months' | '6 Months' | '3 Months' | '1 Month' | '1 Week' | 'Event Day';
  task: string;
  category: string;
  completed: boolean;
  note?: string;
}

export interface GuestEntry {
  id: string;
  name: string;
  phone: string;
  category: 'Family' | 'VIP' | 'Friends' | 'Colleagues';
  rsvpStatus: 'Attending' | 'Not Attending' | 'Pending';
  plusOne: number;
  dietaryPref: 'Veg' | 'Non-Veg' | 'Jain';
}

export interface BookingFormData {
  eventType: string;
  branchId: string;
  venueId: string;
  eventDate: string;
  guestCount: number;
  estimatedBudget: number;
  customerName: string;
  phone: string;
  whatsapp: string;
  email: string;
  specialRequests?: string;
  selectedServices: string[];
}
