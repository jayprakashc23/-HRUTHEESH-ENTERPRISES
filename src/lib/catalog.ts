export type ProductCategoryId =
  | "coffee-products"
  | "tea-products"
  | "premix-products"
  | "beverage-products"
  | "vending-machines"
  | "filter-coffee-machines"
  | "cleaning-hygiene";

export type HygieneVisualVariant = "cleaning" | "hygiene" | "housekeeping";

export interface ProductCategoryMeta {
  id: ProductCategoryId;
  label: string;
  shortLabel: string;
  description: string;
}

export interface ProductItem {
  id: string;
  name: string;
  categoryId: ProductCategoryId;
  categoryLabel: string;
  description: string;
  image?: string;
  imageAlt: string;
  hygieneVariant?: HygieneVisualVariant;
}

export interface HomeCategoryCard {
  id: string;
  title: string;
  description: string;
  items: string[];
  image: string;
  imageAlt: string;
  href: string;
}

export interface VendingSolutionItem {
  id: string;
  name: string;
  eyebrow: string;
  description: string;
  pairingNote: string;
  suitableFor: string[];
  image: string;
  imageAlt: string;
}

export interface IndustrySector {
  id: string;
  name: string;
  tagline: string;
  description: string;
  relevantCategories: {
    label: string;
    categoryId: ProductCategoryId;
  }[];
  image: string;
  imageAlt: string;
}

export const PRODUCT_CATEGORIES: readonly ProductCategoryMeta[] = [
  {
    id: "coffee-products",
    label: "Coffee Products",
    shortLabel: "Coffee",
    description:
      "Traditional filter coffee powder and roasted coffee beans for authentic commercial brewing.",
  },
  {
    id: "tea-products",
    label: "Tea Products",
    shortLabel: "Tea",
    description:
      "Brisk Assam tea powder and convenient tea bags for everyday workplace and hospitality service.",
  },
  {
    id: "premix-products",
    label: "Premix Products",
    shortLabel: "Premixes",
    description:
      "Instant coffee, tea, badam, and lemon tea premixes formulated for smooth, quick beverage preparation.",
  },
  {
    id: "beverage-products",
    label: "Beverage Products",
    shortLabel: "Beverages",
    description:
      "Well-known malted beverage options including Boost and Horlicks for commercial pantries and retail.",
  },
  {
    id: "vending-machines",
    label: "Vending Machines",
    shortLabel: "Vending Machines",
    description:
      "Commercial tea and coffee vending machines designed for consistent dispensing in busy spaces.",
  },
  {
    id: "filter-coffee-machines",
    label: "Filter Coffee Machines",
    shortLabel: "Filter Coffee Machines",
    description:
      "Commercial filter coffee machines crafted for traditional decoction-style filter coffee service.",
  },
  {
    id: "cleaning-hygiene",
    label: "Cleaning and Hygiene Supplies",
    shortLabel: "Cleaning & Hygiene",
    description:
      "Commercial cleaning, hygiene, and housekeeping supplies for well-maintained workplaces and facilities.",
  },
] as const;

