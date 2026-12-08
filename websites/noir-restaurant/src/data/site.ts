export interface NavItem {
  label: string;
  href: string;
}

export const SITE_CONFIG = {
  name: "NOIR",
  fullTitle: "NOIR — Modern Dining & Culinary Experience",
  tagline: "A Different Taste of Luxury.",
  category: "Modern European Fine Dining",
  description:
    "An intimate sanctuary of contemporary European gastronomy where architectural restraint, rare provenance, and fire converge.",
  demoNotice:
    "Portfolio Showcase — All addresses, phone numbers, and reservation interactions are fictional demo content.",
  contact: {
    addressLine1: "24 Rue de l'Étoile, Mayfair",
    addressLine2: "London W1K 6LP (Demo Showcase Address)",
    phone: "+44 (0) 20 7946 0192 (Demo)",
    email: "concierge@noir-dining.example",
    privateEventsEmail: "salon@noir-dining.example",
    coordinates: "51.5117° N, 0.1489° W",
  },
  hours: [
    { days: "Tuesday — Thursday", time: "18:00 — 23:00" },
    { days: "Friday — Saturday", time: "17:30 — 00:00" },
    { days: "Sunday", time: "17:30 — 22:00" },
    { days: "Monday", time: "Closed for Culinary R&D" },
  ],
  socials: [
    { label: "Instagram", href: "https://instagram.com", handle: "@noir.dining" },
    { label: "Journal", href: "/our-story", handle: "Editorial Notes" },
    { label: "Private Salon", href: "/contact", handle: "Inquire" },
  ],
} as const;

export const NAV_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Our Story", href: "/our-story" },
  { label: "Menu", href: "/menu" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];
