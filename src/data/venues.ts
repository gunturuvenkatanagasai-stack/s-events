import { Venue } from '../types';

export const venuesData: Venue[] = [
  {
    id: "royal-gachibowli-ballroom",
    name: "The Royal Nizam Ballroom",
    branchId: "hyderabad-gachibowli",
    branchName: "Gachibowli, Hyderabad",
    category: "Royal Palace",
    capacity: {
      min: 400,
      max: 1800,
      dining: 600
    },
    pricing: {
      startingPrice: 250000,
      currency: "₹",
      unit: "per event (Update with actual client rental quote)"
    },
    type: "Indoor",
    description: "An awe-inspiring pillarless royal ballroom featuring crystal chandeliers, Italian marble flooring, high ceilings, and state-of-the-art acoustic sound proofing.",
    heroImage: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1200&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200&auto=format&fit=crop"
    ],
    nightImages: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop"
    ],
    amenities: [
      "Centralized Multi-Zone Air Conditioning",
      "Pillarless 18ft Ceiling",
      "Bridal Suite with Private Washroom & Lounge",
      "Integrated 4K LED Backdrop Wall",
      "100% Power Generator Backup",
      "Valet Parking for 350+ Vehicles"
    ],
    specifications: {
      hallAreaSqFt: 18500,
      stageDimensions: "45ft x 25ft Elevation Stage",
      bridalRoomsCount: 4,
      guestRoomsCount: 16,
      parkingCarsCount: 350,
      generatorBackupKVA: 500,
      acType: "Daikin VRV Chiller System"
    },
    featured: true,
    tour360Available: true
  },
  {
    id: "emerald-gachibowli-lawn",
    name: "Emerald Royal Gardens & Poolside Lawn",
    branchId: "hyderabad-gachibowli",
    branchName: "Gachibowli, Hyderabad",
    category: "Open Lawn",
    capacity: {
      min: 500,
      max: 2500,
      dining: 800
    },
    pricing: {
      startingPrice: 300000,
      currency: "₹",
      unit: "per event (Update with client rate)"
    },
    type: "Outdoor",
    description: "Sprawling lush green botanical lawns complete with fairy-light canopy trees, poolside mandap platform, and dramatic starry sky ambiance.",
    heroImage: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1200&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=1200&auto=format&fit=crop"
    ],
    nightImages: [
      "https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1200&auto=format&fit=crop"
    ],
    amenities: [
      "Illuminated Poolside Pavilion",
      "Custom Flower Canopy Pathway",
      "Weather-proof Marquee Setup Option",
      "Live Barbecue & Live Counter Station",
      "Dedicated Firework Safe Zone"
    ],
    specifications: {
      hallAreaSqFt: 32000,
      stageDimensions: "50ft x 30ft Open Stage",
      bridalRoomsCount: 2,
      guestRoomsCount: 10,
      parkingCarsCount: 500,
      generatorBackupKVA: 350,
      acType: "Misting Coolers & Outdoor Patio Heaters"
    },
    featured: true,
    tour360Available: true
  },
  {
    id: "marathahalli-imperial-banquet",
    name: "Imperial Crystal Banquet",
    branchId: "bengaluru-marathahalli",
    branchName: "Marathahalli, Bengaluru",
    category: "Grand Ballroom",
    capacity: {
      min: 300,
      max: 1400,
      dining: 450
    },
    pricing: {
      startingPrice: 200000,
      currency: "₹",
      unit: "per event (Update with client rate)"
    },
    type: "Indoor",
    description: "Modern tech-enabled luxury banquet hall situated in Marathahalli with intelligent RGB mood lighting, surround acoustic sound systems, and glass facade entrance.",
    heroImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1200&auto=format&fit=crop"
    ],
    nightImages: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop"
    ],
    amenities: [
      "Programmable Intelligent Mood Lighting",
      "Separate VIP Lounge",
      "Heavy Duty AC System",
      "Dedicated Buffet Hall",
      "Valet Parking"
    ],
    specifications: {
      hallAreaSqFt: 14000,
      stageDimensions: "35ft x 20ft",
      bridalRoomsCount: 3,
      guestRoomsCount: 12,
      parkingCarsCount: 250,
      generatorBackupKVA: 300,
      acType: "Centralized Ducted AC"
    },
    featured: true,
    tour360Available: true
  },
  {
    id: "chilakaluripet-kalyan-mandapam",
    name: "Sri Venkateswara Royal Kalyan Mandapam",
    branchId: "ap-chilakaluripet",
    branchName: "Chilakaluripet, Andhra Pradesh",
    category: "Royal Palace",
    capacity: {
      min: 500,
      max: 3000,
      dining: 1000
    },
    pricing: {
      startingPrice: 180000,
      currency: "₹",
      unit: "per event (Update with client rate)"
    },
    type: "Both",
    description: "Grand traditional Telugu wedding mandapam with massive seating capacity, grand temple architecture entrance, separate multi-batch dining hall, and executive guest suites.",
    heroImage: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop"
    ],
    nightImages: [
      "https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1200&auto=format&fit=crop"
    ],
    amenities: [
      "Grand South Indian Traditional Mandap Foundation",
      "1,000 Seating Dining Hall",
      "25+ Air Conditioned Guest Rooms",
      "Ample Bus & Car Highway Parking",
      "Nadaswaram & Shehnai Stage Setup"
    ],
    specifications: {
      hallAreaSqFt: 28000,
      stageDimensions: "50ft x 30ft Carved Wooden Stage",
      bridalRoomsCount: 6,
      guestRoomsCount: 28,
      parkingCarsCount: 600,
      generatorBackupKVA: 500,
      acType: "Industrial Ducted AC"
    },
    featured: true,
    tour360Available: true
  }
];
