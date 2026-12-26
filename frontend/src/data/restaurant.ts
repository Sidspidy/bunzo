import type { Product } from './catalog';

export type RestaurantCategory =
  | 'All'
  | 'Burgers'
  | 'Pizzas'
  | 'French Fries'
  | 'Chicken'
  | 'Sandwiches'
  | 'Wraps'
  | 'Drinks'
  | 'Desserts'
  | 'Combos';

export const RESTAURANT_CATEGORIES: RestaurantCategory[] = [
  'All',
  'Burgers',
  'Pizzas',
  'French Fries',
  'Chicken',
  'Sandwiches',
  'Wraps',
  'Drinks',
  'Desserts',
  'Combos',
];

export interface CustomizationChoice {
  id: string;
  label: string;
  priceDelta: number;
}

export interface CustomizationGroup {
  id: string;
  title: string;
  type: 'single' | 'multi';
  required?: boolean;
  choices: CustomizationChoice[];
}

export interface RestaurantItem extends Product {
  category: Exclude<RestaurantCategory, 'All'>;
  calories: number;
  spiceLevel?: 0 | 1 | 2 | 3;
  isSpecialOffer?: boolean;
  offerLabel?: string;
  ingredients: string[];
  customizations: CustomizationGroup[];
  pairWithIds: string[];
  chefNote: string;
}

