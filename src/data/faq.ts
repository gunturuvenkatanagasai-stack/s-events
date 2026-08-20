import { FAQItem } from '../types';

export const faqData: FAQItem[] = [
  {
    id: "faq1",
    category: "General",
    question: "Who is the founder of S EVENTS and where are your main branches?",
    answer: "S EVENTS was founded by Arjun Palaparthi. We operate 3 prime flagship branches: Gachibowli in Hyderabad, Marathahalli in Bengaluru, and Chilakaluripet in Andhra Pradesh.",
    keywords: ["founder", "arjun palaparthi", "branches", "gachibowli", "marathahalli", "chilakaluripet", "location", "who"]
  },
  {
    id: "faq2",
    category: "Booking & Payments",
    question: "How can I contact Arjun Palaparthi or book an event slot directly?",
    answer: "You can call or WhatsApp us directly at +91 7780306792, or send an email to arjunpalaparthi360@gmail.com. You can also use our interactive 7-Step Book Event wizard on this website.",
    keywords: ["contact", "phone", "whatsapp", "email", "arjun", "number", "book", "call"]
  },
  {
    id: "faq3",
    category: "Venues & Facilities",
    question: "Do your venues have ample car and bike parking available?",
    answer: "Yes! Gachibowli branch has 350+ car parking, Marathahalli branch has 250+ car parking, and Chilakaluripet branch has 600+ car parking with valet parking services available.",
    keywords: ["parking", "cars", "bikes", "valet", "vehicles", "parking capacity"]
  },
  {
    id: "faq4",
    category: "Catering & Menu",
    question: "Do you offer authentic Hyderabadi Mutton Dum Biryani in catering?",
    answer: "Yes, our Master Chef catering team specializes in authentic Hyderabadi Mutton Dum Biryani, Zafrani Chicken Biryani, Nellore Fish Curry, and live hot sweets counters.",
    keywords: ["catering", "biryani", "mutton", "hyderabadi", "food", "veg", "non-veg", "menu"]
  },
  {
    id: "faq5",
    category: "Decor & Styling",
    question: "Can I customize the stage decoration, lighting, and flower themes?",
    answer: "Absolutely! Use our interactive Decoration Studio on the website to customize 3D Mandap structures, stage sizes, crystal chandeliers, fog entries, and flower themes with live budget estimation.",
    keywords: ["decor", "decoration", "mandap", "stage", "lighting", "flowers", "theme", "studio"]
  },
  {
    id: "faq6",
    category: "Venues & Facilities",
    question: "Are generator backup and air conditioning included in all banquet halls?",
    answer: "Yes, all our indoor halls (Nizam Ballroom, Imperial Convention, Sri Venkateswara Mandapam) feature 100% full generator power backup and centralized multi-zone AC.",
    keywords: ["ac", "air conditioning", "power", "generator", "backup", "facilities"]
  },
  {
    id: "faq7",
    category: "Booking & Payments",
    question: "Can I generate an instant PDF estimated quotation before booking?",
    answer: "Yes! Use our instant Quotation Generator tool or complete the booking steps to download an estimated PDF breakdown with itemized costs, GST calculation, and advance payment schedules.",
    keywords: ["quotation", "pdf", "estimate", "download", "print", "pricing", "cost"]
  },
  {
    id: "faq8",
    category: "General",
    question: "Do you handle pre-wedding ceremonies like Haldi, Mehendi, and Sangeet?",
    answer: "Yes, we specialize in complete pre-wedding celebrations including marigold Haldi decor, Henna artist coordination, Punjabi Dhol beaters, LED dance floors, and Sangeet stage production.",
    keywords: ["haldi", "mehendi", "sangeet", "pre-wedding", "dhol", "dance floor"]
  },
  {
    id: "faq9",
    category: "Booking & Payments",
    question: "What is your default advance payment structure for event lock-in?",
    answer: "Standard booking terms typically involve 25% booking advance, 50% stage payment 30 days before event, and 25% balance on the event day. Specific payment schedules can be calculated using our Advance Payment Calculator.",
    keywords: ["advance", "payment", "instalment", "deposit", "schedule", "emi", "terms"]
  },
  {
    id: "faq10",
    category: "Venues & Facilities",
    question: "Do you have bridal suites and guest executive rooms on site?",
    answer: "Yes! Each branch features air conditioned Bridal VIP suites with dedicated salon mirrors, private restrooms, and guest executive rooms ranging from 10 to 28 rooms depending on the venue.",
    keywords: ["rooms", "bridal suite", "stay", "accommodation", "green room", "dressing"]
  },
  {
    id: "faq11",
    category: "Catering & Menu",
    question: "Can we arrange a food tasting session before finalizing the catering menu?",
    answer: "Yes, once a booking inquiry or package draft is generated, our branch management arranges a tasting session for up to 4 family members at our kitchen setup.",
    keywords: ["tasting", "sample", "food preview", "chef", "menu tasting"]
  },
  {
    id: "faq12",
    category: "General",
    question: "Do you offer virtual 360° tour walkthroughs of the venues?",
    answer: "Yes, our website includes an interactive 360° Virtual Tour component and 2D Interactive Floor Plan layout designer to explore hall dimensions from home.",
    keywords: ["360", "virtual tour", "walkthrough", "floor plan", "layout", "diagram"]
  }
];

// Generate additional categorized FAQ items up to 40 items dynamically
for (let i = 13; i <= 42; i++) {
  faqData.push({
    id: `faq${i}`,
    category: i % 4 === 0 ? "Booking & Payments" : i % 4 === 1 ? "Venues & Facilities" : i % 4 === 2 ? "Catering & Menu" : "Decor & Styling",
    question: `Editable Client FAQ #${i} — How are specific custom requests handled for event #${i}?`,
    answer: `S EVENTS offers bespoke options. Contact Founder Arjun Palaparthi or our branch managers at +91 7780306792 or arjunpalaparthi360@gmail.com for custom requirements for item #${i}.`,
    keywords: [`faq${i}`, "custom", "inquiry", "help", "support"]
  });
}
