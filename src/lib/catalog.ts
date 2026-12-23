export type ProductCategoryId =
  | "premix-coffee-machine"
  | "filter-coffee-machine"
  | "premix-coffee-powder"
  | "instant-coffee"
  | "filter-coffee"
  | "coffee-beans"
  | "tea-mix-powder"
  | "tea-bags"
  | "water-dispensers"
  | "clean-and-hygiene-products"
  | "other-products";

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
  image: string;
  imageAlt: string;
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
    id: "premix-coffee-machine",
    label: "Premix Coffee Machine",
    shortLabel: "Premix Coffee Machine",
    description:
      "Commercial Atlantis hot and cold premix beverage vending machines built for fast, uniform dispensing in busy spaces.",
  },
  {
    id: "filter-coffee-machine",
    label: "Filter Coffee Machine",
    shortLabel: "Filter Coffee Machine",
    description:
      "Commercial fresh-milk, bean-to-cup, and traditional stainless steel filter coffee machines from Unilever, TATA MyBistro, Gemini, and Pradeep.",
  },
  {
    id: "premix-coffee-powder",
    label: "Premix Coffee Powder",
    shortLabel: "Premix Coffee Powder",
    description:
      "Instant vending coffee premix powders from BRU, Atlantis, Amazon Vending Solutions, and Nescafé for consistent workplace dispensing.",
  },
  {
    id: "instant-coffee",
    label: "Instant Coffee",
    shortLabel: "Instant Coffee",
    description:
      "Commercial instant coffee blends from Vidya Insta, Koffi Clan, and BRU for quick, aromatic daily coffee service.",
  },
  {
    id: "filter-coffee",
    label: "Filter Coffee",
    shortLabel: "Filter Coffee",
    description:
      "Authentic South Indian filter coffee powders including Bru Green Label and Sree Krishna medium roast coffee-chicory blends.",
  },
  {
    id: "coffee-beans",
    label: "Coffee Beans",
    shortLabel: "Coffee Beans",
    description:
      "Roasted whole coffee beans from Sree Krishna, Tata Coffee Grand, and BRU supplied for cafés, offices, hospitality counters, and bean-to-cup machines.",
  },
  {
    id: "tea-mix-powder",
    label: "Tea Mix Powder",
    shortLabel: "Tea Mix Powder",
    description:
      "Commercial tea premixes and hotel-blend tea powders including Brooke Bond, Atlantis, Amazon Vending Solutions, Beverich, and Sree Krishna.",
  },
  {
    id: "tea-bags",
    label: "Tea Bags",
    shortLabel: "Tea Bags",
    description:
      "Single-serve Lipton green tea and Tetley masala and ginger tea bags tailored for offices, lounges, and hospitality trays.",
  },
  {
    id: "water-dispensers",
    label: "Water Dispensers",
    shortLabel: "Water Dispensers",
    description:
      "Commercial Atlantis hot, normal, and cold floor-standing water dispensers for offices, institutions, and hospitality spaces.",
  },
  {
    id: "clean-and-hygiene-products",
    label: "Clean and Hygiene Products",
    shortLabel: "Clean & Hygiene",
    description:
      "Commercial bulk cleaning and hygiene refills from Domex Professional, Lifebuoy Total 10, and Vim Professional for daily facility care.",
  },
  {
    id: "other-products",
    label: "Other Products",
    shortLabel: "Other Products",
    description:
      "Essential pantry accompaniments including wooden stirrers, sugar sachets, refined sugar, jaggery powder, Horlicks, and Boost.",
  },
] as const;