export const RESTAURANT_ITEMS: RestaurantItem[] = [
  // BURGERS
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
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=85',
    badge: 'Bestseller',
    prepTime: '12 min',
    calories: 780,
    spiceLevel: 1,
    isPopular: true,
    isSpecialOffer: true,
    offerLabel: 'Save $1.60',
    ingredients: [
      'Toasted Sesame Brioche',
      'Double Prime Beef Patty',
      'Aged Cheddar (2x)',
      'Pickled Shallots',
      'Crisp Butterhead Lettuce',
      'Bunzo Ember Sauce',
    ],
    chefNote: 'Smashed hard on a 450°F griddle for those signature lacy caramelized edges.',
    customizations: [
      {
        id: 'size',
        title: 'Choose Patty Style',
        type: 'single',
        required: true,
        choices: [
          { id: 'double', label: 'Double Smash (Classic)', priceDelta: 0 },
          { id: 'triple', label: 'Triple Smash Stack', priceDelta: 3.5 },
          { id: 'single', label: 'Single Smash', priceDelta: -2.2 },
        ],
      },
      {
        id: 'extras',
        title: 'Add Extras',
        type: 'multi',
        choices: [
          { id: 'bacon', label: 'Smoked Crispy Bacon', priceDelta: 1.9 },
          { id: 'egg', label: 'Soft Fried Egg', priceDelta: 1.5 },
          { id: 'jalapeno', label: 'Pickled Jalapeños', priceDelta: 0.75 },
          { id: 'extra-sauce', label: 'Side Ember Sauce Dip', priceDelta: 0.9 },
        ],
      },
    ],
    pairWithIds: ['loaded-ember-fries', 'blood-orange-cooler', 'salted-caramel-shake'],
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
      'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=1000&q=85',
    prepTime: '14 min',
    calories: 820,
    spiceLevel: 0,
    isPopular: true,
    ingredients: [
      'Butter Brioche Bun',
      'Seared Beef Patty',
      'Melted Swiss Cheese',
      'Thyme Roasted Mushrooms',
      'Black Garlic Aioli',
      'Baby Arugula',
    ],
    chefNote: 'Finished with a whisper of earthy white truffle oil right off the grill.',
    customizations: [
      {
        id: 'bun',
        title: 'Bun Option',
        type: 'single',
        required: true,
        choices: [
          { id: 'brioche', label: 'Toasted Brioche', priceDelta: 0 },
          { id: 'pretzel', label: 'Warm Pretzel Bun', priceDelta: 0.9 },
          { id: 'lettuce-wrap', label: 'Crisp Lettuce Wrap', priceDelta: 0 },
        ],
      },
      {
        id: 'extras',
        title: 'Add Extras',
        type: 'multi',
        choices: [
          { id: 'extra-swiss', label: 'Extra Swiss Slice', priceDelta: 1.2 },
          { id: 'caramel-onion', label: 'Caramelized Onions', priceDelta: 0.85 },
        ],
      },
    ],
    pairWithIds: ['sweet-potato-crunch-fries', 'iced-vanilla-coldbrew'],
  },
  {
    id: 'fiery-crunch-chicken-burger',
    name: 'Hot Honey Chicken Burger',
    domain: 'restaurant',
    category: 'Burgers',
    popularFilter: 'burgers',
    shortDescription:
      'Buttermilk-brined crispy chicken thigh glazed in chili honey with cool dill slaw & pickles.',
    price: 11.9,
    rating: 4.9,
    reviewCount: 229,
    image:
      'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1000&q=85',
    badge: 'Spicy Fav',
    prepTime: '13 min',
    calories: 740,
    spiceLevel: 2,
    ingredients: [
      'Potato Roll',
      'Crispy Buttermilk Thigh',
      'Chili Infused Honey',
      'House Dill Slaw',
      'Bread & Butter Pickles',
    ],
    chefNote: 'Balanced crunch, bright vinegar pickle tang, and a warm slow-blooming chili finish.',
    customizations: [
      {
        id: 'heat',
        title: 'Heat Level',
        type: 'single',
        required: true,
        choices: [
          { id: 'mild', label: 'Mild Honey', priceDelta: 0 },
          { id: 'medium', label: 'Bunzo Hot (Recommended)', priceDelta: 0 },
          { id: 'ember', label: 'Extra Fiery Ember', priceDelta: 0.5 },
        ],
      },
    ],
    pairWithIds: ['loaded-ember-fries', 'blood-orange-cooler'],
  },

  // PIZZAS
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
      'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=1000&q=85',
    badge: 'Chef Pick',
    prepTime: '16 min',
    calories: 960,
    spiceLevel: 1,
    isPopular: true,
    ingredients: [
      '48-Hour Sourdough Base',
      'San Marzano Tomato Sauce',
      'Fresh Fior di Latte',
      'Cup-and-Char Pepperoni',
      'Hot Honey Drizzle',
      'Sweet Basil',
    ],
    chefNote: 'Baked at 850°F for 90 seconds so the blistered rim stays airy and light.',
    customizations: [
      {
        id: 'size',
        title: 'Pizza Size',
        type: 'single',
        required: true,
        choices: [
          { id: '12inch', label: '12" Regular (6 slices)', priceDelta: 0 },
          { id: '15inch', label: '15" Shareable (8 slices)', priceDelta: 4.5 },
        ],
      },
      {
        id: 'extras',
        title: 'Toppings & Dips',
        type: 'multi',
        choices: [
          { id: 'burrata', label: 'Fresh Burrata Ball', priceDelta: 3.2 },
          { id: 'garlic-dip', label: 'Garlic Crust Dip', priceDelta: 1.0 },
        ],
      },
    ],
    pairWithIds: ['blood-orange-cooler', 'loaded-ember-fries'],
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
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1000&q=85',
    prepTime: '15 min',
    calories: 840,
    spiceLevel: 0,
    isPopular: true,
    ingredients: [
      'Sourdough Crust',
      'Crushed Plum Tomatoes',
      'Buffalo Mozzarella',
      'Extra-Virgin Olive Oil',
      'Fresh Basil Leaves',
    ],
    chefNote: 'Simple ingredients handled with care — sweet tomato brightness meets creamy mozzarella.',
    customizations: [
      {
        id: 'size',
        title: 'Pizza Size',
        type: 'single',
        required: true,
        choices: [
          { id: '12inch', label: '12" Regular', priceDelta: 0 },
          { id: '15inch', label: '15" Large', priceDelta: 4.0 },
        ],
      },
    ],
    pairWithIds: ['blood-orange-cooler', 'warm-choco-cookie-skillet'],
  },

  // FRENCH FRIES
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
      'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1000&q=85',
    badge: 'Hot & Crisp',
    prepTime: '8 min',
    calories: 510,
    spiceLevel: 1,
    isPopular: true,
    ingredients: [
      'Yukon Gold Potatoes',
      'Smoked Paprika Salt',
      'Warm Cheddar Sauce',
      'Garlic Herb Aioli',
      'Fresh Chives',
    ],
    chefNote: 'Double-blanched in small batches so they stay audibly crisp on delivery.',
    customizations: [
      {
        id: 'size',
        title: 'Portion Size',
        type: 'single',
        required: true,
        choices: [
          { id: 'regular', label: 'Regular Bowl', priceDelta: 0 },
          { id: 'share', label: 'Shareable Bucket', priceDelta: 3.0 },
        ],
      },
    ],
    pairWithIds: ['double-smash-royal', 'blood-orange-cooler'],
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
      'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=1000&q=85',
    prepTime: '8 min',
    calories: 460,
    spiceLevel: 1,
    isPopular: true,
    ingredients: ['Sweet Potatoes', 'Flaky Sea Salt', 'Chipotle Lime Crema', 'Fresh Cilantro'],
    chefNote: 'Lightly dusted before frying for a delicate shattering crunch.',
    customizations: [
      {
        id: 'dip',
        title: 'Dipping Sauce',
        type: 'single',
        choices: [
          { id: 'chipotle', label: 'Chipotle Lime Crema', priceDelta: 0 },
          { id: 'aioli', label: 'Garlic Herb Aioli', priceDelta: 0 },
          { id: 'ember', label: 'Bunzo Ember Sauce', priceDelta: 0.5 },
        ],
      },
    ],
    pairWithIds: ['truffle-mushroom-burger', 'salted-caramel-shake'],
  },

  // CHICKEN
  {
    id: 'ember-glazed-wings',
    name: 'Ember Glazed Chicken Wings',
    domain: 'restaurant',
    category: 'Chicken',
    shortDescription:
      'Eight crispy twice-fried wings tossed in smoky citrus-chili glaze with cool ranch dip.',
    price: 11.5,
    originalPrice: 13.0,
    rating: 4.9,
    reviewCount: 204,
    image:
      'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=1000&q=85',
    badge: 'Special',
    prepTime: '14 min',
    calories: 690,
    spiceLevel: 2,
    isSpecialOffer: true,
    offerLabel: 'Game Night Deal',
    ingredients: ['Free-Range Wings (8 pcs)', 'Smoky Citrus Chili Glaze', 'Toasted Sesame', 'Cool Buttermilk Ranch'],
    chefNote: 'Sticky, caramelized, and bright with fresh zest so every bite pops.',
    customizations: [
      {
        id: 'count',
        title: 'Wing Count',
        type: 'single',
        required: true,
        choices: [
          { id: '8pc', label: '8 Pieces', priceDelta: 0 },
          { id: '14pc', label: '14 Pieces (Shareable)', priceDelta: 6.5 },
        ],
      },
    ],
    pairWithIds: ['loaded-ember-fries', 'blood-orange-cooler'],
  },

  // SANDWICHES
  {
    id: 'grilled-herb-club',
    name: 'Toasted Herb Chicken Club',
    domain: 'restaurant',
    category: 'Sandwiches',
    shortDescription:
      'Char-grilled herb chicken breast, crispy bacon, heirloom tomato, avocado & lemon aioli on sourdough.',
    price: 10.9,
    rating: 4.7,
    reviewCount: 118,
    image:
      'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=1000&q=85',
    prepTime: '10 min',
    calories: 620,
    spiceLevel: 0,
    ingredients: ['Toasted Sourdough', 'Herb Grilled Chicken', 'Crispy Bacon', 'Ripe Avocado', 'Heirloom Tomato', 'Lemon Aioli'],
    chefNote: 'Packed with market-fresh produce sourced directly from our grocery corner.',
    customizations: [
      {
        id: 'side',
        title: 'Add Side',
        type: 'single',
        choices: [
          { id: 'none', label: 'Sandwich Only', priceDelta: 0 },
          { id: 'fries', label: 'Small Ember Fries', priceDelta: 3.5 },
        ],
      },
    ],
    pairWithIds: ['blood-orange-cooler', 'sweet-potato-crunch-fries'],
  },

  // WRAPS
  {
    id: 'smoky-chipotle-wrap',
    name: 'Smoky Chipotle Crunch Wrap',
    domain: 'restaurant',
    category: 'Wraps',
    shortDescription:
      'Crispy chicken tenders, charred corn salsa, cheddar melt, romaine & chipotle crema in a griddled tortilla.',
    price: 9.8,
    rating: 4.8,
    reviewCount: 152,
    image:
      'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=1000&q=85',
    prepTime: '9 min',
    calories: 590,
    spiceLevel: 2,
    ingredients: ['Flour Tortilla', 'Crispy Chicken Tenders', 'Charred Corn Salsa', 'Aged Cheddar', 'Crisp Romaine', 'Chipotle Crema'],
    chefNote: 'Griddled seam-side down until golden brown for the ultimate handheld lunch.',
    customizations: [
      {
        id: 'protein',
        title: 'Choose Filling',
        type: 'single',
        required: true,
        choices: [
          { id: 'chicken', label: 'Crispy Chicken', priceDelta: 0 },
          { id: 'veggie', label: 'Spiced Paneer / Veggie', priceDelta: -0.5 },
        ],
      },
    ],
    pairWithIds: ['sweet-potato-crunch-fries', 'blood-orange-cooler'],
  },

  // DRINKS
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
      'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1000&q=85',
    prepTime: '3 min',
    calories: 140,
    spiceLevel: 0,
    isPopular: true,
    ingredients: ['Pressed Blood Orange', 'Botanical Soda', 'Crushed Ice', 'Fresh Mint'],
    chefNote: 'Bright, sparkling citrus crafted to cut right through rich smash burgers.',
    customizations: [
      {
        id: 'size',
        title: 'Cup Size',
        type: 'single',
        required: true,
        choices: [
          { id: 'regular', label: 'Regular (16 oz)', priceDelta: 0 },
          { id: 'large', label: 'Large (22 oz)', priceDelta: 1.2 },
        ],
      },
    ],
    pairWithIds: ['double-smash-royal', 'loaded-ember-fries'],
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
      'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=1000&q=85',
    badge: 'Fan Fav',
    prepTime: '4 min',
    calories: 480,
    spiceLevel: 0,
    isPopular: true,
    ingredients: ['Vanilla Bean Custard', 'Salted Caramel Swirl', 'Whole Milk', 'Toasted Brioche Crumb'],
    chefNote: 'Spun extra thick — spoon optional, smile guaranteed.',
    customizations: [
      {
        id: 'topping',
        title: 'Topping',
        type: 'single',
        choices: [
          { id: 'whip', label: 'Whipped Cream + Crumb', priceDelta: 0 },
          { id: 'no-whip', label: 'No Whipped Cream', priceDelta: 0 },
        ],
      },
    ],
    pairWithIds: ['double-smash-royal', 'warm-choco-cookie-skillet'],
  },
  {
    id: 'iced-vanilla-coldbrew',
    name: 'Iced Vanilla Bean Cold Brew',
    domain: 'restaurant',
    category: 'Drinks',
    shortDescription: 'Slow-steeped espresso roast poured over ice with velvety oat vanilla foam.',
    price: 4.5,
    rating: 4.8,
    reviewCount: 94,
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1000&q=85',
    prepTime: '3 min',
    calories: 110,
    spiceLevel: 0,
    ingredients: ['18-Hour Cold Brew', 'Vanilla Bean Syrup', 'Chilled Oat Foam', 'Clear Ice'],
    chefNote: 'Smooth low-acid roast balanced with natural Madagascar vanilla.',
    customizations: [],
    pairWithIds: ['warm-choco-cookie-skillet', 'grilled-herb-club'],
  },

  // DESSERTS
  {
    id: 'warm-choco-cookie-skillet',
    name: 'Warm Chocolate Skillet Cookie',
    domain: 'restaurant',
    category: 'Desserts',
    shortDescription:
      'Gooey dark chocolate chunk cookie baked to order, topped with cold vanilla gelato & flaky salt.',
    price: 7.9,
    rating: 4.9,
    reviewCount: 231,
    image:
      'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1000&q=85',
    badge: 'Sweet Hit',
    prepTime: '11 min',
    calories: 640,
    spiceLevel: 0,
    ingredients: ['70% Dark Chocolate Chunks', 'Brown Butter Dough', 'Vanilla Bean Gelato', 'Flaky Sea Salt'],
    chefNote: 'Crisp caramelized edges giving way to a molten chocolate center.',
    customizations: [
      {
        id: 'scoop',
        title: 'Gelato Scoop',
        type: 'single',
        choices: [
          { id: 'single', label: 'Single Vanilla Scoop', priceDelta: 0 },
          { id: 'double', label: 'Double Scoop', priceDelta: 1.8 },
        ],
      },
    ],
    pairWithIds: ['iced-vanilla-coldbrew', 'salted-caramel-shake'],
  },

  // COMBOS
  {
    id: 'bunzo-classic-feast-combo',
    name: 'Bunzo Signature Combo',
    domain: 'restaurant',
    category: 'Combos',
    shortDescription:
      'Double Smash Royal + Regular Ember Fries + Blood Orange Cooler. Everything you love in one box.',
    price: 21.9,
    originalPrice: 25.2,
    rating: 5.0,
    reviewCount: 312,
    image:
      'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=1000&q=85',
    badge: 'Best Value',
    prepTime: '15 min',
    calories: 1430,
    spiceLevel: 1,
    isSpecialOffer: true,
    offerLabel: 'Save $3.30',
    ingredients: ['Double Smash Royal Burger', 'Crispy Loaded Ember Fries', 'Blood Orange Fizz Cooler', 'Side Ember Dip'],
    chefNote: 'Our #1 solo feast — built for serious cravings.',
    customizations: [
      {
        id: 'drink',
        title: 'Pick Your Drink',
        type: 'single',
        required: true,
        choices: [
          { id: 'orange', label: 'Blood Orange Cooler', priceDelta: 0 },
          { id: 'shake', label: 'Toasted Brioche Shake', priceDelta: 1.2 },
          { id: 'coffee', label: 'Iced Vanilla Cold Brew', priceDelta: 0 },
        ],
      },
    ],
    pairWithIds: ['warm-choco-cookie-skillet', 'ember-glazed-wings'],
  },
];

