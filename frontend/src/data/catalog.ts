export type ProductDomain = 'restaurant' | 'grocery';
export type PopularCategory = 'all' | 'burgers' | 'pizzas' | 'fries' | 'drinks';

export interface Product {
  id: string;
  name: string;
  domain: ProductDomain;
  category: string;
  popularFilter?: Exclude<PopularCategory, 'all'>;
  shortDescription: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  badge?: string;
  unit?: string;
  prepTime?: string;
  isPopular?: boolean;
}

export interface MarketSection {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  fixtureLabel: string;
  itemCount: number;
  accent: 'green' | 'orange' | 'red' | 'amber';
  image: string;
  highlights: string[];
  route: string;
}

export interface BurgerLayer {
  id: string;
  name: string;
  category: string;
  note: string;
  price: number;
  defaultIncluded: boolean;
  color: string;
  heightClass: string;
  shape: 'crown-bun' | 'sauce' | 'lettuce' | 'tomato' | 'cheese' | 'patty' | 'onions' | 'bottom-bun';
}

export const HERO_MEDIA = {
  mascotLogo: '/assets/bunzo-logo.png',
  basketCutout: '/assets/bunzo-basket.png',
  heroBurgerCutout: '/assets/hero-burger.png',
  floatingFriesCutout: '/assets/float-fries.png',
  floatingShakeCutout: '/assets/float-shake.png',
  burgerExplodedCutout: '/assets/burger-exploded.png',
  heroBurger:
    'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=85',
  floatingPizza:
    'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80',
  floatingFries:
    'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80',
  restaurantWorld:
    'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1400&q=85',
  groceryWorld:
    'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1400&q=85',
  brandKitchen:
    'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=85',
};

export const POPULAR_PRODUCTS: Product[] = [
  {
    id: 'double-smash-royal',
    name: 'Double Smash Royal',
    domain: 'restaurant',
    category: 'Burgers',
    popularFilter: 'burgers',
    shortDescription:
      'Two crispy-edged beef patties, double aged cheddar, pickled shallots & signature Bunzo ember sauce.',
    price: 12.9,
    originalPrice: 14.5,
    rating: 4.9,
    reviewCount: 342,
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85',
    badge: 'Bestseller',
    prepTime: '12 min',
    isPopular: true,
  },
  {
    id: 'smoky-pepperoni-artisan',
    name: 'Wood-Fired Pepperoni',
    domain: 'restaurant',
    category: 'Pizzas',
    popularFilter: 'pizzas',
    shortDescription:
      '48-hour sourdough crust, blistered mozzarella, cup-and-char pepperoni & hot honey basil drizzle.',
    price: 16.5,
    rating: 4.8,
    reviewCount: 218,
    image:
      'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=900&q=85',
    badge: 'Chef Pick',
    prepTime: '16 min',
    isPopular: true,
  },
  {
    id: 'loaded-ember-fries',
    name: 'Crispy Loaded Ember Fries',
    domain: 'restaurant',
    category: 'French Fries',
    popularFilter: 'fries',
    shortDescription:
      'Double-fried Yukon potatoes tossed in smoked paprika salt with warm cheddar melt & herb aioli.',
    price: 7.4,
    rating: 4.9,
    reviewCount: 189,
    image:
      'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85',
    badge: 'Hot & Crisp',
    prepTime: '8 min',
    isPopular: true,
  },
  {
    id: 'blood-orange-cooler',
    name: 'Blood Orange Fizz Cooler',
    domain: 'restaurant',
    category: 'Drinks',
    popularFilter: 'drinks',
    shortDescription:
      'Pressed Sicilian blood orange, chilled botanical soda, crushed ice & fresh garden mint sprig.',
    price: 4.9,
    rating: 4.7,
    reviewCount: 126,
    image:
      'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=85',
    prepTime: '3 min',
    isPopular: true,
  },
  {
    id: 'truffle-mushroom-burger',
    name: 'Truffle Melt Burger',
    domain: 'restaurant',
    category: 'Burgers',
    popularFilter: 'burgers',
    shortDescription:
      'Roasted cremini mushrooms, Swiss cheese, caramelized garlic aioli & seared prime patty on brioche.',
    price: 14.2,
    rating: 4.8,
    reviewCount: 164,
    image:
      'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=900&q=85',
    prepTime: '14 min',
    isPopular: true,
  },
  {
    id: 'margherita-basil-pie',
    name: 'Classic Margherita Pie',
    domain: 'restaurant',
    category: 'Pizzas',
    popularFilter: 'pizzas',
    shortDescription:
      'San Marzano tomato crush, fresh buffalo mozzarella, extra-virgin olive oil & sweet basil leaves.',
    price: 14.9,
    rating: 4.9,
    reviewCount: 274,
    image:
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=85',
    prepTime: '15 min',
    isPopular: true,
  },
  {
    id: 'sweet-potato-crunch-fries',
    name: 'Sweet Potato Crunch',
    domain: 'restaurant',
    category: 'French Fries',
    popularFilter: 'fries',
    shortDescription:
      'Golden hand-cut sweet potato fries finished with flaky sea salt & smoky chipotle lime dip.',
    price: 6.9,
    rating: 4.8,
    reviewCount: 142,
    image:
      'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=900&q=85',
    prepTime: '8 min',
    isPopular: true,
  },
  {
    id: 'salted-caramel-shake',
    name: 'Toasted Brioche Shake',
    domain: 'restaurant',
    category: 'Drinks',
    popularFilter: 'drinks',
    shortDescription:
      'Velvety vanilla bean custard spun thick with warm salted caramel & toasted crumbles.',
    price: 5.9,
    rating: 4.9,
    reviewCount: 198,
    image:
      'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=85',
    badge: 'Fan Fav',
    prepTime: '4 min',
    isPopular: true,
  },
];

