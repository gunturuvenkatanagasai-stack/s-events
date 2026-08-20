import { PlannerTask } from '../types';

export const weddingTasksData: PlannerTask[] = [
  // 12 Months
  { id: "wt1", stage: "12 Months", task: "Fix wedding date and auspicious muhurtham with family elders", category: "General", completed: true },
  { id: "wt2", stage: "12 Months", task: "Finalize total estimated guest count and overall budget allocation", category: "Budget", completed: true },
  { id: "wt3", stage: "12 Months", task: "Explore S EVENTS venues in Gachibowli, Marathahalli, or AP", category: "Venue", completed: false },
  
  // 10 Months
  { id: "wt4", stage: "10 Months", task: "Book S EVENTS Palace / Banquet hall & pay booking advance", category: "Venue", completed: false },
  { id: "wt5", stage: "10 Months", task: "Finalize Gold or Diamond Package inclusions with Arjun Palaparthi", category: "Package", completed: false },
  { id: "wt6", stage: "10 Months", task: "Book 4K Cinematic photography & drone team", category: "Photography", completed: false },

  // 6 Months
  { id: "wt7", stage: "6 Months", task: "Select stage decor theme (Royal Gold / Temple Heritage / Floral)", category: "Decor", completed: false },
  { id: "wt8", stage: "6 Months", task: "Schedule catering food tasting session with chef", category: "Catering", completed: false },
  { id: "wt9", stage: "6 Months", task: "Design digital wedding invitations & generate S EVENTS pass QR", category: "Invitations", completed: false },

  // 3 Months
  { id: "wt10", stage: "3 Months", task: "Finalize bride entry option (Cold Pyro / Chariot / Fog)", category: "Entry", completed: false },
  { id: "wt11", stage: "3 Months", task: "Confirm guest accommodation room count & transport vans", category: "Rooms", completed: false },
  { id: "wt12", stage: "3 Months", task: "Order return gifts & customized wedding favors", category: "Gifts", completed: false },

  // 1 Month
  { id: "wt13", stage: "1 Month", task: "Send digital invitations to VIP guests & family members", category: "Invitations", completed: false },
  { id: "wt14", stage: "1 Month", task: "Rehearse sangeet dance performance & DJ playlist", category: "Entertainment", completed: false },
  { id: "wt15", stage: "1 Month", task: "Review 2D Floor Plan layout (Mandap, Stage, Dining)", category: "Layout", completed: false },

  // 1 Week
  { id: "wt16", stage: "1 Week", task: "Confirm final guest count with S EVENTS catering manager", category: "Catering", completed: false },
  { id: "wt17", stage: "1 Week", task: "Pack bridal trunk, jewelry, and green room emergency kit", category: "Personal", completed: false },
  { id: "wt18", stage: "1 Week", task: "Verify generator backup & valet parking setup", category: "Venue", completed: false },

  // Event Day
  { id: "wt19", stage: "Event Day", task: "Check-in to VIP Bridal Suite 3 hours before ceremony", category: "General", completed: false },
  { id: "wt20", stage: "Event Day", task: "Relax and enjoy your Royal S EVENTS celebration!", category: "General", completed: false }
];

export const brideEntryOptions = [
  { id: "be1", name: "Royal Flower Canopy (Phoolon ki Chaadar)", estPrice: 15000, desc: "Fresh rose & orchid floral canopy carried by family members", image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600&auto=format&fit=crop" },
  { id: "be2", name: "Cold Pyro Fireworks & Heavy Fog Machine", estPrice: 25000, desc: "Dramatic cloud fog effect with non-hazardous cold sparks", image: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=600&auto=format&fit=crop" },
  { id: "be3", name: "Royal Illuminated Palki / Chariot Entry", estPrice: 35000, desc: "Gold carved traditional royal carriage procession", image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=600&auto=format&fit=crop" }
];

export const groomEntryOptions = [
  { id: "ge1", name: "Decorated Ghodi (Horse) & Punjabi Dhol", estPrice: 18000, desc: "Traditional baraat procession with live dhol beaters", image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=600&auto=format&fit=crop" },
  { id: "ge2", name: "Vintage Luxury Car Procession", estPrice: 30000, desc: "Classic Rolls-Royce style vintage convertible entrance", image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=600&auto=format&fit=crop" },
  { id: "ge3", name: "Open Jeep Quad LED Entry", estPrice: 22000, desc: "High energy modern jeep entry with sound system & smoke", image: "https://images.unsplash.com/photo-1545232979-fbf5963d13a2?q=80&w=600&auto=format&fit=crop" }
];
