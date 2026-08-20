import { GalleryItem } from '../types';

export const GALLERY_CATEGORIES = [
  "ALL",
  "TELUGU WEDDINGS",
  "WEDDING",
  "RECEPTION",
  "ENGAGEMENT",
  "HALDI",
  "MEHENDI",
  "SANGEET",
  "BIRTHDAY",
  "BABY SHOWER",
  "HOUSE WARMING",
  "ANNIVERSARY",
  "CORPORATE EVENTS",
  "DECORATION",
  "CATERING",
  "BRIDE ENTRY",
  "GROOM ENTRY",
  "STAGE",
  "VENUE",
  "GUESTS",
  "PHOTOGRAPHY",
  "DRONE",
  "NIGHT EVENTS"
] as const;

export const galleryData: GalleryItem[] = [
  // 1. TELUGU WEDDINGS
  {
    id: "g-tw1",
    title: "Jeelakarra Bellam Sacred Ritual Ceremony",
    category: "TELUGU WEDDINGS",
    eventType: "Wedding",
    location: "Chilakaluripet, AP",
    year: "2025",
    theme: "Traditional Temple",
    description: "Authentic Telugu wedding sacred moment where bride and groom place cumin and jaggery paste over each other's heads at auspicious muhurtham.",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop",
    branch: "Chilakaluripet, AP",
    likes: 1240,
    aspectRatio: "tall",
    isClientPhoto: false,
    alt: "Authentic Jeelakarra Bellam ritual in traditional Telugu wedding ceremony at S Events"
  },
  {
    id: "g-tw2",
    title: "Talambralu Sacred Pearl & Turmeric Rice Shower",
    category: "TELUGU WEDDINGS",
    eventType: "Wedding",
    location: "Guntur, AP",
    year: "2025",
    theme: "Royal Gold",
    description: "Joyful traditional Talambralu ritual where bride and groom shower holy turmeric-dyed rice and pearls over each other.",
    image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1200&auto=format&fit=crop",
    branch: "Chilakaluripet, AP",
    likes: 1150,
    aspectRatio: "wide",
    isClientPhoto: false,
    alt: "Talambralu ritual in traditional Telugu wedding ceremony"
  },
  {
    id: "g-tw3",
    title: "Kanyadanam & Mangalya Dharanam Sacred Sutra Ceremony",
    category: "TELUGU WEDDINGS",
    eventType: "Wedding",
    location: "Hyderabad, Telangana",
    year: "2026",
    theme: "Temple Heritage",
    description: "Vedic Kanyadanam ceremony conducted by chief priests with traditional golden Mangalsutra binding.",
    image: "https://images.unsplash.com/photo-1545232979-fbf5963d13a2?q=80&w=1200&auto=format&fit=crop",
    branch: "Gachibowli, Hyderabad",
    likes: 980,
    aspectRatio: "square",
    isClientPhoto: false,
    alt: "Mangalya Dharanam sacred ritual under flower mandapam"
  },
  {
    id: "g-tw4",
    title: "Telugu Bride in Kanchipuram Gold Zari Silk Saree & Temple Jewelry",
    category: "TELUGU WEDDINGS",
    eventType: "Wedding",
    location: "Vijayawada, AP",
    year: "2025",
    theme: "Traditional",
    description: "Classic South Indian bridal portrait featuring pure Kanjivaram silk, waist belt (Vaddanam), and fresh jasmine Veni hairstyle.",
    image: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?q=80&w=1200&auto=format&fit=crop",
    branch: "Chilakaluripet, AP",
    likes: 1420,
    aspectRatio: "tall",
    isClientPhoto: false,
    alt: "Traditional Telugu bride in rich Kanchipuram silk saree"
  },

  // 2. WEDDING
  {
    id: "g-w1",
    title: "Royal Kalyan Mandapam Lotus Floral Canopy",
    category: "WEDDING",
    eventType: "Wedding",
    location: "Gachibowli, Hyderabad",
    year: "2025",
    theme: "Floral Royal",
    description: "Grand carved wooden temple pillars draped in fresh marigold, lotus, and jasmine floral hangings.",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200&auto=format&fit=crop",
    branch: "Gachibowli, Hyderabad",
    likes: 1080,
    aspectRatio: "square",
    isClientPhoto: false,
    alt: "Royal Kalyan Mandapam with lotus flowers and marigolds"
  },
  {
    id: "g-w2",
    title: "Sacred Agni Homam Kunda & Vedic Mantras Ritual",
    category: "WEDDING",
    eventType: "Wedding",
    location: "Bengaluru, Karnataka",
    year: "2026",
    theme: "Traditional",
    description: "Holy fire ceremony with traditional priests chanting Vedic shlokas for bride and groom blessings.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop",
    branch: "Marathahalli, Bengaluru",
    likes: 890,
    aspectRatio: "wide",
    isClientPhoto: false,
    alt: "Sacred fire Agni Kunda in South Indian wedding ceremony"
  },

  // 3. RECEPTION
  {
    id: "g-r1",
    title: "Grand Nizam Crystal Chandelier Reception Stage",
    category: "RECEPTION",
    eventType: "Reception",
    location: "Gachibowli, Hyderabad",
    year: "2026",
    theme: "Gold Crystal",
    description: "Opulent 60-foot reception stage with royal gold arches, hanging crystal chandeliers, and red velvet seating.",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1200&auto=format&fit=crop",
    branch: "Gachibowli, Hyderabad",
    likes: 1310,
    aspectRatio: "wide",
    isClientPhoto: false,
    alt: "Grand reception stage setup with crystal chandeliers and gold accents"
  },
  {
    id: "g-r2",
    title: "Romantic Evening Couple Portrait Lounge",
    category: "RECEPTION",
    eventType: "Reception",
    location: "Bengaluru, Karnataka",
    year: "2025",
    theme: "Modern Vintage",
    description: "Elegantly lit red carpet reception lounge designed for couple portraits and guest family photos.",
    image: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1200&auto=format&fit=crop",
    branch: "Marathahalli, Bengaluru",
    likes: 920,
    aspectRatio: "square",
    isClientPhoto: false,
    alt: "Luxury reception lounge and couple portrait setup"
  },

  // 4. ENGAGEMENT
  {
    id: "g-e1",
    title: "Nischayathartham Traditional Engagement Ceremony",
    category: "ENGAGEMENT",
    eventType: "Engagement",
    location: "Vijayawada, AP",
    year: "2025",
    theme: "Traditional Floral",
    description: "Ring exchange ceremony with family elders, auspicious coconut platters, and custom backdrop.",
    image: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?q=80&w=1200&auto=format&fit=crop",
    branch: "Chilakaluripet, AP",
    likes: 850,
    aspectRatio: "tall",
    isClientPhoto: false,
    alt: "Traditional Nischayathartham engagement stage setup"
  },

  // 5. HALDI
  {
    id: "g-h1",
    title: "Pellikuthuru Haldi Ritual with Brass Urli & Yellow Marigolds",
    category: "HALDI",
    eventType: "Haldi",
    location: "Chilakaluripet, AP",
    year: "2025",
    theme: "Yellow Marigold",
    description: "Bright yellow floral theme with brass water urns, rose petals, and traditional turmeric paste application for bride.",
    image: "https://images.unsplash.com/photo-1609151162377-794faf68b02f?q=80&w=1200&auto=format&fit=crop",
    branch: "Chilakaluripet, AP",
    likes: 1180,
    aspectRatio: "tall",
    isClientPhoto: false,
    alt: "Pellikuthuru Haldi turmeric ritual setup with marigold flowers"
  },

  // 6. MEHENDI
  {
    id: "g-m1",
    title: "Intricate Bridal Mehendi Henna Design & Festive Lounge",
    category: "MEHENDI",
    eventType: "Mehendi",
    location: "Gachibowli, Hyderabad",
    year: "2025",
    theme: "Boho Floral",
    description: "Custom henna artist counter with colourful tassel drapes, low seating bolsters, and live dhol accent music.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1200&auto=format&fit=crop",
    branch: "Gachibowli, Hyderabad",
    likes: 960,
    aspectRatio: "square",
    isClientPhoto: false,
    alt: "Detailed bridal mehendi ceremony henna design"
  },

  // 7. SANGEET
  {
    id: "g-s1",
    title: "High-Energy Sangeet Concert Stage & LED Screen Backdrop",
    category: "SANGEET",
    eventType: "Sangeet",
    location: "Hyderabad, Telangana",
    year: "2026",
    theme: "Modern LED",
    description: "Concert trussing, moving head lights, CO2 blast cannons, and dynamic floor for family dance performances.",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200&auto=format&fit=crop",
    branch: "Gachibowli, Hyderabad",
    likes: 1100,
    aspectRatio: "wide",
    isClientPhoto: false,
    alt: "High energy Sangeet dance stage with LED lighting"
  },

  // 8. BIRTHDAY
  {
    id: "g-b1",
    title: "Luxury 1st Birthday Pastel Balloon Castle Backdrop",
    category: "BIRTHDAY",
    eventType: "Birthday",
    location: "Bengaluru, Karnataka",
    year: "2026",
    theme: "Pastel Fantasy",
    description: "Royal 1st birthday milestone celebration with custom cake table, LED neon sign, and pastel balloon arch.",
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=1200&auto=format&fit=crop",
    branch: "Marathahalli, Bengaluru",
    likes: 870,
    aspectRatio: "square",
    isClientPhoto: false,
    alt: "First birthday celebration stage with pastel balloon decoration"
  },
  {
    id: "g-b2",
    title: "Kids Superhero & Car Theme Birthday Party Setup",
    category: "BIRTHDAY",
    eventType: "Birthday",
    location: "Gachibowli, Hyderabad",
    year: "2025",
    theme: "Kids Fun",
    description: "Vibrant 5th birthday celebration setup with character cutouts, balloon pillars, and interactive game counter.",
    image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=1200&auto=format&fit=crop",
    branch: "Gachibowli, Hyderabad",
    likes: 740,
    aspectRatio: "wide",
    isClientPhoto: false,
    alt: "Kids theme birthday party decoration setup"
  },

  // 9. BABY SHOWER
  {
    id: "g-bs1",
    title: "Traditional Srimantham / Seemantham Baby Shower Mandapam",
    category: "BABY SHOWER",
    eventType: "Baby Shower",
    location: "Guntur, AP",
    year: "2025",
    theme: "Traditional Floral",
    description: "Traditional Telugu Seemantham function with green coconut fronds, fresh jasmine strands, and swing setup.",
    image: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=1200&auto=format&fit=crop",
    branch: "Chilakaluripet, AP",
    likes: 910,
    aspectRatio: "tall",
    isClientPhoto: false,
    alt: "Traditional Seemantham baby shower swing and flower setup"
  },

  // 10. HOUSE WARMING
  {
    id: "g-hw1",
    title: "Gruhapravesam Traditional Door Garland & Rangoli Decoration",
    category: "HOUSE WARMING",
    eventType: "House Warming",
    location: "Hyderabad, Telangana",
    year: "2025",
    theme: "Temple Heritage",
    description: "Auspicious housewarming setup with mango leaf Toran, fresh marigold main entrance arch, and brass lamp lighting.",
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=1200&auto=format&fit=crop",
    branch: "Gachibowli, Hyderabad",
    likes: 790,
    aspectRatio: "square",
    isClientPhoto: false,
    alt: "Traditional Gruhapravesam house warming entrance decoration"
  },

  // 11. ANNIVERSARY
  {
    id: "g-a1",
    title: "Silver Jubilee 25th Wedding Anniversary Candlelight Stage",
    category: "ANNIVERSARY",
    eventType: "Anniversary",
    location: "Bengaluru, Karnataka",
    year: "2025",
    theme: "Gold Crystal",
    description: "Elegant milestone anniversary gala featuring fairy lights canopy, red rose floral walls, and acoustic violins.",
    image: "https://images.unsplash.com/photo-1529636798458-92182e662485?q=80&w=1200&auto=format&fit=crop",
    branch: "Marathahalli, Bengaluru",
    likes: 830,
    aspectRatio: "wide",
    isClientPhoto: false,
    alt: "25th Wedding Anniversary candlelight celebration stage"
  },

  // 12. CORPORATE EVENTS
  {
    id: "g-ce1",
    title: "Executive Leadership Conference & Corporate Gala Dinner",
    category: "CORPORATE EVENTS",
    eventType: "Corporate",
    location: "Gachibowli, Hyderabad",
    year: "2026",
    theme: "Modern Corporate",
    description: "Professional IT summit setup with 4K LED video walls, podium audio, and formal banquet seating.",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop",
    branch: "Gachibowli, Hyderabad",
    likes: 670,
    aspectRatio: "wide",
    isClientPhoto: false,
    alt: "Corporate leadership gala event stage and lighting"
  },

  // 13. DECORATION
  {
    id: "g-d1",
    title: "South Indian Temple Theme Mandapam with Brass Lamps",
    category: "DECORATION",
    eventType: "Decoration",
    location: "Chilakaluripet, AP",
    year: "2025",
    theme: "Temple Heritage",
    description: "Replication of ancient Dravidian temple architecture with Mogra jasmine, lotus buds, and brass Deepam trees.",
    image: "https://images.unsplash.com/photo-1509315703195-529879416a7d?q=80&w=1200&auto=format&fit=crop",
    branch: "Chilakaluripet, AP",
    likes: 1290,
    aspectRatio: "tall",
    isClientPhoto: false,
    alt: "Temple theme wedding mandap decoration with brass lamps"
  },
  {
    id: "g-d2",
    title: "Red & Gold Royal Velvet Canopy Entrance Gate",
    category: "DECORATION",
    eventType: "Decoration",
    location: "Gachibowli, Hyderabad",
    year: "2025",
    theme: "Royal Gold",
    description: "Opulent entrance archway wrapped in plush crimson velvet curtains, gold pillar columns, and crystal warm chandeliers.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop",
    branch: "Gachibowli, Hyderabad",
    likes: 1040,
    aspectRatio: "square",
    isClientPhoto: false,
    alt: "Royal gold and red entrance arch decoration"
  },

  // 14. CATERING
  {
    id: "g-c1",
    title: "Authentic Hyderabadi Mutton Dum Biryani Live Handi Counter",
    category: "CATERING",
    eventType: "Catering",
    location: "Gachibowli, Hyderabad",
    year: "2026",
    theme: "Traditional Gourmet",
    description: "Slow-cooked aromatic Hyderabadi Mutton Dum Biryani served directly from copper handis with Mirchi ka Salan and Raitha.",
    image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=1200&auto=format&fit=crop",
    branch: "Gachibowli, Hyderabad",
    likes: 1520,
    aspectRatio: "tall",
    isClientPhoto: false,
    alt: "Hyderabadi mutton dum biryani live catering handi counter"
  },
  {
    id: "g-c2",
    title: "Traditional Andhra Banana Leaf Vindu Bhojanam Feast",
    category: "CATERING",
    eventType: "Catering",
    location: "Chilakaluripet, AP",
    year: "2025",
    theme: "Authentic Andhra",
    description: "Full 21-item traditional Telugu wedding feast served on fresh banana leaf including Pulihora, Gutti Vankaya, Garelu, and Pootharekulu.",
    image: "https://images.unsplash.com/photo-1617692494396-e64678807e31?q=80&w=1200&auto=format&fit=crop",
    branch: "Chilakaluripet, AP",
    likes: 1380,
    aspectRatio: "square",
    isClientPhoto: false,
    alt: "Traditional South Indian banana leaf wedding feast"
  },
  {
    id: "g-c3",
    title: "Live Hot Jalebi, Gulab Jamun & Ice Cream Dessert Lounge",
    category: "CATERING",
    eventType: "Catering",
    location: "Bengaluru, Karnataka",
    year: "2025",
    theme: "Live Gourmet",
    description: "Fresh live sweet counter with frying Jalebi, hot Rabri, authentic Kakinada Khaja, and gourmet ice cream scoops.",
    image: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?q=80&w=1200&auto=format&fit=crop",
    branch: "Marathahalli, Bengaluru",
    likes: 910,
    aspectRatio: "wide",
    isClientPhoto: false,
    alt: "Live dessert counter with hot jalebi and gulab jamun"
  },

  // 15. BRIDE ENTRY
  {
    id: "g-be1",
    title: "Telugu Bride Royal Entry under Fresh Rose & Jasmine Canopy",
    category: "BRIDE ENTRY",
    eventType: "Bride Entry",
    location: "Gachibowli, Hyderabad",
    year: "2025",
    theme: "Floral Phoolon ki Chaadar",
    description: "Emotional bride procession under Phoolon ki Chaadar carried by maternal uncles with low ground fog and sparklers.",
    image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=1200&auto=format&fit=crop",
    branch: "Gachibowli, Hyderabad",
    likes: 1450,
    aspectRatio: "square",
    isClientPhoto: false,
    alt: "Royal bride entry under fresh rose floral canopy with sparklers"
  },

  // 16. GROOM ENTRY
  {
    id: "g-ge1",
    title: "Groom Royal Baraat Procession with Punjabi Dhol & Cold Fireworks",
    category: "GROOM ENTRY",
    eventType: "Groom Entry",
    location: "Hyderabad, Telangana",
    year: "2026",
    theme: "Royal Procession",
    description: "Groom entrance on decorated vintage carriage accompanied by live dhol drummers and cold pyro fountains.",
    image: "https://images.unsplash.com/photo-1547153760-18fc86324498?q=80&w=1200&auto=format&fit=crop",
    branch: "Gachibowli, Hyderabad",
    likes: 1120,
    aspectRatio: "wide",
    isClientPhoto: false,
    alt: "Groom entry royal baraat procession with live dhol beats"
  },

  // 17. STAGE
  {
    id: "g-st1",
    title: "3D Carved Lotus Mandap Stage with Cascading Floral Ceiling",
    category: "STAGE",
    eventType: "Stage",
    location: "Chilakaluripet, AP",
    year: "2025",
    theme: "Lotus Heritage",
    description: "Custom built 3D fiberglass lotus stage featuring 10,000 fresh marigold garlands and warm ambient spotlighting.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop",
    branch: "Chilakaluripet, AP",
    likes: 990,
    aspectRatio: "tall",
    isClientPhoto: false,
    alt: "3D lotus mandap stage production with floral ceiling"
  },

  // 18. VENUE
  {
    id: "g-v1",
    title: "Pillarless AC Banquet Hall & Illuminated Red Carpet Promenade",
    category: "VENUE",
    eventType: "Venue",
    location: "Bengaluru, Karnataka",
    year: "2026",
    theme: "Luxury Venue",
    description: "1,500 capacity grand pillarless hall with high acoustic ceilings, crystal lighting, and spacious central dining zone.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop",
    branch: "Marathahalli, Bengaluru",
    likes: 880,
    aspectRatio: "wide",
    isClientPhoto: false,
    alt: "Luxury banquet hall interior with red carpet entrance"
  },

  // 19. GUESTS
  {
    id: "g-gu1",
    title: "Joyful Family Guests & Traditional Vindu Meal Celebrations",
    category: "GUESTS",
    eventType: "Guests",
    location: "Chilakaluripet, AP",
    year: "2025",
    theme: "Family Moments",
    description: "Candid emotional moments of family elders and wedding guests enjoying traditional Telugu hospitality.",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop",
    branch: "Chilakaluripet, AP",
    likes: 810,
    aspectRatio: "square",
    isClientPhoto: false,
    alt: "Wedding guests enjoying traditional wedding celebrations"
  },

  // 20. PHOTOGRAPHY
  {
    id: "g-p1",
    title: "Cinematic 4K Couple Wedding Portrait under Mandap Lights",
    category: "PHOTOGRAPHY",
    eventType: "Photography",
    location: "Gachibowli, Hyderabad",
    year: "2026",
    theme: "Cinematic",
    description: "High-definition wedding photography capturing candid bridal smiles and golden jewelry sparkles.",
    image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1200&auto=format&fit=crop",
    branch: "Gachibowli, Hyderabad",
    likes: 1040,
    aspectRatio: "tall",
    isClientPhoto: false,
    alt: "Cinematic 4K wedding couple portrait photo"
  },

  // 21. DRONE
  {
    id: "g-dr1",
    title: "4K Aerial Drone View of Emerald Palace Kalyan Mandapam at Night",
    category: "DRONE",
    eventType: "Drone",
    location: "Gachibowli, Hyderabad",
    year: "2025",
    theme: "Night Lighting",
    description: "Sweeping aerial perspective of the 5-acre open lawn wedding venue illuminated with thousands of fairy lights.",
    image: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1200&auto=format&fit=crop",
    branch: "Gachibowli, Hyderabad",
    likes: 1270,
    aspectRatio: "wide",
    isClientPhoto: false,
    alt: "Aerial drone view of night wedding lawn venue setup"
  },

  // 22. NIGHT EVENTS
  {
    id: "g-ne1",
    title: "Night Lawn Reception with Cold Pyro Sparklers & Illuminated Trees",
    category: "NIGHT EVENTS",
    eventType: "Night Event",
    location: "Gachibowli, Hyderabad",
    year: "2026",
    theme: "Night Gala",
    description: "Enchanting night time open-air reception with warm fairy light tree wraps, cold pyrotechnics, and live orchestra.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop",
    branch: "Gachibowli, Hyderabad",
    likes: 1190,
    aspectRatio: "wide",
    isClientPhoto: false,
    alt: "Night lawn reception celebration with fairy lights and cold pyro"
  },

  // 23. REAL CLIENT EVENTS (S EVENTS — OUR EVENTS)
  {
    id: "g-client-1",
    title: "Arjun Palaparthi — Founder & MD S EVENTS Flagship Overview",
    category: "TELUGU WEDDINGS",
    eventType: "Wedding",
    location: "Gachibowli, Hyderabad",
    year: "2025",
    theme: "Royal Gold",
    description: "Real S EVENTS project management showcase led by Arjun Palaparthi across South India.",
    image: "/images/arjun-palaparthi.jpg",
    branch: "Gachibowli, Hyderabad",
    likes: 1890,
    aspectRatio: "square",
    isClientPhoto: true,
    alt: "Arjun Palaparthi Founder of S Events at real event location"
  },
  {
    id: "g-client-2",
    title: "S EVENTS Gachibowli Royal Wedding Operations Execution",
    category: "STAGE",
    eventType: "Wedding",
    location: "Gachibowli, Hyderabad",
    year: "2025",
    theme: "Temple Heritage",
    description: "Real floor execution overseen by S EVENTS Operations Team at Gachibowli Palace.",
    image: "/images/operations-head.jpg",
    branch: "Gachibowli, Hyderabad",
    likes: 1420,
    aspectRatio: "square",
    isClientPhoto: true,
    alt: "S Events Operations Team executing live event setup"
  },
  {
    id: "g-client-3",
    title: "S EVENTS Live Hyderabadi Dum Biryani Feast Counter",
    category: "CATERING",
    eventType: "Catering",
    location: "Hyderabad & Bengaluru",
    year: "2026",
    theme: "Authentic Andhra",
    description: "Real catering department culinary direction by Master Chef Ramesh Reddy for S EVENTS.",
    image: "/images/master-chef.jpg",
    branch: "Hyderabad & Bengaluru",
    likes: 1650,
    aspectRatio: "square",
    isClientPhoto: true,
    alt: "Master Chef Ramesh Reddy leading live catering at S Events"
  },
  {
    id: "g-client-4",
    title: "S EVENTS Floral Scenography & Mandap Design Execution",
    category: "DECORATION",
    eventType: "Decoration",
    location: "Chilakaluripet, AP",
    year: "2025",
    theme: "Lotus Heritage",
    description: "Real floral canopy & 3D mandap structure created by Srinivas Rao Konda in Chilakaluripet.",
    image: "/images/floral-designer.jpg",
    branch: "Chilakaluripet, AP",
    likes: 1510,
    aspectRatio: "square",
    isClientPhoto: true,
    alt: "Floral design execution by S Events team"
  }
];

