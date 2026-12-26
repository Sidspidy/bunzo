import type { Product } from './catalog';

export type GrocerySectionId =
  | 'fresh-produce'
  | 'meat-frozen'
  | 'bakery'
  | 'grocery-essentials';

export interface GroceryFixture {
  id: GrocerySectionId;
  title: string;
  fixtureType: string;
  fixtureCode: string;
  subtitle: string;
  description: string;
  accent: 'green' | 'red' | 'orange' | 'amber';
  image: string;
  /** Position on the interactive shop floorplan (percentages) */
  hotspot: { x: number; y: number };
  subLabels: string[];
}

export interface GroceryProduct extends Product {
  sectionId: GrocerySectionId;
  fixtureSlot: string;
  unit: string;
  pricePerUnitLabel: string;
  stockCount: number;
  availability: 'in-stock' | 'low-stock' | 'out-of-stock';
  origin: string;
  storageTip: string;
  tags: string[];
}

export const GROCERY_FIXTURES: GroceryFixture[] = [
  {
    id: 'fresh-produce',
    title: 'Fresh Produce',
    fixtureType: 'Wooden Open Baskets',
    fixtureCode: 'Baskets A1–A4',
    subtitle: 'Farm vegetables, bright fruits & garden herbs',
    description:
      'Hand-packed every morning in breathable cedar baskets — vine tomatoes, crisp greens, creamy avocados, citrus and fragrant herbs.',
    accent: 'green',
    image:
      'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1100&q=85',
    hotspot: { x: 24, y: 38 },
    subLabels: ['Heirloom Tomatoes', 'Avocados', 'Leafy Greens', 'Fresh Herbs'],
  },
  {
    id: 'meat-frozen',
    title: 'Meat & Frozen Foods',
    fixtureType: 'Glass-Door Freezer',
    fixtureCode: 'Freezer Unit B',
    subtitle: 'Chilled cuts, wild seafood & frozen staples',
    description:
      'A sleek, compact glass-door freezer stocked with free-range chicken, grass-fed burger patties, wild salmon fillets and frozen berries.',
    accent: 'red',
    image:
      'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=1100&q=85',
    hotspot: { x: 74, y: 32 },
    subLabels: ['Grass-Fed Beef', 'Free-Range Chicken', 'Wild Salmon', 'Frozen Berries'],
  },
  {
    id: 'bakery',
    title: 'Bakery',
    fixtureType: 'Wooden Bread Racks',
    fixtureCode: 'Bakery Rack C',
    subtitle: 'Burger buns, sandwich bread & croissants',
    description:
      'Small-batch golden sesame brioche buns, crusty sourdough loaves, soft sandwich bread and flaky butter croissants warmed every morning.',
    accent: 'orange',
    image:
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1100&q=85',
    hotspot: { x: 28, y: 74 },
    subLabels: ['Brioche Buns', 'Sourdough', 'Croissants', 'Sandwich Bread'],
  },
  {
    id: 'grocery-essentials',
    title: 'Grocery Essentials',
    fixtureType: 'Wall Shelves & Racks',
    fixtureCode: 'Shelves D1–D4',
    subtitle: 'Sauces, cheese, flour, pasta, spices & oils',
    description:
      'Tidy wooden wall shelves lined with cold-pressed olive oil, house burger sauces, aged cheeses, bronze-cut pasta and aromatic pantry spices.',
    accent: 'amber',
    image:
      'https://images.unsplash.com/photo-1534723452862-4c874018d66d?auto=format&fit=crop&w=1100&q=85',
    hotspot: { x: 72, y: 72 },
    subLabels: ['Olive Oils', 'Sauces', 'Pasta & Flour', 'Cheeses & Spices'],
  },
];

