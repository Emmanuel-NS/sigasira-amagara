export interface ProductCategory {
  id: string;
  title: string;
  tagline: string;
  focus: string;
  pickupWindow: string;
}

export type StockStatus = "Available" | "Low Stock" | "Pre-order";

export interface Product {
  id: string;
  name: string;
  categoryId: string;
  summary: string;
  packaging: string;
  ingredients: string[];
  benefits: string[];
  priceRwf: number;
  whatsappNumber: string;
  leadTime: string;
  shelfLife: string;
  status: StockStatus;
  origin: string;
  image: string;
}

export const initialCategories: ProductCategory[] = [
  {
    id: "bakery",
    title: "Bakery & Snacks",
    tagline: "Millet, chia, and sorghum energy staples",
    focus: "Fuel morning markets and athlete programs.",
    pickupWindow: "Baked nightly, pickup from 6am"
  },
  {
    id: "soy",
    title: "Soybean Pantry",
    tagline: "Protein-rich tofu, yogurt, and spreads",
    focus: "Support diabetes-friendly meal planning.",
    pickupWindow: "Fresh batches Tue/Thu/Sat"
  },
  {
    id: "skin",
    title: "Skin & Body",
    tagline: "Botanical balms inspired by East Africa",
    focus: "Dermatologist-tested for sensitive skin.",
    pickupWindow: "Lab-filled every Friday"
  },
  {
    id: "herbal",
    title: "Herbal Hydration",
    tagline: "Loose-leaf adaptogenic teas",
    focus: "Relaxation kits for clinics and spas.",
    pickupWindow: "Sun-dried weekly"
  },
  {
    id: "juices",
    title: "Cold-pressed Juices",
    tagline: "Seasonal fruit blends with zero sugar",
    focus: "Corporate wellness coolers and events.",
    pickupWindow: "Pressed daily before noon"
  },
  {
    id: "kits",
    title: "Wellness Kits",
    tagline: "Combination boxes for retreats",
    focus: "Perfect for studios and corporate gifting.",
    pickupWindow: "Requires 48h notice"
  }
];

const whatsapp = "+250784263916";

export const initialProducts: Product[] = [
  {
    id: "prd-bakery-001",
    name: "Amagara Energy Loaf",
    categoryId: "bakery",
    summary: "Millet, amaranth, chia, and raw honey baked low-and-slow for stamina.",
    packaging: "500g recyclable pouch",
    ingredients: ["Millet", "Chia", "Honey", "Sea salt"],
    benefits: ["High fiber", "Low glycemic", "Kid-friendly"],
    priceRwf: 5200,
    whatsappNumber: whatsapp,
    leadTime: "Same day for Kigali",
    shelfLife: "4 days ambient",
    status: "Available",
    origin: "Kigali artisan bakery",
    image: "/assets/bread.svg"
  },
  {
    id: "prd-soy-004",
    name: "Protein Boost Tofu",
    categoryId: "soy",
    summary: "Cold-pressed tofu cubes lightly smoked for grills, soups, and salads.",
    packaging: "400g vacuum pack",
    ingredients: ["Non-GMO soybeans", "Spring water", "Sea salt"],
    benefits: ["22g protein", "Fermented enzymes", "Meal prep ready"],
    priceRwf: 7800,
    whatsappNumber: whatsapp,
    leadTime: "24h for Kigali, 48h upcountry",
    shelfLife: "6 days chilled",
    status: "Available",
    origin: "Nyagatare soy cluster",
    image: "/assets/tofu.svg"
  },
  {
    id: "prd-skin-201",
    name: "Radiant Glow Serum",
    categoryId: "skin",
    summary: "Moringa, marula, and baobab oil serum for barrier repair.",
    packaging: "50ml glass dropper",
    ingredients: ["Moringa oil", "Marula", "Baobab", "Vitamin E"],
    benefits: ["Non-comedogenic", "Fragrance-free", "Clinically vetted"],
    priceRwf: 28500,
    whatsappNumber: whatsapp,
    leadTime: "2 days",
    shelfLife: "12 months",
    status: "Low Stock",
    origin: "Gisozi formulation lab",
    image: "/assets/serum.svg"
  },
  {
    id: "prd-herbal-115",
    name: "Immunity Shield Infusion",
    categoryId: "herbal",
    summary: "Ginger, lemongrass, hibiscus, and rosella petals for calming evenings.",
    packaging: "18 sachets reusable tin",
    ingredients: ["Ginger", "Lemongrass", "Hibiscus", "Rosella"],
    benefits: ["Vitamin C", "Digestive support", "Great iced or hot"],
    priceRwf: 8700,
    whatsappNumber: whatsapp,
    leadTime: "Same day pickup",
    shelfLife: "8 months",
    status: "Available",
    origin: "Musanze herb garden",
    image: "/assets/tea.svg"
  },
  {
    id: "prd-juice-310",
    name: "Sunrise Booster",
    categoryId: "juices",
    summary: "Carrot, mango, turmeric, and lime bottled cold-pressed.",
    packaging: "350ml glass bottle",
    ingredients: ["Carrot", "Mango", "Turmeric", "Lime"],
    benefits: ["Anti-inflammatory", "Hydration", "Breakfast pairing"],
    priceRwf: 4300,
    whatsappNumber: whatsapp,
    leadTime: "Pre-order by 7pm, delivery 9am",
    shelfLife: "48h chilled",
    status: "Available",
    origin: "Bugesera fruit network",
    image: "/assets/juice.svg"
  },
  {
    id: "prd-kits-014",
    name: "Wellness Starter Pack",
    categoryId: "kits",
    summary: "Weekend reset bundle with teas, soy bites, and a coaching call.",
    packaging: "Reusable bamboo box",
    ingredients: ["Detox tea", "Soy bites", "Skin balm sample"],
    benefits: ["Gifting ready", "Includes guide", "Coach hotline"],
    priceRwf: 48500,
    whatsappNumber: whatsapp,
    leadTime: "48h",
    shelfLife: "Varies per item",
    status: "Pre-order",
    origin: "Kigali flagship studio",
    image: "/assets/wellness-kit.svg"
  }
];
