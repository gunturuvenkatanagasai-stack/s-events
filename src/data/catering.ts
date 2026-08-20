import { CateringCategory } from '../types';

export const cateringCategories: CateringCategory[] = [
  {
    id: "south-indian-delights",
    name: "South Indian Royal Feast",
    type: "Veg",
    pricePerPlateRange: "₹450 – ₹750 per plate (Editable sample price)",
    items: [
      { id: "s1", name: "Hyderabadi Veg Biryani with Mirchi ka Salan", category: "Rice & Biryani", isVeg: true, popular: true, description: "Fragrant basmati rice slow-cooked with aromatic spices" },
      { id: "s2", name: "Traditional Curd Rice with Pomegranate & Mustard Tadka", category: "Rice & Biryani", isVeg: true, popular: true, description: "Cooling fresh curd rice garnished with fruit & tadka" },
      { id: "s3", name: "Paneer Butter Masala", category: "Curries & Gravies", isVeg: true, popular: true },
      { id: "s4", name: "Gutti Vankaya Kura (Stuffed Brinjal Curry)", category: "Curries & Gravies", isVeg: true, popular: true },
      { id: "s5", name: "Majjiga Pulusu (Traditional Butter Milk Stew)", category: "Curries & Gravies", isVeg: true, popular: false },
      { id: "s6", name: "Live Dosa Counter (Podi Dosa, Cheese Dosa, Masala Dosa)", category: "Live Counter", isVeg: true, popular: true },
      { id: "s7", name: "Hot Poori & Potato Masala", category: "Breads", isVeg: true, popular: true },
      { id: "s8", name: "Avakaya Pickle & Homemade Gunpowder with Ghee", category: "Condiments", isVeg: true, popular: true }
    ]
  },
  {
    id: "hyderabadi-royal-non-veg",
    name: "Hyderabadi & Nawabi Non-Veg Feast",
    type: "Non-Veg",
    pricePerPlateRange: "₹650 – ₹1,150 per plate (Editable sample price)",
    items: [
      { id: "nv1", name: "Authentic Hyderabadi Mutton Dum Biryani", category: "Rice & Biryani", isVeg: false, popular: true, description: "Signature slow dum cooked tender goat meat with long-grain basmati rice" },
      { id: "nv2", name: "Chicken Zafrani Dum Biryani", category: "Rice & Biryani", isVeg: false, popular: true },
      { id: "nv3", name: "Chicken 65 Special & Apollo Fish Fry", category: "Starters", isVeg: false, popular: true },
      { id: "nv4", name: "Nawabi Mutton Marag (Soup)", category: "Starters", isVeg: false, popular: true, description: "Rich almond & cashew infused mutton broth" },
      { id: "nv5", name: "Butter Chicken Masala & Butter Naan", category: "Main Course", isVeg: false, popular: true },
      { id: "nv6", name: "Nellore Chepala Pulusu (Tangy Fish Curry)", category: "Main Course", isVeg: false, popular: true },
      { id: "nv7", name: "Live Tandoori Grill (Chicken Tikka, Seekh Kebab)", category: "Live Counter", isVeg: false, popular: true }
    ]
  },
  {
    id: "desserts-sweets",
    name: "Royal Sweets & Dessert Parlour",
    type: "Both",
    pricePerPlateRange: "Included in standard catering packages",
    items: [
      { id: "d1", name: "Double ka Meetha (Hyderabadi Bread Pudding)", category: "Traditional Sweets", isVeg: true, popular: true },
      { id: "d2", name: "Hot Apricot Delight (Khubani ka Meetha) with Malai", category: "Traditional Sweets", isVeg: true, popular: true },
      { id: "d3", name: "Live Hot Jalebi with Rabri Counter", category: "Live Sweets", isVeg: true, popular: true },
      { id: "d4", name: "Gulab Jamun with Vanilla Ice Cream", category: "Traditional Sweets", isVeg: true, popular: true },
      { id: "d5", name: "Live Artisan Ice Cream Roll Counter", category: "Ice Cream", isVeg: true, popular: true },
      { id: "d6", name: "Fresh Seasonal Fruit Carving Display", category: "Fruit Counter", isVeg: true, popular: true }
    ]
  },
  {
    id: "beverages-mocktails",
    name: "Signature Mocktail & Beverage Bar",
    type: "Beverages",
    pricePerPlateRange: "₹80 – ₹180 per guest",
    items: [
      { id: "b1", name: "Blue Lagoon Sparkling Cooler", category: "Mocktails", isVeg: true, popular: true },
      { id: "b2", name: "Fresh Tender Coconut Water Stall", category: "Natural Drinks", isVeg: true, popular: true },
      { id: "b3", name: "Royal Mango Lassi & Badam Milk", category: "Traditional Drinks", isVeg: true, popular: true },
      { id: "b4", name: "Live Filter Coffee & Irani Chai Bar", category: "Hot Beverages", isVeg: true, popular: true }
    ]
  }
];

// Guest food quantity estimator defaults (Configurable sample metrics)
export const foodQuantityEstimates = {
  biryaniRiceKgPer100Guests: 18,
  chickenKgPer100Guests: 22,
  muttonKgPer100Guests: 20,
  curdRiceKgPer100Guests: 12,
  sweetsKgPer100Guests: 15,
  waterBottlesCountPerGuest: 2,
  platesCountFactor: 1.15 // 15% buffer
};
