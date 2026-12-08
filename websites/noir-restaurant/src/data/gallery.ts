export type GalleryCategory =
  | "All"
  | "Culinary"
  | "Interior"
  | "Craftsmanship"
  | "Atmosphere";

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  caption: string;
  image: string;
  aspect: "portrait" | "landscape" | "square";
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-hero-room",
    title: "The Main Dining Salon",
    category: "Interior",
    caption: "Candlelit obsidian marble tables set for the evening tasting service.",
    image: "/images/hero-dining.jpg",
    aspect: "landscape",
  },
  {
    id: "gal-risotto",
    title: "Truffle Butter Risotto",
    category: "Culinary",
    caption: "Shaved black Périgord truffle over aged Acquerello carnaroli.",
    image: "/images/dish-risotto.jpg",
    aspect: "portrait",
  },
  {
    id: "gal-chef",
    title: "Executive Chef Alexander Laurent",
    category: "Craftsmanship",
    caption: "Quiet precision at the pass minutes before first seating.",
    image: "/images/chef-laurent.jpg",
    aspect: "portrait",
  },
  {
    id: "gal-wagyu",
    title: "A5 Miyazaki Wagyu",
    category: "Culinary",
    caption: "Binchotan sear finished with smoked bone marrow jus.",
    image: "/images/dish-wagyu.jpg",
    aspect: "portrait",
  },
  {
    id: "gal-experience",
    title: "Evening Architectural Glow",
    category: "Atmosphere",
    caption: "Sculptural brass lighting and velvet banquettes after dusk.",
    image: "/images/experience-interior.jpg",
    aspect: "landscape",
  },
  {
    id: "gal-seabass",
    title: "Wild Atlantic Sea Bass",
    category: "Culinary",
    caption: "Champagne beurre blanc emulsion and saffron fennel.",
    image: "/images/dish-seabass.jpg",
    aspect: "portrait",
  },
  {
    id: "gal-cellar",
    title: "The Obsidian Cellar",
    category: "Interior",
    caption: "Over 420 rare European vintages housed in temperature-controlled dark oak.",
    image: "/images/intro-cellar.jpg",
    aspect: "portrait",
  },
  {
    id: "gal-cocktail",
    title: "Noir Smoked Old Fashioned",
    category: "Atmosphere",
    caption: "Hand-carved crystal ice infused with charred Seville orange smoke.",
    image: "/images/menu-cocktail.jpg",
    aspect: "landscape",
  },
  {
    id: "gal-kitchen",
    title: "The Open Pass",
    category: "Craftsmanship",
    caption: "Orchestrated service under warm brass lamps.",
    image: "/images/story-kitchen.jpg",
    aspect: "landscape",
  },
  {
    id: "gal-chocolate",
    title: "Dark Chocolate Symphony",
    category: "Culinary",
    caption: "Tempered 75% Valrhona sphere accented with 24k gold leaf.",
    image: "/images/dish-chocolate.jpg",
    aspect: "portrait",
  },
  {
    id: "gal-scallop",
    title: "Hokkaido Scallop Crudo",
    category: "Culinary",
    caption: "Oscietra caviar pearls and cold-pressed yuzu.",
    image: "/images/menu-starter.jpg",
    aspect: "landscape",
  },
  {
    id: "gal-ingredients",
    title: "Seasonal Provenance",
    category: "Craftsmanship",
    caption: "Winter truffles, Iranian saffron, and cold-pressed orchard oils.",
    image: "/images/story-ingredients.jpg",
    aspect: "landscape",
  },
  {
    id: "gal-plating",
    title: "Tableware & Texture",
    category: "Craftsmanship",
    caption: "Hand-thrown matte stoneware crafted exclusively for NOIR.",
    image: "/images/intro-plating.jpg",
    aspect: "portrait",
  },
];