// Full Interactive Burger Builder Configuration
export interface BuilderOption {
  id: string;
  name: string;
  note: string;
  price: number;
  calories: number;
  color: string;
  accentColor?: string;
}

export const BUILDER_BUNS: BuilderOption[] = [
  { id: 'sesame-brioche', name: 'Sesame Brioche', note: 'Golden butter-toasted classic', price: 1.8, calories: 190, color: '#E79A43' },
  { id: 'potato-roll', name: 'Soft Potato Roll', note: 'Pillowy & slightly sweet', price: 1.6, calories: 175, color: '#EAB45E' },
  { id: 'pretzel-bun', name: 'Warm Pretzel Bun', note: 'Chewy crust with flaky salt', price: 2.3, calories: 215, color: '#8F4D26' },
  { id: 'whole-wheat', name: 'Seeded Whole Wheat', note: 'Hearty & lightly nutty', price: 1.9, calories: 165, color: '#B87A42' },
];

export const BUILDER_PATTIES: BuilderOption[] = [
  { id: 'smash-beef', name: 'Single Smash Beef', note: 'Crispy lacy edge', price: 3.9, calories: 260, color: '#5C3422' },
  { id: 'double-smash', name: 'Double Smash Beef', note: 'Fan favorite duo', price: 6.2, calories: 510, color: '#4B2819' },
  { id: 'crispy-chicken', name: 'Crispy Chicken Thigh', note: 'Buttermilk spiced crunch', price: 4.9, calories: 340, color: '#C98237' },
  { id: 'portobello', name: 'Grilled Portobello', note: 'Herb-marinated veggie', price: 4.2, calories: 120, color: '#6E5142' },
  { id: 'black-bean', name: 'Smoky Black Bean', note: 'House spiced plant patty', price: 4.0, calories: 210, color: '#4F3A32' },
];