export const GROCERY_PREVIEW_ITEMS: Product[] = [
  {
    id: 'heirloom-tomato-basket',
    name: 'Heirloom Vine Tomatoes',
    domain: 'grocery',
    category: 'Fresh Produce',
    shortDescription: 'Sweet sun-ripened basket picked daily from local partner farms.',
    price: 4.2,
    rating: 4.9,
    reviewCount: 84,
    image:
      'https://images.unsplash.com/photo-1546470427-e26264be0b11?auto=format&fit=crop&w=800&q=85',
    unit: '500g basket',
    badge: 'Fresh Today',
  },
  {
    id: 'sesame-brioche-buns',
    name: 'Artisan Brioche Buns',
    domain: 'grocery',
    category: 'Bakery',
    shortDescription: 'Pillowy golden burger buns baked in small batches every morning.',
    price: 4.8,
    rating: 4.9,
    reviewCount: 112,
    image:
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=85',
    unit: 'Pack of 4',
    badge: 'Warm Rack',
  },
  {
    id: 'extra-virgin-olive-oil',
    name: 'Cold-Pressed Olive Oil',
    domain: 'grocery',
    category: 'Grocery Essentials',
    shortDescription: 'Single-estate peppery extra virgin olive oil for roasting & dipping.',
    price: 11.5,
    rating: 4.8,
    reviewCount: 67,
    image:
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=85',
    unit: '500ml bottle',
  },
  {
    id: 'wild-salmon-fillets',
    name: 'Frozen Wild Salmon',
    domain: 'grocery',
    category: 'Meat & Frozen',
    shortDescription: 'Flash-frozen center-cut fillets locked at peak freshness.',
    price: 14.9,
    rating: 4.8,
    reviewCount: 54,
    image:
      'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=85',
    unit: '400g pack',
  },
];

export const SEARCHABLE_CATALOG: Product[] = [
  ...POPULAR_PRODUCTS,
  ...GROCERY_PREVIEW_ITEMS,
];

export const MARKET_SECTIONS: MarketSection[] = [
  {
    id: 'fresh-produce',
    eyebrow: 'Wooden Baskets',
    title: 'Fresh Produce',
    description:
      'Crisp leafy greens, vine-ripened tomatoes, seasonal fruits & fragrant garden herbs arranged in open cedar baskets.',
    fixtureLabel: 'Baskets A1–A4',
    itemCount: 24,
    accent: 'green',
    image:
      'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=85',
    highlights: ['Organic Tomatoes', 'Avocados', 'Fresh Basil'],
    route: '/grocery?section=fresh-produce',
  },
  {
    id: 'meat-frozen',
    eyebrow: 'Glass-Door Freezer',
    title: 'Meat & Frozen',
    description:
      'Neatly chilled free-range chicken cuts, grass-fed burger patties, wild seafood & ready-to-bake frozen favourites.',
    fixtureLabel: 'Freezer Unit B',
    itemCount: 16,
    accent: 'red',
    image:
      'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=1000&q=85',
    highlights: ['Prime Beef', 'Chicken Breast', 'Wild Salmon'],
    route: '/grocery?section=meat-frozen',
  },
  {
    id: 'bakery',
    eyebrow: 'Warm Bread Racks',
    title: 'Bakery',
    description:
      'Golden toasted sesame burger buns, flaky butter croissants, crusty sourdough loaves & soft sandwich bread.',
    fixtureLabel: 'Bakery Rack C',
    itemCount: 14,
    accent: 'orange',
    image:
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=85',
    highlights: ['Brioche Buns', 'Croissants', 'Sourdough'],
    route: '/grocery?section=bakery',
  },
  {
    id: 'grocery-essentials',
    eyebrow: 'Wall Shelves',
    title: 'Grocery Essentials',
    description:
      'Curated pantry staples — small-batch sauces, aged cheeses, cold-pressed oils, bronze-cut pasta & warm spices.',
    fixtureLabel: 'Shelves D1–D3',
    itemCount: 32,
    accent: 'amber',
    image:
      'https://images.unsplash.com/photo-1534723452862-4c874018d66d?auto=format&fit=crop&w=1000&q=85',
    highlights: ['Olive Oil', 'House Sauces', 'Pasta & Spices'],
    route: '/grocery?section=grocery-essentials',
  },
];