export const PRODUCTS: readonly ProductItem[] = [
  // Coffee Products
  {
    id: "filter-coffee-powder",
    name: "Filter Coffee Powder",
    categoryId: "coffee-products",
    categoryLabel: "Coffee Products",
    description:
      "Finely ground traditional filter coffee powder offering warm aroma and balanced flavour for workplaces, eateries, and hospitality service.",
    image: "/images/photos/product-filter-coffee-powder.jpg",
    imageAlt: "Freshly ground filter coffee powder beside a traditional stainless steel coffee filter",
  },
  {
    id: "coffee-beans",
    name: "Coffee Beans",
    categoryId: "coffee-products",
    categoryLabel: "Coffee Products",
    description:
      "Selected roasted whole coffee beans supplied for commercial brewing counters, cafés, restaurants, and hospitality beverage setups.",
    image: "/images/photos/product-coffee-beans.jpg",
    imageAlt: "Roasted whole coffee beans in a ceramic tasting bowl",
  },

  // Tea Products
  {
    id: "assam-tea-powder",
    name: "Assam Tea Powder",
    categoryId: "tea-products",
    categoryLabel: "Tea Products",
    description:
      "Rich, brisk Assam tea powder suited for daily tea brewing across corporate pantries, restaurants, hotels, and institutional kitchens.",
    image: "/images/photos/product-assam-tea-powder.jpg",
    imageAlt: "Assam tea granules in a stoneware bowl alongside a steaming glass cup of tea",
  },
  {
    id: "tea-bags",
    name: "Tea Bags",
    categoryId: "tea-products",
    categoryLabel: "Tea Products",
    description:
      "Convenient single-serve tea bags tailored for guest rooms, boardrooms, lounges, and self-service office refreshment bays.",
    image: "/images/photos/product-tea-bags.jpg",
    imageAlt: "Unbleached tea bags arranged neatly beside a steaming porcelain cup of amber tea",
  },

  // Premix Products
  {
    id: "coffee-premix-powder",
    name: "Coffee Premix Powder",
    categoryId: "premix-products",
    categoryLabel: "Premix Products",
    description:
      "Instant coffee premix powder crafted for quick, consistent preparation in vending machines and commercial office pantries.",
    image: "/images/photos/product-coffee-tea-premix.jpg",
    imageAlt: "Coffee and tea premix powders beside steaming porcelain cups",
  },
  {
    id: "tea-premix-powder",
    name: "Tea Premix Powder",
    categoryId: "premix-products",
    categoryLabel: "Premix Products",
    description:
      "Smooth instant tea premix powder offering dependable taste and quick dispensing for workplaces and commercial refreshment counters.",
    image: "/images/photos/product-tea-premix.jpg",
    imageAlt: "Spiced tea premix powder in a ceramic bowl beside a steaming cup of masala tea",
  },
  {
    id: "badam-premix",
    name: "Badam Premix",
    categoryId: "premix-products",
    categoryLabel: "Premix Products",
    description:
      "Aromatic badam beverage premix suited for office breakrooms, hospitality lounges, cafeterias, and institutional menus.",
    image: "/images/photos/product-badam-premix.jpg",
    imageAlt: "Warm glass of saffron-tinted badam milk beside almond premix powder and cardamom",
  },
  {
    id: "lemon-tea-premix",
    name: "Lemon Tea Premix",
    categoryId: "premix-products",
    categoryLabel: "Premix Products",
    description:
      "Light, refreshing lemon tea premix designed for effortless preparation across corporate workspaces and hospitality counters.",
    image: "/images/photos/product-lemon-tea-premix.jpg",
    imageAlt: "Bright golden steaming porcelain cup of hot lemon tea on travertine stone",
  },

  // Beverage Products
  {
    id: "boost",
    name: "Boost",
    categoryId: "beverage-products",
    categoryLabel: "Beverage Products",
    description:
      "Malted chocolate beverage powder supplied for workplace pantries, educational institutions, hospitality counters, and retail needs.",
    image: "/images/photos/product-boost-malt.jpg",
    imageAlt: "Rich cocoa-malt beverage powder and steaming ceramic mug on dark wood and stone",
  },
  {
    id: "horlicks",
    name: "Horlicks",
    categoryId: "beverage-products",
    categoryLabel: "Beverage Products",
    description:
      "Classic malted milk beverage powder available for offices, institutional dining spaces, hotels, and retail supply.",
    image: "/images/photos/product-horlicks-malt.jpg",
    imageAlt: "Golden malted milk powder beside steaming cream ceramic mugs",
  },

  // Vending Machines
  {
    id: "tea-vending-machines",
    name: "Tea Vending Machines",
    categoryId: "vending-machines",
    categoryLabel: "Vending Machines",
    description:
      "Commercial tea vending machines enabling convenient, uniform hot tea dispensing for offices, institutions, and commercial floors.",
    image: "/images/photos/vending-tea-machine.jpg",
    imageAlt: "Commercial beverage dispensing station with lined porcelain cups in a modern pantry",
  },
  {
    id: "coffee-vending-machines",
    name: "Coffee Vending Machines",
    categoryId: "vending-machines",
    categoryLabel: "Vending Machines",
    description:
      "Commercial coffee vending machines suited for smooth everyday coffee service in corporate offices, lobbies, and commercial spaces.",
    image: "/images/photos/vending-coffee-machine.jpg",
    imageAlt: "Sleek commercial tabletop coffee vending machine pouring coffee into a porcelain cup",
  },

  // Filter Coffee Machines
  {
    id: "filter-coffee-machines",
    name: "Filter Coffee Machines",
    categoryId: "filter-coffee-machines",
    categoryLabel: "Filter Coffee Machines",
    description:
      "Commercial filter coffee machines designed to bring traditional South Indian filter coffee preparation to restaurants, hotels, and offices.",
    image: "/images/photos/vending-filter-coffee-machine-clean.jpg",
    imageAlt: "Brushed stainless steel commercial South Indian filter coffee machine beside brass tumblers",
  },

  // Cleaning and Hygiene Supplies
  {
    id: "commercial-cleaning-supplies",
    name: "Commercial Cleaning Supplies",
    categoryId: "cleaning-hygiene",
    categoryLabel: "Cleaning and Hygiene Supplies",
    description:
      "Practical commercial cleaning supplies supporting daily upkeep of kitchens, pantries, dining rooms, and business premises.",
    imageAlt: "Commercial cleaning supplies for workplaces and hospitality spaces",
    hygieneVariant: "cleaning",
  },
  {
    id: "commercial-hygiene-supplies",
    name: "Commercial Hygiene Supplies",
    categoryId: "cleaning-hygiene",
    categoryLabel: "Cleaning and Hygiene Supplies",
    description:
      "Everyday commercial hygiene supplies curated to help maintain clean washrooms, refreshment counters, and visitor areas.",
    imageAlt: "Commercial hygiene supplies for washrooms and commercial counters",
    hygieneVariant: "hygiene",
  },
  {
    id: "housekeeping-supplies",
    name: "Housekeeping Supplies",
    categoryId: "cleaning-hygiene",
    categoryLabel: "Cleaning and Hygiene Supplies",
    description:
      "Dependable housekeeping supplies for organized facility care across corporate buildings, hospitality venues, campuses, and stores.",
    imageAlt: "Commercial housekeeping supplies for daily facility maintenance",
    hygieneVariant: "housekeeping",
  },
] as const;