export interface BeforeAfterItem {
  id: string;
  title: string;
  location: string;
  description: string;
  beforeImage: string;
  afterImage: string;
}

export const BEFORE_AFTER_DATA: BeforeAfterItem[] = [
  {
    id: "ba1",
    title: "Gachibowli Lawn — Raw Field to Royal Nizam Kalyan Mandapam",
    location: "Gachibowli, Hyderabad",
    description: "Transformation of a 20,000 sq.ft open empty lawn into a 60-foot carved temple mandap with crystal chandelier walkways.",
    beforeImage: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "ba2",
    title: "Chilakaluripet Hall — Plain Concrete to Mogra Jasmine Temple Mandap",
    location: "Chilakaluripet, AP",
    description: "Complete overhaul of a raw convention hall into a South Indian temple stage with 10,000 fresh marigold strands.",
    beforeImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1609151162377-794faf68b02f?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "ba3",
    title: "Marathahalli Ballroom — Empty Space to High-Energy Sangeet Concert",
    location: "Marathahalli, Bengaluru",
    description: "Converting a bare hall into a concert-grade Sangeet venue with truss lighting, CO2 jets, and 3D LED dance floor.",
    beforeImage: "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?q=80&w=1200&auto=format&fit=crop",
    afterImage: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200&auto=format&fit=crop"
  }
];