export const GROCERY_PRODUCTS: GroceryProduct[] = [
  // A. FRESH PRODUCE (Wooden Baskets)
  {
    id: 'heirloom-tomato-basket',
    name: 'Heirloom Vine Tomatoes',
    domain: 'grocery',
    category: 'Fresh Produce',
    sectionId: 'fresh-produce',
    fixtureSlot: 'Basket A1',
    shortDescription: 'Sweet sun-ripened vine tomatoes picked daily from local partner farms.',
    price: 4.2,
    rating: 4.9,
    reviewCount: 84,
    image:
      'https://images.unsplash.com/photo-1546470427-e26264be0b11?auto=format&fit=crop&w=900&q=85',
    badge: 'Fresh Today',
    unit: '500g basket',
    pricePerUnitLabel: '$8.40 / kg',
    stockCount: 22,
    availability: 'in-stock',
    origin: 'Oakridge Family Farm (18 mi)',
    storageTip: 'Store stem-side up at cool room temperature for peak sweetness.',
    tags: ['Organic', 'Local', 'Produce'],
  },
  {
    id: 'hass-avocados-pair',
    name: 'Creamy Hass Avocados',
    domain: 'grocery',
    category: 'Fresh Produce',
    sectionId: 'fresh-produce',
    fixtureSlot: 'Basket A2',
    shortDescription: 'Hand-checked ripe and ready-to-slice avocados with rich buttery texture.',
    price: 3.9,
    rating: 4.8,
    reviewCount: 96,
    image:
      'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=900&q=85',
    badge: 'Ripe Now',
    unit: 'Pack of 2',
    pricePerUnitLabel: '$1.95 / each',
    stockCount: 15,
    availability: 'in-stock',
    origin: 'Sunny Valley Growers',
    storageTip: 'Refrigerate once gently soft to keep fresh for 3 more days.',
    tags: ['Fresh', 'Produce'],
  },
  {
    id: 'garden-basil-bunch',
    name: 'Sweet Garden Basil Bunch',
    domain: 'grocery',
    category: 'Fresh Produce',
    sectionId: 'fresh-produce',
    fixtureSlot: 'Basket A3',
    shortDescription: 'Fragrant greenhouse-grown Genovese basil with lush tender leaves.',
    price: 2.5,
    rating: 4.9,
    reviewCount: 52,
    image:
      'https://images.unsplash.com/photo-1618375569909-3c8616cf7733?auto=format&fit=crop&w=900&q=85',
    unit: '60g bunch',
    pricePerUnitLabel: '$4.16 / 100g',
    stockCount: 8,
    availability: 'low-stock',
    origin: 'Greenhouse 4, Ember District',
    storageTip: 'Keep stems trimmed in a small jar of cool water on the counter.',
    tags: ['Herb', 'Local'],
  },
  {
    id: 'rainbow-bell-peppers',
    name: 'Crisp Bell Pepper Trio',
    domain: 'grocery',
    category: 'Fresh Produce',
    sectionId: 'fresh-produce',
    fixtureSlot: 'Basket A4',
    shortDescription: 'Sweet red, amber and yellow peppers ideal for grilling, roasting or crunching raw.',
    price: 4.6,
    rating: 4.7,
    reviewCount: 41,
    image:
      'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=900&q=85',
    unit: 'Pack of 3',
    pricePerUnitLabel: '$1.53 / each',
    stockCount: 19,
    availability: 'in-stock',
    origin: 'Meadow Creek Farms',
    storageTip: 'Store dry in the crisper drawer for up to 1 week.',
    tags: ['Organic', 'Produce'],
  },

  // B. MEAT & FROZEN FOODS (Glass-Door Freezer)
  {
    id: 'wild-salmon-fillets',
    name: 'Frozen Wild Salmon Fillets',
    domain: 'grocery',
    category: 'Meat & Frozen',
    sectionId: 'meat-frozen',
    fixtureSlot: 'Freezer Shelf 1',
    shortDescription: 'Flash-frozen center-cut fillets locked at peak freshness with rich flaky texture.',
    price: 14.9,
    rating: 4.8,
    reviewCount: 54,
    image:
      'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=85',
    badge: 'Wild Caught',
    unit: '400g pack',
    pricePerUnitLabel: '$37.25 / kg',
    stockCount: 11,
    availability: 'in-stock',
    origin: 'North Pacific Cold Waters',
    storageTip: 'Keep frozen at -18°C. Thaw overnight in the refrigerator before cooking.',
    tags: ['Seafood', 'Frozen'],
  },
  {
    id: 'smash-beef-patties-pack',
    name: 'Grass-Fed Smash Patties',
    domain: 'grocery',
    category: 'Meat & Frozen',
    sectionId: 'meat-frozen',
    fixtureSlot: 'Freezer Shelf 2',
    shortDescription: 'The exact coarse-ground beef blend used in Bunzo Restaurant — ready for your skillet.',
    price: 12.5,
    rating: 4.9,
    reviewCount: 138,
    image:
      'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=900&q=85',
    badge: 'Kitchen Blend',
    unit: '4 patties (480g)',
    pricePerUnitLabel: '$3.13 / patty',
    stockCount: 6,
    availability: 'low-stock',
    origin: 'Pasture & Hearth Co-op',
    storageTip: 'Keep chilled or frozen. Smash straight on a screaming-hot cast iron pan.',
    tags: ['Meat', 'Signature'],
  },
  {
    id: 'free-range-chicken-breast',
    name: 'Free-Range Chicken Fillets',
    domain: 'grocery',
    category: 'Meat & Frozen',
    sectionId: 'meat-frozen',
    fixtureSlot: 'Freezer Shelf 3',
    shortDescription: 'Tender, air-chilled boneless chicken breasts portioned and flash-frozen individually.',
    price: 9.8,
    rating: 4.8,
    reviewCount: 73,
    image:
      'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=900&q=85',
    unit: '500g pack',
    pricePerUnitLabel: '$19.60 / kg',
    stockCount: 16,
    availability: 'in-stock',
    origin: 'Heritage Poultry Farm',
    storageTip: 'Store frozen until ready to marinate, grill or bake.',
    tags: ['Chicken', 'Frozen'],
  },
  {
    id: 'frozen-mixed-berries',
    name: 'Orchard Mixed Berries',
    domain: 'grocery',
    category: 'Meat & Frozen',
    sectionId: 'meat-frozen',
    fixtureSlot: 'Freezer Drawer 4',
    shortDescription: 'Sweet blackberries, blueberries and raspberries frozen straight after harvest.',
    price: 5.4,
    rating: 4.9,
    reviewCount: 61,
    image:
      'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?auto=format&fit=crop&w=900&q=85',
    unit: '450g pouch',
    pricePerUnitLabel: '$12.00 / kg',
    stockCount: 24,
    availability: 'in-stock',
    origin: 'Pine Ridge Orchards',
    storageTip: 'Reseal pouch tightly in the freezer for smoothies & warm crumbles.',
    tags: ['Frozen', 'Fruit'],
  },

  // C. BAKERY (Wooden Bread Racks)
  {
    id: 'sesame-brioche-buns',
    name: 'Artisan Sesame Brioche Buns',
    domain: 'grocery',
    category: 'Bakery',
    sectionId: 'bakery',
    fixtureSlot: 'Rack C1',
    shortDescription: 'Pillowy golden burger buns brushed with butter and toasted white sesame seeds.',
    price: 4.8,
    rating: 4.9,
    reviewCount: 112,
    image:
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85',
    badge: 'Warm Rack',
    unit: 'Pack of 4',
    pricePerUnitLabel: '$1.20 / bun',
    stockCount: 14,
    availability: 'in-stock',
    origin: 'Bunzo Morning Bakehouse',
    storageTip: 'Enjoy fresh within 3 days or lightly toast cut-side down in butter.',
    tags: ['Bakery', 'Signature'],
  },
  {
    id: 'country-sourdough-loaf',
    name: 'Country Crust Sourdough',
    domain: 'grocery',
    category: 'Bakery',
    sectionId: 'bakery',
    fixtureSlot: 'Rack C2',
    shortDescription: '48-hour naturally fermented loaf with blistered golden crust and airy tangy crumb.',
    price: 6.2,
    rating: 4.9,
    reviewCount: 89,
    image:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85',
    badge: 'Fresh Baked',
    unit: '650g loaf',
    pricePerUnitLabel: '$9.54 / kg',
    stockCount: 7,
    availability: 'low-stock',
    origin: 'Bunzo Morning Bakehouse',
    storageTip: 'Keep wrapped in a linen bread bag to preserve the crackling crust.',
    tags: ['Bakery', 'Sourdough'],
  },
  {
    id: 'butter-croissants-box',
    name: 'Flaky Butter Croissants',
    domain: 'grocery',
    category: 'Bakery',
    sectionId: 'bakery',
    fixtureSlot: 'Rack C3',
    shortDescription: 'Hand-laminated cultured butter croissants baked crisp and honeycombed inside.',
    price: 5.9,
    rating: 4.8,
    reviewCount: 104,
    image:
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85',
    unit: 'Box of 2',
    pricePerUnitLabel: '$2.95 / each',
    stockCount: 12,
    availability: 'in-stock',
    origin: 'Bunzo Morning Bakehouse',
    storageTip: 'Warm for 3 minutes at 180°C for bakery-fresh flakiness.',
    tags: ['Bakery', 'Pastry'],
  },
  {
    id: 'soft-sandwich-bread',
    name: 'Honey Oat Sandwich Loaf',
    domain: 'grocery',
    category: 'Bakery',
    sectionId: 'bakery',
    fixtureSlot: 'Rack C4',
    shortDescription: 'Thick-sliced everyday sandwich loaf sweetened lightly with wildflower honey.',
    price: 4.4,
    rating: 4.7,
    reviewCount: 64,
    image:
      'https://images.unsplash.com/photo-1598373182133-52452f7691ef?auto=format&fit=crop&w=900&q=85',
    unit: '550g sliced loaf',
    pricePerUnitLabel: '$8.00 / kg',
    stockCount: 18,
    availability: 'in-stock',
    origin: 'Bunzo Morning Bakehouse',
    storageTip: 'Store cool and sealed in its recyclable paper sleeve.',
    tags: ['Bakery', 'Everyday'],
  },

  // D. GROCERY ESSENTIALS (Wall Shelves)
  {
    id: 'extra-virgin-olive-oil',
    name: 'Cold-Pressed Olive Oil',
    domain: 'grocery',
    category: 'Grocery Essentials',
    sectionId: 'grocery-essentials',
    fixtureSlot: 'Shelf D1',
    shortDescription: 'Single-estate peppery extra virgin olive oil for roasting, salads and dipping warm bread.',
    price: 11.5,
    rating: 4.8,
    reviewCount: 67,
    image:
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=900&q=85',
    badge: 'Pantry Pick',
    unit: '500ml glass bottle',
    pricePerUnitLabel: '$2.30 / 100ml',
    stockCount: 17,
    availability: 'in-stock',
    origin: 'Solis Grove Estate',
    storageTip: 'Keep tightly capped in a cool cupboard away from direct sunlight.',
    tags: ['Oils', 'Pantry'],
  },
  {
    id: 'bunzo-ember-sauce-bottle',
    name: 'Bunzo Ember Sauce Bottle',
    domain: 'grocery',
    category: 'Grocery Essentials',
    sectionId: 'grocery-essentials',
    fixtureSlot: 'Shelf D2',
    shortDescription: 'Our famous smoky roasted-pepper & sweet garlic burger sauce bottled for home kitchens.',
    price: 6.5,
    rating: 5.0,
    reviewCount: 159,
    image:
      'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&w=900&q=85',
    badge: 'House Bottled',
    unit: '280ml bottle',
    pricePerUnitLabel: '$2.32 / 100ml',
    stockCount: 9,
    availability: 'low-stock',
    origin: 'Bunzo Kitchen Small-Batch',
    storageTip: 'Refrigerate after opening and shake well before drizzling.',
    tags: ['Sauces', 'Signature'],
  },
  {
    id: 'aged-cheddar-block',
    name: 'Farmhouse Aged Cheddar',
    domain: 'grocery',
    category: 'Grocery Essentials',
    sectionId: 'grocery-essentials',
    fixtureSlot: 'Shelf D3',
    shortDescription: '12-month cave-aged sharp cheddar with crystalline bite and effortless melt.',
    price: 7.2,
    rating: 4.9,
    reviewCount: 77,
    image:
      'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=900&q=85',
    unit: '250g wedge',
    pricePerUnitLabel: '$28.80 / kg',
    stockCount: 13,
    availability: 'in-stock',
    origin: 'Cloverfield Creamery',
    storageTip: 'Wrap in parchment inside a container to keep moist and flavorful.',
    tags: ['Cheese', 'Dairy'],
  },
  {
    id: 'bronze-cut-rigatoni',
    name: 'Bronze-Cut Artisan Rigatoni',
    domain: 'grocery',
    category: 'Grocery Essentials',
    sectionId: 'grocery-essentials',
    fixtureSlot: 'Shelf D4',
    shortDescription: 'Slow-dried durum wheat pasta with ridged bronze-die texture that hugs every sauce.',
    price: 4.1,
    rating: 4.8,
    reviewCount: 48,
    image:
      'https://images.unsplash.com/photo-1551462147-ff29053bfc14?auto=format&fit=crop&w=900&q=85',
    unit: '500g box',
    pricePerUnitLabel: '$8.20 / kg',
    stockCount: 28,
    availability: 'in-stock',
    origin: 'Molino Del Sole',
    storageTip: 'Store dry in a cool pantry. Boil 10 minutes for perfect al dente.',
    tags: ['Pasta', 'Pantry'],
  },
];

export function getGroceryProductById(id: string): GroceryProduct | undefined {
  return GROCERY_PRODUCTS.find((p) => p.id === id);
}

export function getGroceryFixtureById(id: GrocerySectionId): GroceryFixture | undefined {
  return GROCERY_FIXTURES.find((f) => f.id === id);
}
