export type MenuCategory =
  | "Starters"
  | "Main Courses"
  | "Seafood"
  | "Desserts"
  | "Drinks";

export interface Dish {
  id: string;
  name: string;
  price: number;
  category: MenuCategory;
  description: string;
  pairing?: string;
  dietary?: string[];
  image: string;
  signature?: boolean;
  courseNumber?: string;
}

export const SIGNATURE_DISHES: Dish[] = [
  {
    id: "truffle-butter-risotto",
    name: "Truffle Butter Risotto",
    price: 28,
    category: "Starters",
    courseNumber: "01",
    description:
      "Aged Acquerello carnaroli slowly folded with cultured Normandy butter, winter Périgord truffle emulsion, and 36-month Parmigiano espuma.",
    pairing: "2018 Meursault Les Narvaux, Domaine Vincent Girardin",
    dietary: ["Vegetarian", "Gluten-Free"],
    image: "/images/dish-risotto.jpg",
    signature: true,
  },
  {
    id: "wagyu-tenderloin",
    name: "Wagyu Tenderloin",
    price: 58,
    category: "Main Courses",
    courseNumber: "02",
    description:
      "Charcoal-seared A5 Miyazaki tenderloin, smoked bone marrow jus, caramelized shallot mille-feuille, and wild black garlic.",
    pairing: "2016 Pauillac Château Pichon Longueville Comtesse",
    dietary: ["Gluten-Free"],
    image: "/images/dish-wagyu.jpg",
    signature: true,
  },
  {
    id: "seared-sea-bass",
    name: "Seared Sea Bass",
    price: 36,
    category: "Seafood",
    courseNumber: "03",
    description:
      "Crispy-skinned line-caught wild Atlantic sea bass, champagne beurre blanc, saffron-braised baby fennel, and Oscietra pearls.",
    pairing: "2019 Puligny-Montrachet 1er Cru, Domaine Leflaive",
    dietary: ["Gluten-Free"],
    image: "/images/dish-seabass.jpg",
    signature: true,
  },
  {
    id: "dark-chocolate-symphony",
    name: "Dark Chocolate Symphony",
    price: 18,
    category: "Desserts",
    courseNumber: "04",
    description:
      "75% single-origin Valrhona Guanaja sphere, roasted espresso gelato, hazelnut praline feuilletine, and 24-karat gold leaf.",
    pairing: "1998 Tawny Port Colheita, Niepoort",
    dietary: ["Vegetarian"],
    image: "/images/dish-chocolate.jpg",
    signature: true,
  },
];

export const MENU_CATEGORIES: {
  id: MenuCategory;
  subtitle: string;
  featuredImage: string;
  featuredCaption: string;
}[] = [
  {
    id: "Starters",
    subtitle: "Delicate preludes engineered to awaken the palate",
    featuredImage: "/images/menu-starter.jpg",
    featuredCaption: "Hokkaido Scallop Crudo — Oscietra Caviar & Yuzu",
  },
  {
    id: "Main Courses",
    subtitle: "Open-hearth precision and deeply reduced classic sauces",
    featuredImage: "/images/dish-wagyu.jpg",
    featuredCaption: "A5 Miyazaki Wagyu — Smoked Marrow & Black Garlic",
  },
  {
    id: "Seafood",
    subtitle: "Coastal line-caught provenance glazed in champagne emulsions",
    featuredImage: "/images/dish-seabass.jpg",
    featuredCaption: "Wild Atlantic Sea Bass — Champagne Beurre Blanc",
  },
  {
    id: "Desserts",
    subtitle: "Architectural pastry compositions with restrained sweetness",
    featuredImage: "/images/dish-chocolate.jpg",
    featuredCaption: "Dark Chocolate Symphony — Valrhona & Espresso",
  },
  {
    id: "Drinks",
    subtitle: "Botanical infusions, smoked classics, and cellar vintages",
    featuredImage: "/images/menu-cocktail.jpg",
    featuredCaption: "Noir Smoked Old Fashioned — Hand-Carved Crystal Ice",
  },
];