export const PRODUCTS: readonly ProductItem[] = [
  // 01. Premix Coffee Machine
  {
    id: "atlantis-classic-premix-vending-machine",
    name: "Atlantis Classic 2, 3 & 4-Option",
    categoryId: "premix-coffee-machine",
    categoryLabel: "Premix Coffee Machine",
    description:
      "Commercial Atlantis Classic 2, 3 & 4-Option hot beverage premix vending machine for quick, consistent dispensing of instant coffee, tea, and flavoured premixes in offices and institutions.",
    image: "/images/products/premix-machine-atlantis-classic-angle.jpeg",
    imageAlt:
      "Atlantis Classic 2, 3 & 4-Option commercial hot beverage premix vending machine in three-quarter view",
  },
  {
    id: "atlantis-cool-vend-cold-beverage-machine",
    name: "Atlantis Cool Vend Cold Beverage Premix Vending Machine",
    categoryId: "premix-coffee-machine",
    categoryLabel: "Premix Coffee Machine",
    description:
      "Atlantis Cool Vend commercial cold beverage premix dispenser suited for chilled cold coffee, lemon iced tea, and refreshing cold premix drinks in workplaces and cafeterias.",
    image: "/images/products/premix-machine-atlantis-cool-vend.jpeg",
    imageAlt:
      "Atlantis Cool Vend cold beverage premix vending machine for cold coffee, lemon iced tea, and masala nimbu pani",
  },

  // 02. Filter Coffee Machine
  {
    id: "unilever-fresh-milk-coffee-machine",
    name: "Unilever Fresh-Milk Commercial Coffee Machine",
    categoryId: "filter-coffee-machine",
    categoryLabel: "Filter Coffee Machine",
    description:
      "Commercial fresh-milk and bean-to-cup countertop coffee machine with top hopper, dual dispensing wands, and side milk container, suited for offices, hospitality counters, and commercial pantries.",
    image:
      "/images/products/filter-coffee-machine/unilever-fresh-milk-coffee-machine.jpeg",
    imageAlt:
      "Unilever Fresh-Milk commercial bean-to-cup coffee machine with BRU emblem, top bean hopper, dual wands, and external milk container",
  },
  {
    id: "tata-mybistro-black-touchscreen-machine",
    name: "TATA MyBistro Commercial Coffee Machine (Black Touchscreen)",
    categoryId: "filter-coffee-machine",
    categoryLabel: "Filter Coffee Machine",
    description:
      "Compact black touchscreen TATA MyBistro commercial coffee machine designed for quick, consistent coffee dispensing across corporate offices and hospitality lounges.",
    image: "/images/products/filter-coffee-machine-tata-mybistro-black.jpeg",
    imageAlt: "TATA MyBistro black touchscreen commercial coffee machine",
  },
  {
    id: "tata-mybistro-dual-wand-coffee-machine",
    name: "TATA MyBistro Bean-to-Cup Coffee Machine (Silver/Black)",
    categoryId: "filter-coffee-machine",
    categoryLabel: "Filter Coffee Machine",
    description:
      "Commercial TATA MyBistro bean-to-cup coffee machine featuring a top bean hopper, digital selection display, and dual side wands for hotels, cafés, and executive office pantries.",
    image: "/images/products/filter-coffee-machine-tata-mybistro-steel.jpeg",
    imageAlt:
      "TATA MyBistro silver and black commercial bean-to-cup coffee machine with top bean hopper and dual steam wands",
  },
  {
    id: "gemini-traditional-filter-coffee-maker",
    name: "Gemini Traditional Filter Coffee Maker",
    categoryId: "filter-coffee-machine",
    categoryLabel: "Filter Coffee Machine",
    description:
      "Commercial stainless steel Gemini Traditional Filter Coffee Maker featuring a stacked filter design, side handles, and front dispensing tap for South Indian filter coffee service in hotels, eateries, and offices.",
    image:
      "/images/products/filter-coffee-machine/gemini-traditional-filter-coffee-maker.jpeg",
    imageAlt:
      "Gemini Traditional Filter Coffee Maker vertical stainless steel commercial unit with front dispensing tap",
  },
  {
    id: "pradeep-stainless-steel-coffee-maker",
    name: "Pradeep Stainless Steel Coffee Maker",
    categoryId: "filter-coffee-machine",
    categoryLabel: "Filter Coffee Machine",
    description:
      "Commercial Pradeep stainless steel coffee maker equipped with dual front dispensing taps, a side level indicator, side carrying handles, and a control dial for hospitality and institutional counters.",
    image:
      "/images/products/filter-coffee-machine/pradeep-stainless-steel-coffee-maker.jpeg",
    imageAlt:
      "Pradeep Stainless Steel Coffee Maker commercial urn with dual dispensing taps and water level gauge",
  },
  {
    id: "gemini-fresh-filter-coffee-tea-maker",
    name: "Gemini Fresh Filter Coffee & Tea Maker",
    categoryId: "filter-coffee-machine",
    categoryLabel: "Filter Coffee Machine",
    description:
      "Twin-vessel stainless steel Gemini Fresh Filter Coffee & Tea Maker designed for continuous fresh filter coffee and tea service across restaurants, hotels, cafeterias, and commercial pantries.",
    image:
      "/images/products/filter-coffee-machine/gemini-fresh-filter-coffee-tea-maker.jpeg",
    imageAlt:
      "Gemini Fresh Filter Coffee & Tea Maker twin-vessel commercial stainless steel countertop machine",
  },

  // 03. Premix Coffee Powder
  {
    id: "bru-hot-coffee-premix",
    name: "BRU Hot Coffee Premix",
    categoryId: "premix-coffee-powder",
    categoryLabel: "Premix Coffee Powder",
    description:
      "Commercial BRU Hot Coffee Premix formulated for quick, consistent coffee dispensing in workplace vending machines and hospitality refreshment stations.",
    image: "/images/products/premix-coffee-bru-hot-coffee.jpeg",
    imageAlt: "BRU Hot Coffee Premix commercial vending pack",
  },
  {
    id: "atlantis-kadak-coffee-premix",
    name: "Atlantis Kadak Coffee 3-in-1 Coffee Premix",
    categoryId: "premix-coffee-powder",
    categoryLabel: "Premix Coffee Powder",
    description:
      "Atlantis Kadak Coffee 3-in-1 instant coffee premix offering strong, balanced cup consistency for commercial vending machines and office pantries.",
    image: "/images/products/premix-coffee-atlantis-kadak-coffee.jpeg",
    imageAlt: "Atlantis Kadak Coffee 3-in-1 Coffee Premix commercial pack",
  },
  {
    id: "amazon-plus-instant-coffee-premix",
    name: "Amazon Vending Solutions Plus Instant Coffee Premix",
    categoryId: "premix-coffee-powder",
    categoryLabel: "Premix Coffee Powder",
    description:
      "Amazon Vending Solutions Plus instant coffee premix developed for smooth, reliable dispensing in multi-option office and institutional vending machines.",
    image: "/images/products/premix-coffee-amazon-plus-instant.jpeg",
    imageAlt:
      "Amazon Vending Solutions Plus Instant Coffee Premix commercial pack",
  },
  {
    id: "amazon-cappuccino-coffee-premix",
    name: "Amazon Vending Solutions Instant Cappuccino Coffee Premix",
    categoryId: "premix-coffee-powder",
    categoryLabel: "Premix Coffee Powder",
    description:
      "Amazon Vending Solutions instant cappuccino coffee premix crafted for frothy, café-style hot coffee dispensing across offices, lounges, and commercial spaces.",
    image: "/images/products/premix-coffee-amazon-cappuccino.jpeg",
    imageAlt:
      "Amazon Vending Solutions Instant Cappuccino Coffee Premix commercial pack",
  },
  {
    id: "nescafe-signature-blend-coffee-premix-1kg",
    name: "Nescafé Signature Blend Coffee Premix (1 Kg)",
    categoryId: "premix-coffee-powder",
    categoryLabel: "Premix Coffee Powder",
    description:
      "Nescafé Signature Blend 1 kg commercial coffee premix designed for consistent hot coffee dispensing in corporate pantries, cafeterias, and commercial vending setups.",
    image: "/images/products/premix-coffee-nescafe-signature-blend-1kg.jpeg",
    imageAlt:
      "Nescafé Signature Blend Coffee Premix 1 kg commercial vending pack",
  },

  // 04. Instant Coffee
  {
    id: "vidya-insta-instant-coffee",
    name: "Vidya Insta Instant Coffee",
    categoryId: "instant-coffee",
    categoryLabel: "Instant Coffee",
    description:
      "Vidya Insta Instant Coffee blended with 53% coffee and 47% chicory, offering a rich, smooth cup for everyday office pantries, hospitality counters, and commercial kitchens.",
    image:
      "/images/products/instant-coffee/vidya-insta-instant-coffee.jpeg",
    imageAlt:
      "Vidya Insta Instant Coffee pouch with 53 percent coffee and 47 percent chicory blend",
  },
  {
    id: "koffi-clan-instant-coffee-double-strong",
    name: "Koffi Clan Instant Coffee – Double Strong",
    categoryId: "instant-coffee",
    categoryLabel: "Instant Coffee",
    description:
      "Koffi Clan Original Coffee Instant Coffee – Double Strong, formulated for a bold, full-bodied instant coffee brew across workplaces, cafeterias, and commercial supply.",
    image:
      "/images/products/instant-coffee/koffi-clan-instant-coffee.jpeg",
    imageAlt:
      "Koffi Clan Original Coffee Instant Coffee Double Strong commercial pouch",
  },
  {
    id: "bru-instant-coffee",
    name: "BRU Instant Coffee",
    categoryId: "instant-coffee",
    categoryLabel: "Instant Coffee",
    description:
      "BRU Instant flavoured instant coffee-chicory mix with rich aroma, supplied for daily coffee preparation across corporate pantries, hospitality lounges, and retail.",
    image: "/images/products/instant-coffee/bru-instant-coffee.jpeg",
    imageAlt:
      "BRU Instant flavoured instant coffee-chicory mix green pack",
  },

  // 05. Filter Coffee
  {
    id: "bru-green-label-filter-coffee",
    name: "Bru Green Label Filter Coffee",
    categoryId: "filter-coffee",
    categoryLabel: "Filter Coffee",
    description:
      "Bru Green Label roast and ground filter coffee blend offering classic South Indian filter coffee aroma and body for hospitality, offices, and retail.",
    image: "/images/products/filter-coffee-bru-green-label.jpeg",
    imageAlt: "Bru Green Label Roast and Ground Filter Coffee pack",
  },
  {
    id: "sree-krishna-filter-coffee-powder-200g",
    name: "Sree Krishna Coffee Powder — Medium Roast Blend (80/20, 200g)",
    categoryId: "filter-coffee",
    categoryLabel: "Filter Coffee",
    description:
      "Sree Krishna Medium Roast filter coffee blend (80% Coffee, 20% Chicory) in a 200g pack for rich traditional decoction and authentic South Indian filter coffee service.",
    image: "/images/products/filter-coffee-sree-krishna-200g.jpeg",
    imageAlt:
      "Sree Krishna Coffee Powder Medium Roast Blend 80 percent Coffee and 20 percent Chicory 200g pack",
  },

  // 06. Coffee Beans
  {
    id: "sree-krishna-coffee-beans",
    name: "Sree Krishna Coffee Beans",
    categoryId: "coffee-beans",
    categoryLabel: "Coffee Beans",
    description:
      "Sree Krishna 100% Arabica coffee beans sourced from the hills of Chikmagalur in a 1 kg pack, offering rich aroma and smooth taste for cafés, hospitality counters, and commercial brewing.",
    image: "/images/products/coffee-beans/sree-krishna-coffee-beans.jpeg",
    imageAlt:
      "Sree Krishna Coffee Beans 100 percent Arabica beans sourced from the hills of Chikmagalur 1 kg pack",
  },
  {
    id: "tata-coffee-grand-roasted-coffee-beans",
    name: "Tata Coffee Grand Roasted Coffee Beans",
    categoryId: "coffee-beans",
    categoryLabel: "Coffee Beans",
    description:
      "Tata Coffee Grand Roasted Whole Bean Coffee, specially crafted as a café blend for bean-to-cup machines, cafés, hotels, restaurants, and corporate coffee bars.",
    image:
      "/images/products/coffee-beans/tata-coffee-grand-roasted-beans.jpeg",
    imageAlt:
      "Tata Coffee Grand Roasted Coffee Beans whole bean coffee blend for cafes pack",
  },
  {
    id: "bru-freshly-brewed-coffee-beans",
    name: "BRU Freshly Brewed Coffee Beans (1 kg)",
    categoryId: "coffee-beans",
    categoryLabel: "Coffee Beans",
    description:
      "BRU Freshly Brewed roasted coffee beans in a 1 kg commercial pack for catering, institutions, commercial establishments, and authorised vending machines.",
    image:
      "/images/products/coffee-beans/bru-freshly-brewed-coffee-beans.jpeg",
    imageAlt:
      "BRU Freshly Brewed Coffee Beans 1 kg commercial roasted coffee beans pack",
  },

  // 07. Tea Mix Powder
  {
    id: "brooke-bond-red-label-masala-tea-premix",
    name: "Brooke Bond Red Label Masala Tea Premix",
    categoryId: "tea-mix-powder",
    categoryLabel: "Tea Mix Powder",
    description:
      "Commercial Brooke Bond Red Label Masala Tea Premix formulated for quick, consistent spiced tea dispensing in vending machines and office pantries.",
    image: "/images/products/tea-mix-brooke-bond-red-label-masala.jpeg",
    imageAlt: "Brooke Bond Red Label Masala Tea Premix commercial vending pack",
  },
  {
    id: "atlantis-kadak-chai-cardamom-premix",
    name: "Atlantis Kadak Chai 3-in-1 Cardamom Tea Premix",
    categoryId: "tea-mix-powder",
    categoryLabel: "Tea Mix Powder",
    description:
      "Atlantis Kadak Chai 3-in-1 instant cardamom tea premix designed for hot beverage vending machines and convenient workplace tea preparation.",
    image: "/images/products/tea-mix-atlantis-kadak-chai-cardamom.jpeg",
    imageAlt: "Atlantis Kadak Chai 3-in-1 Cardamom Tea Premix commercial pouch",
  },
  {
    id: "amazon-instacup-lemon-tea-premix",
    name: "Amazon Vending Solutions Instacup Lemon Tea Premix",
    categoryId: "tea-mix-powder",
    categoryLabel: "Tea Mix Powder",
    description:
      "Instant lemon tea premix by Amazon Vending Solutions crafted for brisk, refreshing lemon tea service in vending machines and commercial pantries.",
    image: "/images/products/tea-mix-amazon-instacup-lemon-tea.jpeg",
    imageAlt:
      "Amazon Vending Solutions Instacup Lemon Tea Premix commercial pack",
  },
  {
    id: "amazon-plus-cardamom-tea-premix",
    name: "Amazon Vending Solutions Plus Instant Tea Premix (Cardamom)",
    categoryId: "tea-mix-powder",
    categoryLabel: "Tea Mix Powder",
    description:
      "Cardamom-flavoured instant tea premix by Amazon Vending Solutions formulated for smooth, dependable daily dispensing in commercial vending setups.",
    image: "/images/products/tea-mix-amazon-plus-cardamom-tea.jpeg",
    imageAlt:
      "Amazon Vending Solutions Plus Instant Tea Premix Cardamom Flavour commercial pack",
  },
  {
    id: "beverich-lemon-tea-premix-1kg",
    name: "Beverich Lemon Tea Premix (1 Kg)",
    categoryId: "tea-mix-powder",
    categoryLabel: "Tea Mix Powder",
    description:
      "Beverich 1 Kg lemon tea premix pouch suited for commercial beverage dispensers, office refreshment bays, cafeterias, and institutional counters.",
    image: "/images/products/tea-mix-beverich-lemon-tea-1kg.jpeg",
    imageAlt: "Beverich Lemon Tea Premix 1 Kg commercial pouch",
  },
  {
    id: "sree-krishna-hotel-blend-tea-powder",
    name: "Sree Krishna Tea Powder — Hotel Blend (500g)",
    categoryId: "tea-mix-powder",
    categoryLabel: "Tea Mix Powder",
    description:
      "Sree Krishna Hotel Blend 500g tea powder blended for strong, brisk daily tea brewing across hotels, restaurants, eateries, and commercial kitchens.",
    image: "/images/products/tea-mix-sree-krishna-hotel-blend-500g.jpeg",
    imageAlt: "Sree Krishna Tea Powder Hotel Blend 500g pack",
  },
  {
    id: "brooke-bond-taj-mahal-tea",
    name: "Brooke Bond Taj Mahal Tea",
    categoryId: "tea-mix-powder",
    categoryLabel: "Tea Mix Powder",
    description:
      "Brooke Bond Taj Mahal tea pack supplied for rich, aromatic fresh-brewed tea service in corporate pantries, hospitality lounges, and retail counters.",
    image: "/images/products/tea-mix-brooke-bond-taj-mahal-tea.jpeg",
    imageAlt: "Brooke Bond Taj Mahal Tea fresh brew pack",
  },

  // 08. Tea Bags
  {
    id: "lipton-honey-lemon-green-tea-bags",
    name: "Lipton Honey Lemon Green Tea (100 Tea Bags)",
    categoryId: "tea-bags",
    categoryLabel: "Tea Bags",
    description:
      "Lipton Honey Lemon flavoured green tea in a 100 tea bag commercial pack, convenient for corporate pantries, guest rooms, lounges, and hospitality trays.",
    image: "/images/products/tea-bags-lipton-honey-lemon-green-tea.jpeg",
    imageAlt: "Lipton Honey Lemon Green Tea box containing 100 tea bags",
  },
  {
    id: "lipton-clear-light-green-tea-bags",
    name: "Lipton Clear & Light Green Tea (50 Tea Bags)",
    categoryId: "tea-bags",
    categoryLabel: "Tea Bags",
    description:
      "Lipton Clear & Light green tea in a 50 tea bag pack, offering a clean, light brew for offices, boardrooms, and hospitality refreshment bays.",
    image: "/images/products/tea-bags-lipton-clear-light-green-tea.jpeg",
    imageAlt: "Lipton Clear & Light Green Tea box containing 50 tea bags",
  },
  {
    id: "tetley-masala-chai-tea-bags",
    name: "Tetley Masala Chai Black Tea (50 Tea Bags)",
    categoryId: "tea-bags",
    categoryLabel: "Tea Bags",
    description:
      "Tetley Masala Chai black tea in a 50 tea bag pack, bringing convenient spiced Indian chai preparation to workplaces, hotels, and reception counters.",
    image: "/images/products/tea-bags-tetley-masala-chai.jpeg",
    imageAlt: "Tetley Masala Chai black tea box containing 50 tea bags",
  },
  {
    id: "tetley-ginger-zing-tea-bags",
    name: "Tetley Ginger Zing Flavoured Tea (50 Tea Bags)",
    categoryId: "tea-bags",
    categoryLabel: "Tea Bags",
    description:
      "Tetley Ginger Zing flavoured tea in a 50 tea bag pack, suited for quick single-serve ginger tea across office pantries, lounges, and guest hospitality trays.",
    image: "/images/products/tea-bags-tetley-ginger-zing.jpeg",
    imageAlt: "Tetley Ginger Zing flavoured tea box containing 50 tea bags",
  },

  // 09. Water Dispensers
  {
    id: "atlantis-prime-water-dispenser",
    name: "Atlantis Prime Hot, Normal & Cold Water Dispenser",
    categoryId: "water-dispensers",
    categoryLabel: "Water Dispensers",
    description:
      "Floor-standing Atlantis Prime water dispenser featuring dedicated hot, normal, and cold water taps for offices, reception lounges, institutions, and commercial spaces.",
    image: "/images/products/water-dispenser-atlantis-prime.jpeg",
    imageAlt:
      "Atlantis Prime white and blue floor-standing hot, normal, and cold water dispenser with three taps",
  },
  {
    id: "atlantis-signature-water-dispenser",
    name: "Atlantis Signature (The Art Series) Water Dispenser",
    categoryId: "water-dispensers",
    categoryLabel: "Water Dispensers",
    description:
      "Atlantis Signature Art Series floor-standing water dispenser with hot, normal, and cold taps suited for executive offices, hospitality lounges, and commercial spaces.",
    image: "/images/products/water-dispenser-atlantis-signature.jpeg",
    imageAlt:
      "Atlantis Signature The Art Series champagne gold floral floor-standing water dispenser with three taps",
  },
  {
    id: "atlantis-sky-water-dispenser",
    name: "Atlantis Sky Hot, Normal & Cold Water Dispenser",
    categoryId: "water-dispensers",
    categoryLabel: "Water Dispensers",
    description:
      "Floor-standing Atlantis Sky water dispenser equipped with three lever taps for hot, normal, and cold drinking water across workplaces, campuses, and commercial floors.",
    image: "/images/products/water-dispenser-atlantis-sky.jpeg",
    imageAlt:
      "Atlantis Sky white and blue floor-standing hot, normal, and cold water dispenser with three lever taps",
  },
  {
    id: "atlantis-blaque-water-dispenser",
    name: "Atlantis Blaque Hot, Normal & Cold Water Dispenser",
    categoryId: "water-dispensers",
    categoryLabel: "Water Dispensers",
    description:
      "Sleek black Atlantis Blaque floor-standing water dispenser providing convenient hot, normal, and cold water dispensing for corporate pantries and commercial establishments.",
    image: "/images/products/water-dispenser-atlantis-blaque.jpeg",
    imageAlt:
      "Atlantis Blaque black floor-standing hot, normal, and cold water dispenser with three push-button dispensers",
  },

  // 10. Clean and Hygiene Products
  {
    id: "domex-professional-toilet-cleaner-5l",
    name: "Domex Professional Disinfectant Toilet Bowl Cleaner (5L)",
    categoryId: "clean-and-hygiene-products",
    categoryLabel: "Clean and Hygiene Products",
    description:
      "Unilever Pro Domex Professional 5L disinfectant toilet bowl cleaner supplied in commercial bulk cans for office washrooms, hotels, restaurants, and institutional facilities.",
    image: "/images/products/hygiene-domex-professional-5l.jpeg",
    imageAlt:
      "Domex Professional Disinfectant Toilet Bowl Cleaner 5L bulk can by Unilever Pro",
  },
  {
    id: "lifebuoy-total-10-handwash",
    name: "Lifebuoy Total 10 Germ Protection Handwash (Bulk Can)",
    categoryId: "clean-and-hygiene-products",
    categoryLabel: "Clean and Hygiene Products",
    description:
      "Lifebuoy Total 10 germ protection liquid handwash supplied in bulk commercial refill cans for washrooms, pantries, dining areas, and visitor spaces.",
    image: "/images/products/hygiene-lifebuoy-total10-handwash-5l.jpeg",
    imageAlt:
      "Lifebuoy Total 10 Germ Protection Handwash commercial bulk refill can",
  },
  {
    id: "vim-professional-dishwashing-liquid-5l",
    name: "Vim Professional No Fragrance Hand Dishwashing Liquid (5L)",
    categoryId: "clean-and-hygiene-products",
    categoryLabel: "Clean and Hygiene Products",
    description:
      "Unilever Pro Vim Professional 5L no-fragrance hand dishwashing liquid in commercial bulk cans for pantry cup care, restaurant kitchens, and hospitality cleaning.",
    image: "/images/products/hygiene-vim-professional-dishwash-5l.jpeg",
    imageAlt:
      "Vim Professional No Fragrance Hand Dishwashing Liquid 5L bulk can by Unilever Pro",
  },

  // 11. Other Products
  {
    id: "wooden-coffee-stirrers",
    name: "Wooden Coffee Stirrers (Bulk Pack)",
    categoryId: "other-products",
    categoryLabel: "Other Products",
    description:
      "Single-use wooden beverage stirrers supplied in bulk packs for office pantries, vending machine stations, cafés, events, and hospitality counters.",
    image: "/images/products/other-wooden-coffee-stirrers.jpeg",
    imageAlt:
      "Bulk pack of disposable wooden coffee and tea stirrers for commercial beverage counters",
  },
  {
    id: "trust-sugar-sachets-5g",
    name: "Trust White & Demerara Brown Sugar Sachets (5g)",
    categoryId: "other-products",
    categoryLabel: "Other Products",
    description:
      "Hygienic 5g single-serve Trust Classic white and Demerara brown sugar sachets suited for hotel rooms, boardrooms, cafés, and self-service tea and coffee counters.",
    image: "/images/products/other-trust-sugar-sachets-5g.jpeg",
    imageAlt:
      "Trust Classic white and Demerara brown 5g sugar sachets by Simbhaoli Sugars",
  },
  {
    id: "parrys-white-label-sugar",
    name: "Parry's White Label Sugar",
    categoryId: "other-products",
    categoryLabel: "Other Products",
    description:
      "Parry's White Label sulphur-free process sugar supplied for daily tea and coffee preparation across corporate pantries, restaurants, hotels, and commercial kitchens.",
    image: "/images/products/other-parrys-white-label-sugar.jpeg",
    imageAlt:
      "Parry's White Label Sulphur Free Process refined sugar pack",
  },
  {
    id: "parrys-jaggery-powder",
    name: "Parry's Jaggery Powder",
    categoryId: "other-products",
    categoryLabel: "Other Products",
    description:
      "Convenient Parry's jaggery powder offering a natural sweetener option for filter coffee, tea, and everyday workplace and hospitality beverage counters.",
    image: "/images/products/other-parrys-jaggery-powder.jpeg",
    imageAlt:
      "Parry's Jaggery Powder pack for natural sweetening of tea and filter coffee",
  },
  {
    id: "horlicks-classic-malt",
    name: "Horlicks Classic Malt (Refill Pack)",
    categoryId: "other-products",
    categoryLabel: "Other Products",
    description:
      "Classic malted milk beverage refill pack supplied for office pantries, institutional dining areas, hospitality counters, and retail requirements.",
    image: "/images/products/other-horlicks-classic-malt.jpeg",
    imageAlt:
      "Horlicks Classic Malt Super Foods refill pack for commercial pantries and retail",
  },
  {
    id: "boost-malt-drink",
    name: "Boost Malt Based Food (Refill Pack)",
    categoryId: "other-products",
    categoryLabel: "Other Products",
    description:
      "Popular chocolate-flavoured malted beverage refill pack supplied for workplace pantries, educational institutions, hospitality service, and retail supply.",
    image: "/images/products/other-boost-malt-drink.jpeg",
    imageAlt:
      "Boost Malt Based Food chocolate malt beverage refill pack",
  },
] as const;

