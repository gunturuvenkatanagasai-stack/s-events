export interface NavLinkItem {
  label: string;
  href: string;
  badge?: string;
}

export const navLinks: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Venues", href: "/venues", badge: "3 Branches" },
  { label: "Services", href: "/services" },
  { label: "Catering", href: "/catering" },
  { label: "Decoration", href: "/decoration" },
  { label: "Packages", href: "/packages", badge: "Popular" },
  { label: "Branches", href: "/branches" },
  { label: "Gallery", href: "/gallery" },
  { label: "Planner", href: "/planner", badge: "Smart" },
  { label: "Calculators", href: "/calculators", badge: "15 Tools" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" }
];

export const mobileBottomBarLinks = [
  { label: "Home", href: "/", icon: "Home" },
  { label: "Venues", href: "/venues", icon: "Building2" },
  { label: "Planner", href: "/planner", icon: "CalendarCheck" },
  { label: "Wishlist", href: "/dashboard", icon: "Heart" },
  { label: "Book Now", href: "/book", icon: "Sparkles", primary: true }
];