export const FULL_MENU: Dish[] = [
  // Starters
  {
    id: "starter-risotto",
    name: "Truffle Butter Risotto",
    price: 28,
    category: "Starters",
    description:
      "Aged Acquerello carnaroli, cultured Normandy butter, fresh shaved black Périgord truffle, and 36-month Parmigiano espuma.",
    pairing: "Meursault Les Narvaux 2018",
    dietary: ["Vegetarian", "Gluten-Free"],
    image: "/images/dish-risotto.jpg",
    signature: true,
  },
  {
    id: "starter-scallop",
    name: "Hokkaido Scallop Crudo",
    price: 26,
    category: "Starters",
    description:
      "Hand-dived scallop carpaccio, Oscietra caviar, cold-pressed yuzu pearls, green apple dashi, and sea fennel.",
    pairing: "Blanc de Blancs Grand Cru Champagne",
    dietary: ["Gluten-Free"],
    image: "/images/menu-starter.jpg",
  },
  {
    id: "starter-foie",
    name: "Torched Duck Foie Gras",
    price: 31,
    category: "Starters",
    description:
      "Sauternes-poached lobe, charred black mission fig, toasted brioche feuilletée, and aged Modena balsamic reduction.",
    pairing: "Château Rieussec Sauternes 2015",
    image: "/images/intro-plating.jpg",
  },
  {
    id: "starter-tartare",
    name: "Dry-Aged Beef Tartare",
    price: 24,
    category: "Starters",
    description:
      "45-day aged Galician sirloin hand-cut with smoked bone marrow aioli, cured egg yolk, and buckwheat crisp.",
    pairing: "Gevrey-Chambertin Vieilles Vignes",
    dietary: ["Gluten-Free"],
    image: "/images/dish-wagyu.jpg",
  },
  {
    id: "starter-celeriac",
    name: "Salt-Baked Celeriac Velouté",
    price: 21,
    category: "Starters",
    description:
      "Silky roasted celeriac silk, roasted Piedmont hazelnut oil, black winter truffle brunoise, and chive blossoms.",
    pairing: "Chablis Premier Cru Montmains",
    dietary: ["Vegetarian", "Gluten-Free"],
    image: "/images/story-ingredients.jpg",
  },

  // Main Courses
  {
    id: "main-wagyu",
    name: "Wagyu Tenderloin",
    price: 58,
    category: "Main Courses",
    description:
      "Charcoal-seared A5 Miyazaki tenderloin, smoked bone marrow jus, caramelized shallot mille-feuille, and wild black garlic.",
    pairing: "Pauillac 2ème Cru Classé 2016",
    dietary: ["Gluten-Free"],
    image: "/images/dish-wagyu.jpg",
    signature: true,
  },
  {
    id: "main-duck",
    name: "Dry-Aged Challans Duck",
    price: 44,
    category: "Main Courses",
    description:
      "14-day crown roasted over vine embers, spiced blackberry gastrique, roasted salsify, and lavender honey glaze.",
    pairing: "Côte-Rôtie Domaine Jamet 2019",
    dietary: ["Gluten-Free"],
    image: "/images/intro-plating.jpg",
  },
  {
    id: "main-venison",
    name: "Highland Venison Loin",
    price: 49,
    category: "Main Courses",
    description:
      "Juniper-crusted saddle, parsnip silk, bitter chocolate sauce poivrade, and braised red cabbage.",
    pairing: "Barolo Monfortino Riserva",
    dietary: ["Gluten-Free"],
    image: "/images/story-kitchen.jpg",
  },
  {
    id: "main-pigeon",
    name: "Bresse Squab & Morels",
    price: 46,
    category: "Main Courses",
    description:
      "Roasted breast on the crown, wild Jura morel ragout, Madeira reduction, and crispy confit leg parcel.",
    pairing: "Chambolle-Musigny 1er Cru",
    image: "/images/dish-risotto.jpg",
  },
  {
    id: "main-artichoke",
    name: "Charred Violet Artichoke",
    price: 34,
    category: "Main Courses",
    description:
      "Barigoule-braised heirloom artichoke, black garlic emulsion, roasted pine nut crumble, and aged Comté jus.",
    pairing: "Condrieu La Doriane",
    dietary: ["Vegetarian"],
    image: "/images/story-ingredients.jpg",
  },

  // Seafood
  {
    id: "sea-bass",
    name: "Seared Sea Bass",
    price: 36,
    category: "Seafood",
    description:
      "Crispy-skinned wild Atlantic sea bass, champagne beurre blanc, saffron-braised baby fennel, and Oscietra pearls.",
    pairing: "Puligny-Montrachet 1er Cru 2019",
    dietary: ["Gluten-Free"],
    image: "/images/dish-seabass.jpg",
    signature: true,
  },
  {
    id: "sea-turbot",
    name: "Roasted Wild Turbot",
    price: 52,
    category: "Seafood",
    description:
      "On-the-bone Cornish turbot, roasted chicken skin jus, white asparagus spears, and preserved Meyer lemon.",
    pairing: "Corton-Charlemagne Grand Cru",
    dietary: ["Gluten-Free"],
    image: "/images/menu-starter.jpg",
  },
  {
    id: "sea-lobster",
    name: "Butter-Poached Blue Lobster",
    price: 54,
    category: "Seafood",
    description:
      "Brittany blue lobster tail gently poached in coral butter, bisque reduction, charred leek heart, and tarragon oil.",
    pairing: "Krug Grande Cuvée Champagne",
    dietary: ["Gluten-Free"],
    image: "/images/dish-seabass.jpg",
  },
  {
    id: "sea-langoustine",
    name: "Scottish Langoustine",
    price: 42,
    category: "Seafood",
    description:
      "Binchotan-kissed langoustines, sea urchin sabayon, pickled finger lime, and bronze fennel fronds.",
    pairing: "Assyrtiko Santorini Cuvée",
    dietary: ["Gluten-Free"],
    image: "/images/menu-starter.jpg",
  },

  // Desserts
  {
    id: "des-chocolate",
    name: "Dark Chocolate Symphony",
    price: 18,
    category: "Desserts",
    description:
      "75% single-origin Valrhona Guanaja sphere, roasted espresso gelato, hazelnut praline feuilletine, and 24k gold leaf.",
    pairing: "1998 Tawny Port Colheita",
    dietary: ["Vegetarian"],
    image: "/images/dish-chocolate.jpg",
    signature: true,
  },
  {
    id: "des-millefeuille",
    name: "Tahitian Vanilla Mille-Feuille",
    price: 19,
    category: "Desserts",
    description:
      "Caramelized puff pastry layers, whipped Madagascar & Tahitian vanilla diplomat, and salted muscovado ice cream.",
    pairing: "Muscat de Beaumes-de-Venise",
    dietary: ["Vegetarian"],
    image: "/images/dish-chocolate.jpg",
  },
  {
    id: "des-pear",
    name: "Saffron Poached Comice Pear",
    price: 17,
    category: "Desserts",
    description:
      "Spiced red wine and Iranian saffron reduction, roasted chestnut crémeux, and crisp buckwheat tuile.",
    pairing: "Late Harvest Riesling",
    dietary: ["Vegetarian", "Gluten-Free"],
    image: "/images/story-ingredients.jpg",
  },
  {
    id: "des-cheese",
    name: "Artisanal European Cheese Chariot",
    price: 24,
    category: "Desserts",
    description:
      "Five seasonal unpasteurized affineur selections served with black truffle honey, walnut bread, and quince paste.",
    pairing: "20-Year Aged Madeira",
    dietary: ["Vegetarian"],
    image: "/images/intro-cellar.jpg",
  },

  // Drinks
  {
    id: "drink-smoked-of",
    name: "Noir Smoked Old Fashioned",
    price: 22,
    category: "Drinks",
    description:
      "Japanese single malt whisky, smoked demerara, black walnut bitters, charred Seville orange oil over hand-carved ice.",
    image: "/images/menu-cocktail.jpg",
  },
  {
    id: "drink-champagne-martini",
    name: "Champagne & Bergamot Gibson",
    price: 21,
    category: "Drinks",
    description:
      "Botanical dry gin, Italicus bergamot liqueur, Champagne reduction, and pickled pearl shallot.",
    image: "/images/intro-cellar.jpg",
  },
  {
    id: "drink-espresso-obsidian",
    name: "Obsidian Espresso Martini",
    price: 20,
    category: "Drinks",
    description:
      "Single-estate cold-drip espresso, aged cognac, toasted cacao nib liqueur, and vanilla bean crema.",
    image: "/images/menu-cocktail.jpg",
  },
  {
    id: "drink-botanical-zero",
    name: "Jardin de Minuit (Zero-Proof)",
    price: 15,
    category: "Drinks",
    description:
      "Distilled birch botanicals, blackcurrant leaf, roasted fig shrub, and sparkling cold-brewed Darjeeling.",
    image: "/images/intro-cellar.jpg",
  },
  {
    id: "drink-sommelier-flight",
    name: "Grand Cru Sommelier Flight",
    price: 85,
    category: "Drinks",
    description:
      "Four curated 75ml cellar pours from Burgundy, Bordeaux, and Champagne tailored to your evening's tasting journey.",
    image: "/images/intro-cellar.jpg",
  },
];