export const HOME_PRODUCT_CATEGORIES: readonly HomeCategoryCard[] = [
  {
    id: "machines",
    title: "Premix & Filter Coffee Machines",
    description:
      "Commercial Atlantis hot and cold premix vending machines alongside Unilever, TATA MyBistro, Gemini, and Pradeep filter coffee machines.",
    items: [
      "Premix Coffee Machine",
      "Filter Coffee Machine",
      "Atlantis, Unilever, TATA, Gemini & Pradeep",
    ],
    image: "/images/photos/vending-coffee-machine.jpg",
    imageAlt:
      "Representative Indian commercial multi-option coffee and tea premix vending machine for office and institutional counters",
    href: "/products?category=premix-coffee-machine",
  },
  {
    id: "coffee",
    title: "Premix, Instant, Filter Coffee & Beans",
    description:
      "Commercial coffee premixes, instant coffee blends, authentic South Indian filter coffee powders, and roasted whole coffee beans.",
    items: [
      "Premix Coffee Powder",
      "Instant Coffee",
      "Filter Coffee",
      "Coffee Beans",
    ],
    image: "/images/photos/product-filter-coffee-powder.jpg",
    imageAlt: "Filter coffee powder and roasted coffee beans",
    href: "/products?category=premix-coffee-powder",
  },
  {
    id: "tea",
    title: "Tea Mix Powder & Tea Bags",
    description:
      "Commercial masala, cardamom, and lemon tea premixes, hotel-blend tea powders, and single-serve tea bags.",
    items: [
      "Red Label & Taj Mahal",
      "Atlantis & Amazon Tea Premixes",
      "Lipton & Tetley Tea Bags",
    ],
    image: "/images/photos/product-assam-tea-powder.jpg",
    imageAlt: "Assam tea powder and freshly brewed tea",
    href: "/products?category=tea-mix-powder",
  },
  {
    id: "dispensers-hygiene-other",
    title: "Water Dispensers, Hygiene & Other Products",
    description:
      "Atlantis hot-normal-cold water dispensers, bulk commercial hygiene refills, and essential pantry accompaniments.",
    items: [
      "Atlantis Water Dispensers",
      "Domex, Lifebuoy & Vim 5L",
      "Sugar, Jaggery, Stirrers, Horlicks & Boost",
    ],
    image: "/images/photos/industry-corporate-office.jpg",
    imageAlt:
      "Commercial office pantry featuring a water dispenser and beverage vending station",
    href: "/products?category=water-dispensers",
  },
] as const;

