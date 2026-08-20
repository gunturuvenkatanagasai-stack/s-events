import { VideoItem } from '../types';

export const VIDEO_CATEGORIES = [
  "ALL",
  "Wedding Highlights",
  "Bride Entry",
  "Reception",
  "Birthday",
  "Decoration",
  "Catering",
  "DJ Night",
  "Drone",
  "Corporate"
] as const;

export const videosData: VideoItem[] = [
  {
    id: "v1",
    title: "S EVENTS Royal Telugu Wedding Highlights — Gachibowli Flagship",
    category: "Wedding Highlights",
    duration: "03:45",
    thumbnail: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop",
    videoUrl: "https://www.youtube.com/embed/5qap5aO4i9A",
    description: "Cinematic 4K wedding film showcasing a grand 1,500 guest wedding at Gachibowli Palace under Arjun Palaparthi's direction.",
    location: "Gachibowli, Hyderabad",
    isClientVideo: true
  },
  {
    id: "v2",
    title: "4K Aerial Drone Walkthrough — Marathahalli Imperial Convention",
    category: "Drone",
    duration: "02:15",
    thumbnail: "https://images.unsplash.com/photo-1545232979-fbf5963d13a2?q=80&w=1200&auto=format&fit=crop",
    videoUrl: "https://www.youtube.com/embed/5qap5aO4i9A",
    description: "Aerial views of the pillarless ballroom, open terrace deck, and valet parking layout.",
    location: "Marathahalli, Bengaluru",
    isClientVideo: true
  },
  {
    id: "v3",
    title: "Royal Bride Entry with Fog & Cold Pyro Fireworks",
    category: "Bride Entry",
    duration: "01:30",
    thumbnail: "https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=1200&auto=format&fit=crop",
    videoUrl: "https://www.youtube.com/embed/5qap5aO4i9A",
    description: "Magical bride entrance under floral canopy accompanied by cold pyrotechnics and soft violin soundtrack.",
    location: "Chilakaluripet, AP",
    isClientVideo: true
  },
  {
    id: "v4",
    title: "High Energy Sangeet Night & Concert Stage Lighting",
    category: "DJ Night",
    duration: "04:10",
    thumbnail: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200&auto=format&fit=crop",
    videoUrl: "https://www.youtube.com/embed/5qap5aO4i9A",
    description: "Live concert truss lighting, LED dance floor, and Punjabi dhol performances.",
    location: "Gachibowli, Hyderabad",
    isClientVideo: true
  },
  {
    id: "v5",
    title: "Hyderabadi Dum Biryani & Live Counter Catering Showcase",
    category: "Catering",
    duration: "02:40",
    thumbnail: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=1200&auto=format&fit=crop",
    videoUrl: "https://www.youtube.com/embed/5qap5aO4i9A",
    description: "Behind the scenes of Master Chef Ramesh Reddy's team preparing mutton dum biryani and live hot sweet counters.",
    location: "Hyderabad & Bengaluru",
    isClientVideo: true
  },
  {
    id: "v6",
    title: "Grand Nizam Reception Stage Lighting & Fireworks Gala",
    category: "Reception",
    duration: "03:10",
    thumbnail: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1200&auto=format&fit=crop",
    videoUrl: "https://www.youtube.com/embed/5qap5aO4i9A",
    description: "Opulent evening reception walkthrough featuring crystal chandeliers and red carpet guest welcome.",
    location: "Gachibowli, Hyderabad",
    isClientVideo: false
  }
];