export const BUILDER_CHEESES: BuilderOption[] = [
  { id: 'aged-cheddar', name: 'Aged Cheddar', note: 'Sharp golden melt', price: 1.2, calories: 110, color: '#F5B52E' },
  { id: 'swiss-melt', name: 'Swiss Melt', note: 'Nutty & silky', price: 1.3, calories: 105, color: '#F4E5B5' },
  { id: 'smoked-gouda', name: 'Smoked Gouda', note: 'Rich campfire aroma', price: 1.5, calories: 120, color: '#DF9B43' },
  { id: 'pepper-jack', name: 'Pepper Jack', note: 'Mild chili kick', price: 1.3, calories: 115, color: '#EFE6CE' },
  { id: 'no-cheese', name: 'No Cheese', note: 'Keep it dairy-free', price: 0, calories: 0, color: 'transparent' },
];

export const BUILDER_VEGGIES: BuilderOption[] = [
  { id: 'lettuce', name: 'Crisp Butter Lettuce', note: 'Fresh crunch', price: 0.45, calories: 10, color: '#6BA353' },
  { id: 'tomato', name: 'Heirloom Tomato', note: 'Thick juicy slices', price: 0.6, calories: 15, color: '#D94C36' },
  { id: 'pickles', name: 'Dill Pickle Chips', note: 'Bright vinegar tang', price: 0.5, calories: 10, color: '#5E883E' },
  { id: 'jalapenos', name: 'Pickled Jalapeños', note: 'Zesty heat spark', price: 0.65, calories: 12, color: '#4F7732' },
  { id: 'caramel-onions', name: 'Caramelized Shallots', note: 'Sweet butter-seared', price: 0.85, calories: 45, color: '#9B5A3C' },
];

