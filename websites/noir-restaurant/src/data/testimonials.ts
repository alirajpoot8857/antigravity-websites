export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  context: string;
  rating: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "rev-1",
    quote:
      "NOIR achieves something exceedingly rare: dishes of astonishing technical clarity served inside a room that feels like an intimate nocturnal gallery. The Truffle Butter Risotto lingers in memory for weeks.",
    author: "Camille Beaulieu",
    context: "Senior Culinary Critic, Le Carnet Gastronomique (Sample Review)",
    rating: "19 / 20",
  },
  {
    id: "rev-2",
    quote:
      "From the smoked old fashioned poured tableside to the final gold-flecked Valrhona course, every transition is paced like cinema. Unhurried, deeply attentive, and effortlessly seductive.",
    author: "Julian Vance",
    context: "Architectural & Hospitality Editor (Sample Review)",
    rating: "Five Stars",
  },
  {
    id: "rev-3",
    quote:
      "Chef Alexander Laurent cooks with restraint rather than spectacle. Each reduction tastes concentrated to its pure essence, and the cellar pairings revealed vintages we had never encountered in London.",
    author: "Elena & Marcus Thorne",
    context: "Chef's Table Guests (Sample Review)",
    rating: "Tasting Menu",
  },
];