export const HOME_PRODUCT_CATEGORIES: readonly HomeCategoryCard[] = [
  {
    id: "coffee",
    title: "Coffee Products",
    description:
      "Traditional filter coffee powder and roasted coffee beans selected for rich aroma and everyday commercial consistency.",
    items: ["Filter coffee powder", "Coffee beans"],
    image: "/images/photos/product-filter-coffee-powder.jpg",
    imageAlt: "Filter coffee powder and roasted coffee beans",
    href: "/products?category=coffee-products",
  },
  {
    id: "tea",
    title: "Tea Products",
    description:
      "Brisk Assam tea powder and convenient single-serve tea bags suited for daily brewing and guest hospitality.",
    items: ["Assam tea powder", "Tea bags"],
    image: "/images/photos/product-assam-tea-powder.jpg",
    imageAlt: "Assam tea powder and freshly brewed tea",
    href: "/products?category=tea-products",
  },
  {
    id: "premix",
    title: "Premix Products",
    description:
      "Ready-to-prepare premixes and malted beverages offering dependable taste and effortless service at scale.",
    items: [
      "Coffee premix",
      "Tea premix",
      "Badam premix",
      "Lemon tea premix",
      "Boost and Horlicks",
    ],
    image: "/images/photos/product-coffee-tea-premix.jpg",
    imageAlt: "Coffee and tea premix powders with freshly prepared beverages",
    href: "/products?category=premix-products",
  },
  {
    id: "machines-hygiene",
    title: "Machines and Hygiene",
    description:
      "Commercial tea, coffee, and filter coffee machines alongside everyday cleaning and housekeeping supplies.",
    items: [
      "Coffee vending machines",
      "Tea vending machines",
      "Filter coffee machines",
      "Cleaning and housekeeping supplies",
    ],
    image: "/images/photos/vending-coffee-machine.jpg",
    imageAlt: "Commercial coffee vending machine in a modern office pantry",
    href: "/products?category=vending-machines",
  },
] as const;