export const BUILDER_SAUCES: BuilderOption[] = [
  { id: 'ember-sauce', name: 'Bunzo Ember Sauce', note: 'Signature smoky pepper', price: 0.75, calories: 85, color: '#F47B35' },
  { id: 'garlic-aioli', name: 'Garlic Herb Aioli', note: 'Creamy roasted garlic', price: 0.75, calories: 95, color: '#F3E7CA' },
  { id: 'smoky-bbq', name: 'Smoky Maple BBQ', note: 'Sweet & tangy glaze', price: 0.65, calories: 65, color: '#6B2F1D' },
  { id: 'chipotle-crema', name: 'Spicy Chipotle Crema', note: 'Warm smoky kick', price: 0.75, calories: 90, color: '#CC5128' },
];

export const BUILDER_EXTRAS: BuilderOption[] = [
  { id: 'crispy-bacon', name: 'Crispy Smoked Bacon', note: 'Applewood cured', price: 1.9, calories: 140, color: '#A33E29' },
  { id: 'fried-egg', name: 'Runny Fried Egg', note: 'Golden yolk richness', price: 1.5, calories: 95, color: '#FFD24D' },
  { id: 'avocado', name: 'Sliced Avocado', note: 'Market fresh', price: 1.6, calories: 110, color: '#8BB357' },
  { id: 'truffle-mushrooms', name: 'Truffle Mushrooms', note: 'Thyme roasted', price: 1.8, calories: 75, color: '#7D5C48' },
];

export function getRestaurantItemById(id: string): RestaurantItem | undefined {
  return RESTAURANT_ITEMS.find((item) => item.id === id);
}
