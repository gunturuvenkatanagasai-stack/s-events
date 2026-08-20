import { PackageItem } from '../types';

export const packagesData: PackageItem[] = [
  {
    id: "silver-package",
    name: "Silver Elegant Celebration",
    tagline: "Ideal for intimate family gatherings, engagements & small celebrations",
    badge: "Popular Choice",
    startingPrice: 350000,
    pricePerGuest: 750,
    featured: false,
    color: "from-slate-700 to-slate-900",
    inclusions: {
      venue: "Standard AC Banquet Hall Access (6 Hours)",
      catering: "Deluxe Veg Menu (15 Varieties + Welcome Drink + Ice Cream)",
      decoration: "Fresh Flower Stage Backdrop (20ft) + Entrance Arch + Entrance Welcome Board",
      photography: "1 Candid Photographer + 1 Traditional Videographer",
      entertainment: "Standard Ambient Sound System with Wireless Mics",
      accommodation: "1 Bridal VIP Suite Room",
      guestCapacity: "Up to 300 Guests Included",
      additionalFeatures: [
        "Dedicated Floor Supervisor",
        "Complimentary Welcome Drink Bar",
        "Standard Lighting & Generator Backup",
        "Basic Clean-up & Waste Disposal"
      ]
    }
  },
  {
    id: "gold-package",
    name: "Gold Grand Extravaganza",
    tagline: "Our most sought-after wedding & reception tier for unforgettable occasions",
    badge: "Most Popular",
    startingPrice: 650000,
    pricePerGuest: 1100,
    featured: true,
    color: "from-gold-600 via-gold-500 to-amber-700",
    inclusions: {
      venue: "Grand Ballroom or Open Lawn Access (Full Day 12 Hours)",
      catering: "Royal Veg & Non-Veg Menu (24 Varieties + Live Counters + Mocktail Bar)",
      decoration: "3D Floral Mandap + 30ft Stage + Pathway Floral Pillows + LED Screen",
      photography: "Cinematic Team (2 Photographers, 2 Videographers, Drone Coverage)",
      entertainment: "Live DJ Setup with Smoke Machine & Laser Lights",
      accommodation: "2 Bridal VIP Suites + 4 Guest Executive Rooms",
      guestCapacity: "Up to 600 Guests Included",
      additionalFeatures: [
        "Dedicated Personal Event Manager",
        "Custom Bride & Groom Fog Entry",
        "Valet Parking Attendants",
        "Complimentary Digital Invitation QR Code",
        "Return Gift Bag Packing Service"
      ]
    }
  },
  {
    id: "diamond-royal-package",
    name: "Diamond Royal Palace Package",
    tagline: "Opulent royal setup designed for flagship weddings & high-profile galas",
    badge: "Royal Luxury",
    startingPrice: 1200000,
    pricePerGuest: 1600,
    featured: true,
    color: "from-amber-400 via-gold-500 to-yellow-600",
    inclusions: {
      venue: "Entire Palace Resort / Grand Convention Centre Exclusive Access",
      catering: "Master Chef Gourmet Banquet (35+ Dishes + 4 Live Stalls + Exotic Dessert Counter)",
      decoration: "Luxury Crystal Chandeliers, Custom Flower Canopy, Royal Chariot & Mandap",
      photography: "4K Cinematic Film Crew, Pre-Wedding Shoot, Cinematic Reels & Leather Album",
      entertainment: "Concert Truss Lighting, LED Dance Floor, Punjabi Dhol & Live Symphony Band",
      accommodation: "4 Luxury Bridal Suites + 12 Executive Rooms",
      guestCapacity: "Up to 1,200 Guests Included",
      additionalFeatures: [
        "Full Event Coordination Team (6 Coordinators)",
        "Cold Pyro Fireworks Display on Entry & Varmala",
        "Royal Carriage / Vintage Car Bride & Groom Entry",
        "VIP Security Bouncers Detail",
        "Interactive Guest RSVP Digital Management Portal"
      ]
    }
  },
  {
    id: "platinum-imperial-package",
    name: "Platinum Imperial Bespoke",
    tagline: "Tailor-made luxury without limits for destination weddings & mega celebrations",
    badge: "Bespoke",
    startingPrice: 2500000,
    pricePerGuest: 2500,
    featured: false,
    color: "from-yellow-500 to-amber-800",
    inclusions: {
      venue: "Full Multi-Day Resort Booking across Hyderabad / Bengaluru / AP",
      catering: "Custom 7-Course International & Regional Gourmet Feast",
      decoration: "Full Destination Style Thematic Decor (Custom Built Structures & Water Features)",
      photography: "Celebrity Wedding Cinema Crew + Same Day Edit Teaser Video",
      entertainment: "Celebrity Emcee, Live Celebrity Musical Performance & DJ Night",
      accommodation: "Complete Resort Room Inventory (30+ Luxury Rooms)",
      guestCapacity: "Up to 2,500 Guests Included",
      additionalFeatures: [
        "Personal Concierge for Guest Transport & Transfers",
        "Full Customized Return Gift Hampers",
        "Customized Print Quotation & Souvenir Album",
        "Unlimited Firework Show & Aerial Drone Light Show Option"
      ]
    }
  }
];