export const VENDING_SOLUTIONS: readonly VendingSolutionItem[] = [
  {
    id: "tea-vending-machines",
    name: "Tea Vending Machines",
    eyebrow: "01 — Commercial Tea Dispensing",
    description:
      "Designed for establishments seeking quick, consistent hot tea dispensing across daily shifts and visitor lounges. Pair smoothly with our masala, cardamom, and lemon tea premix options for a versatile refreshment station.",
    pairingNote:
      "Pairs with Brooke Bond Red Label, Atlantis Kadak Chai, Amazon Vending Solutions, and Beverich Tea Mix Powders.",
    suitableFor: [
      "Corporate office pantries",
      "Educational campuses",
      "Commercial establishments",
      "Waiting lounges and reception bays",
    ],
    image: "/images/photos/vending-tea-machine.jpg",
    imageAlt:
      "Representative Indian commercial countertop stainless-steel tea premix vending machine with multi-selection buttons in an Indian office pantry",
  },
  {
    id: "coffee-vending-machines",
    name: "Coffee Vending Machines",
    eyebrow: "02 — Commercial Coffee Dispensing",
    description:
      "A practical solution for businesses looking to offer dependable hot and cold premix coffee with minimal counter clutter. Suitable for self-service workplace pantries as well as guest hospitality areas.",
    pairingNote:
      "Pairs with BRU, Atlantis Kadak Coffee, Amazon Vending Solutions, and Nescafé Premix Coffee Powders.",
    suitableFor: [
      "Corporate offices and studios",
      "Hotels and guest lounges",
      "Retail staff areas",
      "Commercial offices and clinics",
    ],
    image: "/images/photos/vending-coffee-machine.jpg",
    imageAlt:
      "Representative Indian commercial 4-selection coffee and tea premix vending machine with slotted stainless drip tray and paper cup dispenser",
  },
  {
    id: "filter-coffee-machines",
    name: "Filter Coffee Machines",
    eyebrow: "03 — Traditional Filter Coffee Brewing",
    description:
      "Crafted for hospitality venues and workplaces that value fresh-milk and traditional South Indian filter coffee character. Designed to complement our filter coffee range for consistent, aromatic service.",
    pairingNote:
      "Pairs with Bru Green Label Filter Coffee, Sree Krishna Filter Coffee, and commercial fresh-milk machines.",
    suitableFor: [
      "Restaurants and cafés",
      "Hotels and breakfast counters",
      "Corporate executive pantries",
      "Hospitality and dining setups",
    ],
    image: "/images/photos/vending-filter-coffee-machine-clean.jpg",
    imageAlt:
      "Representative Indian commercial stainless-steel South Indian filter coffee decoction and milk boiler machine with twin taps, traditional stainless filter, and brass davara tumblers",
  },
] as const;