export const VENDING_SOLUTIONS: readonly VendingSolutionItem[] = [
  {
    id: "tea-vending-machines",
    name: "Tea Vending Machines",
    eyebrow: "01 — Commercial Tea Dispensing",
    description:
      "Designed for establishments seeking quick, consistent hot tea dispensing across daily shifts and visitor lounges. Pair smoothly with our tea premix, lemon tea premix, and badam premix options for a versatile refreshment station.",
    pairingNote: "Pairs with Tea Premix Powder, Lemon Tea Premix, and Badam Premix.",
    suitableFor: [
      "Corporate office pantries",
      "Educational campuses",
      "Commercial establishments",
      "Waiting lounges and reception bays",
    ],
    image: "/images/photos/vending-tea-machine.jpg",
    imageAlt: "Commercial beverage dispensing station in a sunlit modern pantry",
  },
  {
    id: "coffee-vending-machines",
    name: "Coffee Vending Machines",
    eyebrow: "02 — Commercial Coffee Dispensing",
    description:
      "A practical solution for businesses looking to offer dependable hot coffee with minimal counter clutter. Suitable for self-service workplace pantries as well as guest hospitality areas.",
    pairingNote: "Pairs with Coffee Premix Powder, Coffee Beans, and Beverage Products.",
    suitableFor: [
      "Corporate offices and studios",
      "Hotels and guest lounges",
      "Retail staff areas",
      "Commercial offices and clinics",
    ],
    image: "/images/photos/vending-coffee-machine.jpg",
    imageAlt: "Commercial coffee vending machine pouring freshly brewed coffee",
  },
  {
    id: "filter-coffee-machines",
    name: "Filter Coffee Machines",
    eyebrow: "03 — Traditional Filter Coffee Brewing",
    description:
      "Crafted for hospitality venues and workplaces that value traditional South Indian filter coffee character. Designed to complement our filter coffee powder for consistent, aromatic decoction-based service.",
    pairingNote: "Pairs directly with HRUTHEESH ENTERPRISES Filter Coffee Powder.",
    suitableFor: [
      "Restaurants and cafés",
      "Hotels and breakfast counters",
      "Corporate executive pantries",
      "Hospitality and dining setups",
    ],
    image: "/images/photos/vending-filter-coffee-machine-clean.jpg",
    imageAlt: "Stainless steel commercial filter coffee machine with brass tumblers",
  },
] as const;