export const BURGER_LAYERS: BurgerLayer[] = [
  {
    id: 'crown-bun',
    name: 'Sesame Brioche Crown',
    category: 'Bun',
    note: 'Toasted golden with toasted white sesame',
    price: 1.5,
    defaultIncluded: true,
    color: '#E79A43',
    heightClass: 'h-14',
    shape: 'crown-bun',
  },
  {
    id: 'ember-sauce',
    name: 'Bunzo Ember Sauce',
    category: 'Sauce',
    note: 'Smoky roasted pepper & sweet garlic glaze',
    price: 0.75,
    defaultIncluded: true,
    color: '#F47B35',
    heightClass: 'h-4',
    shape: 'sauce',
  },
  {
    id: 'crisp-lettuce',
    name: 'Crisp Butterhead Lettuce',
    category: 'Greens',
    note: 'Farm-fresh crunch picked this morning',
    price: 0.5,
    defaultIncluded: true,
    color: '#6BA353',
    heightClass: 'h-5',
    shape: 'lettuce',
  },
  {
    id: 'vine-tomato',
    name: 'Heirloom Tomato Slices',
    category: 'Produce',
    note: 'Thick juicy slices with sea salt pinch',
    price: 0.65,
    defaultIncluded: true,
    color: '#D94C36',
    heightClass: 'h-5',
    shape: 'tomato',
  },
  {
    id: 'aged-cheddar',
    name: 'Melted Aged Cheddar',
    category: 'Cheese',
    note: 'Double-draped sharp golden cheddar melt',
    price: 1.25,
    defaultIncluded: true,
    color: '#F5B52E',
    heightClass: 'h-4',
    shape: 'cheese',
  },
  {
    id: 'smash-patty',
    name: 'Double Smash Beef Patty',
    category: 'Patty',
    note: 'Seared lacy edges, juicy center',
    price: 4.9,
    defaultIncluded: true,
    color: '#5C3422',
    heightClass: 'h-8',
    shape: 'patty',
  },
  {
    id: 'caramel-onions',
    name: 'Caramelized Shallot Rings',
    category: 'Topping',
    note: 'Slow-cooked in browned butter',
    price: 0.85,
    defaultIncluded: false,
    color: '#9B5A3C',
    heightClass: 'h-4',
    shape: 'onions',
  },
  {
    id: 'bottom-bun',
    name: 'Toasted Brioche Base',
    category: 'Bun',
    note: 'Sturdy butter-griddled foundation',
    price: 1.5,
    defaultIncluded: true,
    color: '#DC8C39',
    heightClass: 'h-9',
    shape: 'bottom-bun',
  },
];

export const BRAND_PILLARS = [
  {
    id: 'kitchen',
    title: 'Crafted Fresh Daily',
    description: 'Every patty smashed to order, every dough rested for 48 hours.',
    metric: '15–20 min',
    metricLabel: 'Avg kitchen prep',
  },
  {
    id: 'market',
    title: 'Neighbourhood Market',
    description: 'Small-batch produce, warm bakery racks & honest pantry essentials.',
    metric: '86+',
    metricLabel: 'Curated staples',
  },
  {
    id: 'cart',
    title: 'One Shared Basket',
    description: 'Mix a piping-hot burger with fresh tomatoes in a single smooth checkout.',
    metric: '1 Bag',
    metricLabel: 'Kitchen + Market',
  },
];