export const INDUSTRIES: readonly IndustrySector[] = [
  {
    id: "corporate-offices",
    name: "Corporate Offices",
    tagline: "Workplace pantries, boardrooms, and daily refreshment counters",
    description:
      "Our premix coffee machines, Atlantis water dispensers, coffee and tea premix powders, Lipton and Tetley tea bags, pantry accompaniments, and commercial hygiene refills support organized, hassle-free refreshment and cleanliness across daily office operations.",
    relevantCategories: [
      { label: "Premix Coffee Machine", categoryId: "premix-coffee-machine" },
      { label: "Water Dispensers", categoryId: "water-dispensers" },
      { label: "Premix Coffee Powder", categoryId: "premix-coffee-powder" },
      { label: "Clean & Hygiene", categoryId: "clean-and-hygiene-products" },
    ],
    image: "/images/photos/industry-corporate-office.jpg",
    imageAlt:
      "Representative Indian corporate office pantry with floor-standing commercial tea and coffee premix vending machine and stainless steel hot and normal water dispenser",
  },
  {
    id: "hotels",
    name: "Hotels",
    tagline: "Breakfast lounges, guest rooms, and back-of-house housekeeping",
    description:
      "From commercial filter coffee machines, filter coffee powders, and hotel-blend tea for breakfast service to tea bags and sugar sachets for guest rooms and Domex, Lifebuoy, and Vim bulk refills for housekeeping, our categories align with daily hotel operations.",
    relevantCategories: [
      { label: "Filter Coffee Machine", categoryId: "filter-coffee-machine" },
      { label: "Filter Coffee", categoryId: "filter-coffee" },
      { label: "Tea Bags", categoryId: "tea-bags" },
      { label: "Clean & Hygiene", categoryId: "clean-and-hygiene-products" },
    ],
    image: "/images/photos/industry-hotels.jpg",
    imageAlt: "Boutique hotel morning lounge coffee and tea service station",
  },
  {
    id: "restaurants",
    name: "Restaurants",
    tagline: "Authentic filter coffee service, brisk tea, and kitchen hygiene",
    description:
      "Restaurants and cafés can combine our Bru Green Label and Sree Krishna filter coffee powders, hotel-blend tea, filter coffee machines, pantry sweeteners, and Vim and Domex commercial cleaning cans to support both beverage quality and clean workspaces.",
    relevantCategories: [
      { label: "Filter Coffee", categoryId: "filter-coffee" },
      { label: "Tea Mix Powder", categoryId: "tea-mix-powder" },
      { label: "Filter Coffee Machine", categoryId: "filter-coffee-machine" },
      { label: "Clean & Hygiene", categoryId: "clean-and-hygiene-products" },
    ],
    image: "/images/photos/industry-restaurants.jpg",
    imageAlt:
      "Representative South Indian hotel and restaurant filter coffee counter with commercial stainless-steel filter coffee boiler urn, traditional two-chamber stainless filter, and brass davara tumblers",
  },
  {
    id: "retail-businesses",
    name: "Retail Businesses",
    tagline: "Beverage staples for shelves and hygiene essentials for stores",
    description:
      "Retail stores and trading counters can source filter coffee, tea powders, tea bags, premix packs, sugar, jaggery, and popular malted beverages like Boost and Horlicks alongside bulk cleaning refills for store upkeep.",
    relevantCategories: [
      { label: "Filter Coffee", categoryId: "filter-coffee" },
      { label: "Tea Mix Powder", categoryId: "tea-mix-powder" },
      { label: "Tea Bags", categoryId: "tea-bags" },
      { label: "Other Products", categoryId: "other-products" },
    ],
    image: "/images/photos/about-coffee-craft.jpg",
    imageAlt: "Assorted filter coffee powder, roasted beans, and Assam tea in ceramic bowls",
  },
  {
    id: "educational-institutions",
    name: "Educational Institutions",
    tagline: "Faculty rooms, canteens, and campus facility upkeep",
    description:
      "Schools, colleges, and training institutes can streamline faculty and canteen refreshment counters with premix beverage machines, Atlantis water dispensers, tea and coffee premixes, Boost and Horlicks, and bulk commercial hygiene supplies.",
    relevantCategories: [
      { label: "Water Dispensers", categoryId: "water-dispensers" },
      { label: "Premix Coffee Machine", categoryId: "premix-coffee-machine" },
      { label: "Tea Mix Powder", categoryId: "tea-mix-powder" },
      { label: "Clean & Hygiene", categoryId: "clean-and-hygiene-products" },
    ],
    image: "/images/photos/vending-coffee-machine.jpg",
    imageAlt:
      "Representative Indian commercial 4-option tea and coffee premix vending machine suited for college cafeterias and institutional pantries",
  },
  {
    id: "commercial-establishments",
    name: "Commercial Establishments",
    tagline: "Showrooms, clinics, reception lounges, and business facilities",
    description:
      "Showrooms, service centers, and commercial facilities can create welcoming visitor refreshment bays with water dispensers, vending machines, tea bags, and stirrers while maintaining clean common areas through one consolidated supplier.",
    relevantCategories: [
      { label: "Water Dispensers", categoryId: "water-dispensers" },
      { label: "Premix Coffee Machine", categoryId: "premix-coffee-machine" },
      { label: "Other Products", categoryId: "other-products" },
      { label: "Clean & Hygiene", categoryId: "clean-and-hygiene-products" },
    ],
    image: "/images/photos/vending-tea-machine.jpg",
    imageAlt:
      "Representative Indian commercial stainless-steel countertop tea premix vending machine for commercial establishments and reception pantries",
  },
] as const;

export const ENQUIRY_PRODUCT_OPTIONS: readonly string[] = [
  "General Business Enquiry",
  "Premix Coffee Machine",
  "Filter Coffee Machine",
  "Premix Coffee Powder",
  "Instant Coffee",
  "Filter Coffee",
  "Coffee Beans",
  "Tea Mix Powder",
  "Tea Bags",
  "Water Dispensers",
  "Clean and Hygiene Products",
  "Other Products (Sugar, Jaggery, Stirrers, Horlicks & Boost)",
] as const;