export const INDUSTRIES: readonly IndustrySector[] = [
  {
    id: "corporate-offices",
    name: "Corporate Offices",
    tagline: "Workplace pantries, boardrooms, and daily refreshment counters",
    description:
      "Our vending machines, coffee and tea premixes, tea bags, filter coffee powder, and commercial hygiene supplies can support organized, hassle-free refreshment and cleanliness across daily office operations.",
    relevantCategories: [
      { label: "Vending Machines", categoryId: "vending-machines" },
      { label: "Premix Products", categoryId: "premix-products" },
      { label: "Tea Products", categoryId: "tea-products" },
      { label: "Cleaning & Hygiene", categoryId: "cleaning-hygiene" },
    ],
    image: "/images/photos/industry-corporate-office.jpg",
    imageAlt: "Modern corporate office pantry and coffee bar",
  },
  {
    id: "hotels",
    name: "Hotels",
    tagline: "Breakfast lounges, guest rooms, and back-of-house housekeeping",
    description:
      "From filter coffee machines, coffee beans, and Assam tea powder for breakfast service to tea bags for guest rooms and housekeeping supplies for facility care, our categories align with daily hotel operations.",
    relevantCategories: [
      { label: "Filter Coffee Machines", categoryId: "filter-coffee-machines" },
      { label: "Coffee Products", categoryId: "coffee-products" },
      { label: "Tea Products", categoryId: "tea-products" },
      { label: "Cleaning & Hygiene", categoryId: "cleaning-hygiene" },
    ],
    image: "/images/photos/industry-hotels.jpg",
    imageAlt: "Boutique hotel morning lounge coffee and tea service station",
  },
  {
    id: "restaurants",
    name: "Restaurants",
    tagline: "Authentic filter coffee service, brisk tea, and kitchen hygiene",
    description:
      "Restaurants and cafés can combine our filter coffee powder, roasted coffee beans, Assam tea powder, filter coffee machines, and commercial cleaning supplies to support both beverage quality and clean workspaces.",
    relevantCategories: [
      { label: "Coffee Products", categoryId: "coffee-products" },
      { label: "Tea Products", categoryId: "tea-products" },
      { label: "Filter Coffee Machines", categoryId: "filter-coffee-machines" },
      { label: "Cleaning & Hygiene", categoryId: "cleaning-hygiene" },
    ],
    image: "/images/photos/industry-restaurants.jpg",
    imageAlt: "Contemporary restaurant beverage counter with brass filter coffee service",
  },
  {
    id: "retail-businesses",
    name: "Retail Businesses",
    tagline: "Beverage staples for shelves and hygiene essentials for stores",
    description:
      "Retail stores and trading counters can source filter coffee powder, Assam tea powder, premixes, and popular beverage products like Boost and Horlicks alongside cleaning supplies for store upkeep.",
    relevantCategories: [
      { label: "Coffee Products", categoryId: "coffee-products" },
      { label: "Tea Products", categoryId: "tea-products" },
      { label: "Beverage Products", categoryId: "beverage-products" },
      { label: "Premix Products", categoryId: "premix-products" },
    ],
    image: "/images/photos/about-coffee-craft.jpg",
    imageAlt: "Assorted filter coffee powder, roasted beans, and Assam tea in ceramic bowls",
  },
  {
    id: "educational-institutions",
    name: "Educational Institutions",
    tagline: "Faculty rooms, canteens, and campus facility upkeep",
    description:
      "Schools, colleges, and training institutes can streamline faculty and canteen beverage counters with tea and coffee vending machines, premix powders, malted beverages, and commercial housekeeping supplies.",
    relevantCategories: [
      { label: "Vending Machines", categoryId: "vending-machines" },
      { label: "Premix Products", categoryId: "premix-products" },
      { label: "Beverage Products", categoryId: "beverage-products" },
      { label: "Cleaning & Hygiene", categoryId: "cleaning-hygiene" },
    ],
    image: "/images/photos/vending-coffee-machine.jpg",
    imageAlt: "Self-service commercial beverage dispenser in a bright institutional pantry",
  },
  {
    id: "commercial-establishments",
    name: "Commercial Establishments",
    tagline: "Showrooms, clinics, reception lounges, and business facilities",
    description:
      "Showrooms, service centers, and commercial facilities can create welcoming visitor refreshment bays and maintain spotless common areas through one consolidated beverage and hygiene supplier.",
    relevantCategories: [
      { label: "Vending Machines", categoryId: "vending-machines" },
      { label: "Premix Products", categoryId: "premix-products" },
      { label: "Tea Products", categoryId: "tea-products" },
      { label: "Cleaning & Hygiene", categoryId: "cleaning-hygiene" },
    ],
    image: "/images/photos/vending-tea-machine.jpg",
    imageAlt: "Modern commercial establishment hospitality counter with warm walnut cabinetry",
  },
] as const;

export const ENQUIRY_PRODUCT_OPTIONS: readonly string[] = [
  "General Business Enquiry",
  "Filter Coffee Powder",
  "Coffee Beans",
  "Assam Tea Powder",
  "Tea Bags",
  "Coffee Premix Powder",
  "Tea Premix Powder",
  "Badam Premix",
  "Lemon Tea Premix",
  "Boost",
  "Horlicks",
  "Tea Vending Machines",
  "Coffee Vending Machines",
  "Filter Coffee Machines",
  "Commercial Cleaning Supplies",
  "Commercial Hygiene Supplies",
  "Housekeeping Supplies",
] as const;
