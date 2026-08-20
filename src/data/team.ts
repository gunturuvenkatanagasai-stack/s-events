export interface TeamMember {
  id: string;
  name: string;
  role: string;
  branch: string;
  bio: string;
  image: string;
  contactPlaceholder?: string;
}

export const teamData: TeamMember[] = [
  {
    id: "tm1",
    name: "Arjun Palaparthi",
    role: "Founder & Managing Director",
    branch: "Hyderabad / Bengaluru / AP",
    bio: "Chief Architect of S EVENTS with 5+ years of experience organizing luxury weddings, royal galas, and corporate summits across South India.",
    image: "/images/arjun-palaparthi.jpg",
    contactPlaceholder: "arjunpalaparthi360@gmail.com | +91 7780306792"
  },
  {
    id: "tm2",
    name: "Lakshmi Swaroopa Varma",
    role: "Head of Operations & Logistics",
    branch: "Gachibowli, Hyderabad",
    bio: "Overlooks vendor management, venue safety protocols, guest transit logistics, and live event floor management across Telangana & AP.",
    image: "/images/operations-head.jpg",
    contactPlaceholder: "lakshmi.v@sevents.in | +91 98480 12345"
  },
  {
    id: "tm3",
    name: "Master Chef Ramesh Reddy",
    role: "Executive Master Chef & Culinary Director",
    branch: "Hyderabad & Bengaluru",
    bio: "Specializes in traditional Hyderabadi dum biryani, Andhra Rayalaseema banana leaf feasts, and international live gourmet counters.",
    image: "/images/master-chef.jpg",
    contactPlaceholder: "chef.ramesh@sevents.in | +91 98480 54321"
  },
  {
    id: "tm4",
    name: "Srinivas Rao Konda",
    role: "Lead Scenographer & Floral Designer",
    branch: "Chilakaluripet & AP",
    bio: "Creative force behind 3D mandap structures, floral canopy lightings, red carpet lounges, and traditional South Indian theme stage production.",
    image: "/images/floral-designer.jpg",
    contactPlaceholder: "srinivas.k@sevents.in | +91 98480 67890"
  }
];

export interface AwardItem {
  id: string;
  title: string;
  year: string;
  organization: string;
  description: string;
}

export const awardsData: AwardItem[] = [
  {
    id: "a1",
    title: "Best Luxury Event Management Company",
    year: "2025 — Update with Client Award Year",
    organization: "South India Event Excellence Awards",
    description: "Awarded for outstanding venue management, floral scenography, and guest satisfaction ratings."
  },
  {
    id: "a2",
    title: "Top Wedding & Venue Destination Platform",
    year: "2024 — Update with Client Award Year",
    organization: "Telangana & AP Hospitality Forum",
    description: "Recognized for seamless multi-branch operations in Hyderabad, Bengaluru, and Chilakaluripet."
  },
  {
    id: "a3",
    title: "Excellence in Gourmet Catering & Hygiene",
    year: "2024 — Update with Client Award Year",
    organization: "Culinary Guild of India",
    description: "Awarded for authentic Hyderabadi Dum Biryani culinary standards and live hygiene counters."
  }
];
