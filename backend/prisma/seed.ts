import {
  PrismaClient,
  ProductDomain,
  Role,
  BurgerLayerType,
  PromoType,
  AvailabilityStatus,
} from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding FULL BUNZO database with Indian Rupee (₹) pricing...');

  // 1. Seed Admin & Demo Customer
  const adminPassword = await bcrypt.hash('BunzoAdmin123!', 10);
  const customerPassword = await bcrypt.hash('BunzoGuest123!', 10);

  await prisma.user.upsert({
    where: { email: 'admin@bunzo.kitchen' },
    update: {},
    create: {
      fullName: 'Chef Bunzo Admin',
      email: 'admin@bunzo.kitchen',
      phone: '+91 98765 00001',
      passwordHash: adminPassword,
      role: Role.ADMIN,
    },
  });

  await prisma.user.upsert({
    where: { email: 'maya@bunzo.kitchen' },
    update: {},
    create: {
      fullName: 'Maya Patel',
      email: 'maya@bunzo.kitchen',
      phone: '+91 98765 43210',
      passwordHash: customerPassword,
      role: Role.CUSTOMER,
    },
  });

  // 2. Seed Promotions (Indian ₹ scale)
  const promos = [
    { code: 'BUNZO10', label: '10% off your entire basket', type: PromoType.PERCENT, value: 10, minSubtotal: 0 },
    { code: 'FRESH100', label: '₹100 off orders above ₹499', type: PromoType.FIXED, value: 100, minSubtotal: 499 },
    { code: 'FREESHIP', label: 'Free neighbourhood delivery', type: PromoType.SHIPPING, value: 0, minSubtotal: 0 },
  ];
  for (const promo of promos) {
    await prisma.promotion.upsert({
      where: { code: promo.code },
      update: promo,
      create: promo,
    });
  }

  // 3. Seed Categories (9 Restaurant + 4 Grocery)
  const categoryMap = new Map<string, string>();
  const restaurantCategories = [
    { name: 'Burgers', slug: 'burgers', sortOrder: 1 },
    { name: 'Pizzas', slug: 'pizzas', sortOrder: 2 },
    { name: 'French Fries', slug: 'french-fries', sortOrder: 3 },
    { name: 'Chicken', slug: 'chicken', sortOrder: 4 },
    { name: 'Sandwiches', slug: 'sandwiches', sortOrder: 5 },
    { name: 'Wraps', slug: 'wraps', sortOrder: 6 },
    { name: 'Drinks', slug: 'drinks', sortOrder: 7 },
    { name: 'Desserts', slug: 'desserts', sortOrder: 8 },
    { name: 'Combos', slug: 'combos', sortOrder: 9 },
  ];
  for (const cat of restaurantCategories) {
    const rec = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, sortOrder: cat.sortOrder },
      create: { ...cat, domain: ProductDomain.RESTAURANT },
    });
    categoryMap.set(cat.slug, rec.id);
  }

  const groceryCategories = [
    { name: 'Fresh Produce', slug: 'grocery-produce', sortOrder: 1 },
    { name: 'Meat & Frozen', slug: 'grocery-meat-frozen', sortOrder: 2 },
    { name: 'Bakery', slug: 'grocery-bakery', sortOrder: 3 },
    { name: 'Grocery Essentials', slug: 'grocery-essentials', sortOrder: 4 },
  ];
  for (const cat of groceryCategories) {
    const rec = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, sortOrder: cat.sortOrder },
      create: { ...cat, domain: ProductDomain.GROCERY },
    });
    categoryMap.set(cat.slug, rec.id);
  }

  // 4. Seed 24 Restaurant Menu Items (Realistic Indian ₹ Prices)
  const menuItems = [
    // BURGERS
    {
      slug: 'double-smash-royal',
      name: 'Double Smash Royal',
      categorySlug: 'burgers',
      shortDescription: 'Two crispy-edged beef patties, double aged cheddar, pickled shallots & signature Bunzo ember sauce.',
      chefNote: 'Smashed hard on a screaming-hot griddle for those lacy caramelized edges.',
      price: 249,
      originalPrice: 299,
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=85',
      badge: 'Bestseller',
      prepTime: '12 min',
      calories: 780,
      spiceLevel: 1,
      rating: 4.9,
      reviewCount: 342,
      isPopular: true,
      isSpecialOffer: true,
      offerLabel: 'Save ₹50',
      ingredients: ['Toasted Sesame Brioche', 'Double Smash Patty', 'Aged Cheddar (2x)', 'Pickled Shallots', 'Crisp Lettuce', 'Bunzo Ember Sauce'],
      customizations: [
        {
          id: 'size',
          title: 'Choose Patty Style',
          type: 'single',
          required: true,
          choices: [
            { id: 'double', label: 'Double Smash (Classic)', priceDelta: 0 },
            { id: 'triple', label: 'Triple Smash Stack', priceDelta: 80 },
            { id: 'single', label: 'Single Smash', priceDelta: -60 },
          ],
        },
        {
          id: 'extras',
          title: 'Add Extras',
          type: 'multi',
          choices: [
            { id: 'cheese', label: 'Extra Cheddar Slice', priceDelta: 35 },
            { id: 'egg', label: 'Soft Fried Egg', priceDelta: 40 },
            { id: 'jalapeno', label: 'Pickled Jalapeños', priceDelta: 25 },
            { id: 'extra-sauce', label: 'Side Ember Dip', priceDelta: 30 },
          ],
        },
      ],
      pairWithSlugs: ['loaded-ember-fries', 'blood-orange-cooler', 'salted-caramel-shake'],
    },
    {
      slug: 'truffle-mushroom-burger',
      name: 'Truffle Melt Burger',
      categorySlug: 'burgers',
      shortDescription: 'Roasted cremini mushrooms, Swiss cheese, caramelized garlic aioli & seared patty on brioche.',
      chefNote: 'Finished with a touch of earthy white truffle oil right off the grill.',
      price: 279,
      image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=1000&q=85',
      prepTime: '14 min',
      calories: 820,
      spiceLevel: 0,
      rating: 4.8,
      reviewCount: 164,
      isPopular: true,
      ingredients: ['Butter Brioche Bun', 'Seared Patty', 'Melted Swiss Cheese', 'Thyme Mushrooms', 'Black Garlic Aioli', 'Baby Arugula'],
      customizations: [],
      pairWithSlugs: ['sweet-potato-crunch-fries', 'iced-vanilla-coldbrew'],
    },
    {
      slug: 'fiery-crunch-chicken-burger',
      name: 'Hot Honey Chicken Burger',
      categorySlug: 'burgers',
      shortDescription: 'Buttermilk-brined crispy chicken thigh glazed in chili honey with cool dill slaw & pickles.',
      chefNote: 'Balanced crunch, bright pickle tang, and a warm slow-blooming chili finish.',
      price: 229,
      image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1000&q=85',
      badge: 'Spicy Fav',
      prepTime: '13 min',
      calories: 740,
      spiceLevel: 2,
      rating: 4.9,
      reviewCount: 229,
      isPopular: true,
      ingredients: ['Potato Roll', 'Crispy Chicken Thigh', 'Chili Honey', 'Dill Slaw', 'Pickles'],
      customizations: [],
      pairWithSlugs: ['loaded-ember-fries', 'blood-orange-cooler'],
    },
    {
      slug: 'paneer-tikka-smash',
      name: 'Smoky Paneer Tikka Burger',
      categorySlug: 'burgers',
      shortDescription: 'Char-grilled spiced malai paneer slab, mint mayo, pickled red onions & melted cheddar on brioche.',
      chefNote: 'Our beloved Indian-classic twist on the classic smash bun.',
      price: 199,
      image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=1000&q=85',
      badge: 'Veg Hit',
      prepTime: '11 min',
      calories: 640,
      spiceLevel: 2,
      rating: 4.8,
      reviewCount: 187,
      isPopular: true,
      ingredients: ['Brioche Bun', 'Charred Paneer Tikka', 'Mint Aioli', 'Pickled Onions', 'Cheddar Melt'],
      customizations: [],
      pairWithSlugs: ['peri-peri-cheese-fries', 'mango-mint-cooler'],
    },

    // PIZZAS
    {
      slug: 'smoky-pepperoni-artisan',
      name: 'Wood-Fired Pepperoni',
      categorySlug: 'pizzas',
      shortDescription: '48-hour sourdough crust, blistered mozzarella, cup-and-char pepperoni & hot honey drizzle.',
      chefNote: 'Baked blistered and airy for the perfect fold.',
      price: 399,
      image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=1000&q=85',
      badge: 'Chef Pick',
      prepTime: '16 min',
      calories: 960,
      spiceLevel: 1,
      rating: 4.8,
      reviewCount: 218,
      isPopular: true,
      ingredients: ['Sourdough Base', 'San Marzano Sauce', 'Fior di Latte', 'Pepperoni', 'Hot Honey', 'Sweet Basil'],
      customizations: [],
      pairWithSlugs: ['blood-orange-cooler', 'loaded-ember-fries'],
    },
    {
      slug: 'margherita-basil-pie',
      name: 'Classic Margherita Pie',
      categorySlug: 'pizzas',
      shortDescription: 'San Marzano tomato crush, fresh buffalo mozzarella, extra-virgin olive oil & sweet basil.',
      chefNote: 'Bright tomato sweetness meets silky buffalo mozzarella.',
      price: 299,
      image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1000&q=85',
      prepTime: '15 min',
      calories: 840,
      spiceLevel: 0,
      rating: 4.9,
      reviewCount: 274,
      isPopular: true,
      ingredients: ['Sourdough Crust', 'Plum Tomatoes', 'Buffalo Mozzarella', 'Olive Oil', 'Fresh Basil'],
      customizations: [],
      pairWithSlugs: ['blood-orange-cooler', 'warm-choco-cookie-skillet'],
    },
    {
      slug: 'tandoori-chicken-pizza',
      name: 'Tandoori Chicken Fire Pie',
      categorySlug: 'pizzas',
      shortDescription: 'Smoky tandoori chicken morsels, charred bell peppers, red onions & mozzarella on crisp crust.',
      chefNote: 'Finished with fresh coriander and tangy lime drizzle.',
      price: 379,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1000&q=85',
      badge: 'Hot Seller',
      prepTime: '16 min',
      calories: 910,
      spiceLevel: 2,
      rating: 4.9,
      reviewCount: 156,
      isPopular: false,
      ingredients: ['Tandoori Chicken', 'Charred Peppers', 'Red Onion', 'Mozzarella', 'Coriander'],
      customizations: [],
      pairWithSlugs: ['mango-mint-cooler', 'loaded-ember-fries'],
    },

    // FRENCH FRIES
    {
      slug: 'loaded-ember-fries',
      name: 'Crispy Loaded Ember Fries',
      categorySlug: 'french-fries',
      shortDescription: 'Double-fried golden potatoes tossed in smoked paprika salt with warm cheddar melt & aioli.',
      chefNote: 'Double-blanched so every fry stays audibly crisp.',
      price: 149,
      image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1000&q=85',
      badge: 'Hot & Crisp',
      prepTime: '8 min',
      calories: 510,
      spiceLevel: 1,
      rating: 4.9,
      reviewCount: 189,
      isPopular: true,
      ingredients: ['Yukon Potatoes', 'Smoked Paprika Salt', 'Cheddar Sauce', 'Herb Aioli', 'Chives'],
      customizations: [],
      pairWithSlugs: ['double-smash-royal', 'blood-orange-cooler'],
    },
    {
      slug: 'sweet-potato-crunch-fries',
      name: 'Sweet Potato Crunch',
      categorySlug: 'french-fries',
      shortDescription: 'Golden hand-cut sweet potato fries finished with flaky sea salt & smoky chipotle dip.',
      chefNote: 'Lightly dusted before frying for a delicate crunch.',
      price: 159,
      image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=1000&q=85',
      prepTime: '8 min',
      calories: 460,
      spiceLevel: 1,
      rating: 4.8,
      reviewCount: 142,
      isPopular: true,
      ingredients: ['Sweet Potatoes', 'Flaky Sea Salt', 'Chipotle Crema', 'Cilantro'],
      customizations: [],
      pairWithSlugs: ['truffle-mushroom-burger', 'salted-caramel-shake'],
    },
    {
      slug: 'peri-peri-cheese-fries',
      name: 'Peri-Peri Cheese Fries',
      categorySlug: 'french-fries',
      shortDescription: 'Crisp shoestring fries showered with zesty peri-peri spice and hot melted cheese sauce.',
      chefNote: 'Fiery, cheesy, impossible to share just one.',
      price: 139,
      image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=1000&q=85',
      badge: 'Spicy',
      prepTime: '7 min',
      calories: 480,
      spiceLevel: 2,
      rating: 4.8,
      reviewCount: 118,
      ingredients: ['Potato Fries', 'Peri-Peri Seasoning', 'Melted Cheese', 'Jalapeños'],
      customizations: [],
      pairWithSlugs: ['paneer-tikka-smash', 'blood-orange-cooler'],
    },

    // CHICKEN
    {
      slug: 'ember-glazed-wings',
      name: 'Ember Glazed Wings (8pc)',
      categorySlug: 'chicken',
      shortDescription: 'Eight crispy twice-fried wings tossed in smoky citrus-chili glaze with cool ranch dip.',
      chefNote: 'Sticky, caramelized, and bright with fresh zest.',
      price: 269,
      originalPrice: 319,
      image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=1000&q=85',
      badge: 'Special',
      prepTime: '14 min',
      calories: 690,
      spiceLevel: 2,
      rating: 4.9,
      reviewCount: 204,
      isSpecialOffer: true,
      offerLabel: 'Save ₹50',
      ingredients: ['Chicken Wings (8 pcs)', 'Citrus Chili Glaze', 'Toasted Sesame', 'Ranch Dip'],
      customizations: [],
      pairWithSlugs: ['loaded-ember-fries', 'blood-orange-cooler'],
    },
    {
      slug: 'crispy-chicken-tenders',
      name: 'Buttermilk Chicken Tenders',
      categorySlug: 'chicken',
      shortDescription: 'Golden crunchy chicken strips served with smoky BBQ and garlic herb aioli dips.',
      chefNote: 'Brined overnight in spiced buttermilk for juicy tenderness.',
      price: 219,
      image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=1000&q=85',
      prepTime: '11 min',
      calories: 540,
      spiceLevel: 1,
      rating: 4.8,
      reviewCount: 134,
      ingredients: ['Chicken Tenders (5 pcs)', 'Buttermilk Batter', 'Smoky BBQ', 'Garlic Aioli'],
      customizations: [],
      pairWithSlugs: ['peri-peri-cheese-fries', 'mango-mint-cooler'],
    },

    // SANDWICHES
    {
      slug: 'grilled-herb-club',
      name: 'Toasted Herb Chicken Club',
      categorySlug: 'sandwiches',
      shortDescription: 'Char-grilled herb chicken, heirloom tomato, avocado & lemon aioli on crisp sourdough.',
      chefNote: 'Layered with produce straight from our grocery crates.',
      price: 229,
      image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=1000&q=85',
      prepTime: '10 min',
      calories: 620,
      spiceLevel: 0,
      rating: 4.7,
      reviewCount: 118,
      ingredients: ['Toasted Sourdough', 'Herb Chicken', 'Ripe Avocado', 'Tomato', 'Lemon Aioli'],
      customizations: [],
      pairWithSlugs: ['blood-orange-cooler', 'sweet-potato-crunch-fries'],
    },
    {
      slug: 'bombay-cheese-grill',
      name: 'Loaded Cheese Chutney Toastie',
      categorySlug: 'sandwiches',
      shortDescription: 'Spiced potato mash, crisp veggies, green coriander chutney & double cheese toasted golden.',
      chefNote: 'Crispy buttered street-style comfort elevated.',
      price: 169,
      image: 'https://images.unsplash.com/photo-1539252554453-80ab65ce3586?auto=format&fit=crop&w=1000&q=85',
      badge: 'Veg',
      prepTime: '8 min',
      calories: 520,
      spiceLevel: 1,
      rating: 4.9,
      reviewCount: 95,
      ingredients: ['Thick Milk Bread', 'Green Chutney', 'Spiced Potato', 'Cheddar & Mozzarella'],
      customizations: [],
      pairWithSlugs: ['iced-vanilla-coldbrew', 'peri-peri-cheese-fries'],
    },

    // WRAPS
    {
      slug: 'smoky-chipotle-wrap',
      name: 'Smoky Chipotle Crunch Wrap',
      categorySlug: 'wraps',
      shortDescription: 'Crispy chicken tenders, charred corn salsa, cheddar melt, romaine & chipotle crema.',
      chefNote: 'Griddled seam-side down until golden brown.',
      price: 199,
      image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=1000&q=85',
      prepTime: '9 min',
      calories: 590,
      spiceLevel: 2,
      rating: 4.8,
      reviewCount: 152,
      ingredients: ['Flour Tortilla', 'Crispy Chicken', 'Corn Salsa', 'Cheddar', 'Chipotle Crema'],
      customizations: [],
      pairWithSlugs: ['sweet-potato-crunch-fries', 'blood-orange-cooler'],
    },
    {
      slug: 'grilled-paneer-kathi-wrap',
      name: 'Charred Paneer Pepper Wrap',
      categorySlug: 'wraps',
      shortDescription: 'Smoky tandoori paneer, pickled shallots, crunchy bell peppers & mint yogurt dressing.',
      chefNote: 'Packed tight for effortless handheld snacking.',
      price: 189,
      image: 'https://images.unsplash.com/photo-1551782450-17144efb9c50?auto=format&fit=crop&w=1000&q=85',
      badge: 'Veg',
      prepTime: '9 min',
      calories: 540,
      spiceLevel: 2,
      rating: 4.8,
      reviewCount: 82,
      ingredients: ['Whole Wheat Wrap', 'Tandoori Paneer', 'Peppers', 'Mint Yogurt'],
      customizations: [],
      pairWithSlugs: ['mango-mint-cooler', 'loaded-ember-fries'],
    },

    // DRINKS
    {
      slug: 'blood-orange-cooler',
      name: 'Blood Orange Fizz Cooler',
      categorySlug: 'drinks',
      shortDescription: 'Pressed Sicilian blood orange, chilled botanical soda, crushed ice & fresh garden mint.',
      chefNote: 'Bright sparkling citrus built to pair with smash burgers.',
      price: 99,
      image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1000&q=85',
      prepTime: '3 min',
      calories: 140,
      spiceLevel: 0,
      rating: 4.7,
      reviewCount: 126,
      isPopular: true,
      ingredients: ['Blood Orange', 'Botanical Soda', 'Crushed Ice', 'Fresh Mint'],
      customizations: [],
      pairWithSlugs: ['double-smash-royal', 'loaded-ember-fries'],
    },
    {
      slug: 'salted-caramel-shake',
      name: 'Toasted Brioche Oreo Shake',
      categorySlug: 'drinks',
      shortDescription: 'Velvety chocolate cookie custard spun thick with dark fudge drizzle & crushed Oreo.',
      chefNote: 'Spun extra thick — spoon optional, smile guaranteed.',
      price: 169,
      image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=1000&q=85',
      badge: 'Fan Fav',
      prepTime: '4 min',
      calories: 480,
      spiceLevel: 0,
      rating: 4.9,
      reviewCount: 198,
      isPopular: true,
      ingredients: ['Chocolate Custard', 'Oreo Crumble', 'Dark Fudge', 'Whipped Cream'],
      customizations: [],
      pairWithSlugs: ['double-smash-royal', 'warm-choco-cookie-skillet'],
    },
    {
      slug: 'iced-vanilla-coldbrew',
      name: 'Iced Vanilla Bean Cold Brew',
      categorySlug: 'drinks',
      shortDescription: 'Slow-steeped espresso roast poured over ice with velvety oat vanilla foam.',
      chefNote: 'Smooth low-acid roast balanced with natural vanilla.',
      price: 139,
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1000&q=85',
      prepTime: '3 min',
      calories: 110,
      spiceLevel: 0,
      rating: 4.8,
      reviewCount: 94,
      ingredients: ['18-Hour Cold Brew', 'Vanilla Syrup', 'Oat Foam', 'Ice'],
      customizations: [],
      pairWithSlugs: ['warm-choco-cookie-skillet', 'grilled-herb-club'],
    },
    {
      slug: 'mango-mint-cooler',
      name: 'Alphonso Mango Mint Cooler',
      categorySlug: 'drinks',
      shortDescription: 'Sweet Alphonso mango nectar shaken over crushed ice with zesty lime & sparkling fizz.',
      chefNote: 'Summer sunshine in a chilled frosted glass.',
      price: 119,
      image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=1000&q=85',
      badge: 'Fresh',
      prepTime: '3 min',
      calories: 160,
      spiceLevel: 0,
      rating: 4.9,
      reviewCount: 109,
      ingredients: ['Alphonso Mango', 'Sparkling Water', 'Fresh Lime', 'Mint'],
      customizations: [],
      pairWithSlugs: ['paneer-tikka-smash', 'tandoori-chicken-pizza'],
    },

    // DESSERTS
    {
      slug: 'warm-choco-cookie-skillet',
      name: 'Warm Chocolate Skillet Cookie',
      categorySlug: 'desserts',
      shortDescription: 'Gooey dark chocolate chunk cookie baked to order, topped with cold vanilla gelato.',
      chefNote: 'Crisp caramelized edges with a molten center.',
      price: 189,
      image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1000&q=85',
      badge: 'Sweet Hit',
      prepTime: '11 min',
      calories: 640,
      spiceLevel: 0,
      rating: 4.9,
      reviewCount: 231,
      ingredients: ['70% Dark Chocolate', 'Brown Butter Dough', 'Vanilla Gelato', 'Sea Salt'],
      customizations: [],
      pairWithSlugs: ['iced-vanilla-coldbrew', 'salted-caramel-shake'],
    },
    {
      slug: 'molten-lava-brownie',
      name: 'Double Fudge Lava Brownie',
      categorySlug: 'desserts',
      shortDescription: 'Rich Belgian cocoa brownie with a warm oozing fudge core and toasted hazelnuts.',
      chefNote: 'Served warm right out of our deck oven.',
      price: 149,
      image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=1000&q=85',
      prepTime: '6 min',
      calories: 490,
      spiceLevel: 0,
      rating: 4.9,
      reviewCount: 148,
      ingredients: ['Belgian Cocoa', 'Dark Chocolate Core', 'Toasted Hazelnuts'],
      customizations: [],
      pairWithSlugs: ['iced-vanilla-coldbrew'],
    },

    // COMBOS
    {
      slug: 'bunzo-classic-feast-combo',
      name: 'Bunzo Signature Combo',
      categorySlug: 'combos',
      shortDescription: 'Double Smash Royal + Loaded Ember Fries + Oreo Shake. Everything you crave in one box.',
      chefNote: 'Our #1 solo feast — built for serious cravings.',
      price: 449,
      originalPrice: 567,
      image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=1000&q=85',
      badge: 'Best Value',
      prepTime: '15 min',
      calories: 1430,
      spiceLevel: 1,
      rating: 5.0,
      reviewCount: 312,
      isSpecialOffer: true,
      offerLabel: 'Save ₹118',
      ingredients: ['Double Smash Royal', 'Loaded Ember Fries', 'Oreo Chocolate Shake', 'Ember Dip'],
      customizations: [],
      pairWithSlugs: ['warm-choco-cookie-skillet', 'ember-glazed-wings'],
    },
    {
      slug: 'friends-share-box',
      name: 'Friends Night Share Box',
      categorySlug: 'combos',
      shortDescription: '2 Burgers + 1 Wood-Fired Pizza + 8 Ember Wings + Large Peri-Peri Fries for the crew.',
      chefNote: 'Feeds 3–4 hungry friends effortlessly.',
      price: 899,
      originalPrice: 1099,
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=85',
      badge: 'Save ₹200',
      prepTime: '22 min',
      calories: 2850,
      spiceLevel: 1,
      rating: 4.9,
      reviewCount: 124,
      isSpecialOffer: true,
      offerLabel: 'Group Deal',
      ingredients: ['2 Classic Burgers', '1 Margherita Pizza', '8 Ember Wings', 'Large Peri-Peri Fries'],
      customizations: [],
      pairWithSlugs: ['blood-orange-cooler', 'salted-caramel-shake'],
    },
  ];

  for (const { categorySlug, ...item } of menuItems) {
    const categoryId = categoryMap.get(categorySlug)!;
    await prisma.restaurantItem.upsert({
      where: { slug: item.slug },
      update: { ...item, categoryId },
      create: { ...item, categoryId },
    });
  }

  // 5. Seed Burger Builder Layers (Indian ₹ Add-On Pricing)
  const layers = [
    // Buns
    { slug: 'sesame-brioche', name: 'Sesame Brioche', layerType: BurgerLayerType.BUN, note: 'Golden butter-toasted classic', price: 40, calories: 190, color: '#E79A43', defaultIncluded: true, sortOrder: 1 },
    { slug: 'potato-roll', name: 'Soft Potato Roll', layerType: BurgerLayerType.BUN, note: 'Pillowy & slightly sweet', price: 35, calories: 175, color: '#EAB45E', defaultIncluded: false, sortOrder: 2 },
    { slug: 'pretzel-bun', name: 'Warm Pretzel Bun', layerType: BurgerLayerType.BUN, note: 'Chewy crust with flaky salt', price: 55, calories: 215, color: '#8F4D26', defaultIncluded: false, sortOrder: 3 },
    { slug: 'whole-wheat', name: 'Seeded Whole Wheat', layerType: BurgerLayerType.BUN, note: 'Hearty & lightly nutty', price: 40, calories: 165, color: '#B87A42', defaultIncluded: false, sortOrder: 4 },
    // Patties
    { slug: 'smash-beef', name: 'Single Smash Beef', layerType: BurgerLayerType.PATTY, note: 'Crispy lacy edge', price: 95, calories: 260, color: '#5C3422', defaultIncluded: false, sortOrder: 1 },
    { slug: 'double-smash', name: 'Double Smash Beef', layerType: BurgerLayerType.PATTY, note: 'Fan favorite duo', price: 149, calories: 510, color: '#4B2819', defaultIncluded: true, sortOrder: 2 },
    { slug: 'crispy-chicken', name: 'Crispy Chicken Thigh', layerType: BurgerLayerType.PATTY, note: 'Buttermilk spiced crunch', price: 119, calories: 340, color: '#C98237', defaultIncluded: false, sortOrder: 3 },
    { slug: 'portobello', name: 'Grilled Portobello', layerType: BurgerLayerType.PATTY, note: 'Herb-marinated veggie', price: 89, calories: 120, color: '#6E5142', defaultIncluded: false, sortOrder: 4 },
    { slug: 'black-bean', name: 'Smoky Black Bean', layerType: BurgerLayerType.PATTY, note: 'House spiced plant patty', price: 79, calories: 210, color: '#4F3A32', defaultIncluded: false, sortOrder: 5 },
    // Cheeses
    { slug: 'aged-cheddar', name: 'Aged Cheddar', layerType: BurgerLayerType.CHEESE, note: 'Sharp golden melt', price: 35, calories: 110, color: '#F5B52E', defaultIncluded: true, sortOrder: 1 },
    { slug: 'swiss-melt', name: 'Swiss Melt', layerType: BurgerLayerType.CHEESE, note: 'Nutty & silky', price: 40, calories: 105, color: '#F4E5B5', defaultIncluded: false, sortOrder: 2 },
    { slug: 'smoked-gouda', name: 'Smoked Gouda', layerType: BurgerLayerType.CHEESE, note: 'Rich campfire aroma', price: 45, calories: 120, color: '#DF9B43', defaultIncluded: false, sortOrder: 3 },
    { slug: 'pepper-jack', name: 'Pepper Jack', layerType: BurgerLayerType.CHEESE, note: 'Mild chili kick', price: 40, calories: 115, color: '#EFE6CE', defaultIncluded: false, sortOrder: 4 },
    { slug: 'no-cheese', name: 'No Cheese', layerType: BurgerLayerType.CHEESE, note: 'Keep it dairy-free', price: 0, calories: 0, color: 'transparent', defaultIncluded: false, sortOrder: 5 },
    // Veggies
    { slug: 'lettuce', name: 'Crisp Butter Lettuce', layerType: BurgerLayerType.VEGGIE, note: 'Fresh crunch', price: 15, calories: 10, color: '#6BA353', defaultIncluded: true, sortOrder: 1 },
    { slug: 'tomato', name: 'Heirloom Tomato', layerType: BurgerLayerType.VEGGIE, note: 'Thick juicy slices', price: 20, calories: 15, color: '#D94C36', defaultIncluded: true, sortOrder: 2 },
    { slug: 'pickles', name: 'Dill Pickle Chips', layerType: BurgerLayerType.VEGGIE, note: 'Bright vinegar tang', price: 20, calories: 10, color: '#5E883E', defaultIncluded: true, sortOrder: 3 },
    { slug: 'jalapenos', name: 'Pickled Jalapeños', layerType: BurgerLayerType.VEGGIE, note: 'Zesty heat spark', price: 25, calories: 12, color: '#4F7732', defaultIncluded: false, sortOrder: 4 },
    { slug: 'caramel-onions', name: 'Caramelized Shallots', layerType: BurgerLayerType.VEGGIE, note: 'Sweet butter-seared', price: 30, calories: 45, color: '#9B5A3C', defaultIncluded: false, sortOrder: 5 },
    // Sauces
    { slug: 'ember-sauce', name: 'Bunzo Ember Sauce', layerType: BurgerLayerType.SAUCE, note: 'Signature smoky pepper', price: 25, calories: 85, color: '#F47B35', defaultIncluded: true, sortOrder: 1 },
    { slug: 'garlic-aioli', name: 'Garlic Herb Aioli', layerType: BurgerLayerType.SAUCE, note: 'Creamy roasted garlic', price: 25, calories: 95, color: '#F3E7CA', defaultIncluded: false, sortOrder: 2 },
    { slug: 'smoky-bbq', name: 'Smoky Maple BBQ', layerType: BurgerLayerType.SAUCE, note: 'Sweet & tangy glaze', price: 25, calories: 65, color: '#6B2F1D', defaultIncluded: false, sortOrder: 3 },
    { slug: 'chipotle-crema', name: 'Spicy Chipotle Crema', layerType: BurgerLayerType.SAUCE, note: 'Warm smoky kick', price: 25, calories: 90, color: '#CC5128', defaultIncluded: false, sortOrder: 4 },
    // Extras
    { slug: 'crispy-bacon', name: 'Crispy Smoked Bacon', layerType: BurgerLayerType.EXTRA, note: 'Applewood cured', price: 65, calories: 140, color: '#A33E29', defaultIncluded: false, sortOrder: 1 },
    { slug: 'fried-egg', name: 'Runny Fried Egg', layerType: BurgerLayerType.EXTRA, note: 'Golden yolk richness', price: 35, calories: 95, color: '#FFD24D', defaultIncluded: false, sortOrder: 2 },
    { slug: 'avocado', name: 'Sliced Avocado', layerType: BurgerLayerType.EXTRA, note: 'Market fresh', price: 59, calories: 110, color: '#8BB357', defaultIncluded: false, sortOrder: 3 },
    { slug: 'truffle-mushrooms', name: 'Truffle Mushrooms', layerType: BurgerLayerType.EXTRA, note: 'Thyme roasted', price: 55, calories: 75, color: '#7D5C48', defaultIncluded: false, sortOrder: 4 },
  ];
  for (const layer of layers) {
    await prisma.burgerLayer.upsert({
      where: { slug: layer.slug },
      update: layer,
      create: layer,
    });
  }

  // 6. Seed 4 Physical Grocery Shop Sections
  const sections = [
    {
      slug: 'fresh-produce',
      title: 'Fresh Produce',
      fixtureType: 'Wooden Open Baskets',
      fixtureCode: 'Baskets A1–A6',
      subtitle: 'Farm vegetables, bright fruits & garden herbs',
      description: 'Hand-packed every morning in breathable slatted crates.',
      accent: 'green',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1100&q=85',
      subLabels: ['Vine Tomatoes', 'Avocados', 'Leafy Greens', 'Fresh Herbs'],
      sortOrder: 1,
    },
    {
      slug: 'meat-frozen',
      title: 'Meat & Frozen Foods',
      fixtureType: 'Glass-Door Freezer',
      fixtureCode: 'Freezer Unit B',
      subtitle: 'Chilled cuts, wild seafood & frozen staples',
      description: 'Compact -18°C glass-door freezer stocked daily.',
      accent: 'red',
      image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=1100&q=85',
      subLabels: ['Smash Patties', 'Chicken Fillets', 'Wild Salmon', 'Frozen Berries'],
      sortOrder: 2,
    },
    {
      slug: 'bakery',
      title: 'Bakery',
      fixtureType: 'Wooden Bread Racks',
      fixtureCode: 'Bakery Rack C',
      subtitle: 'Burger buns, sandwich bread & croissants',
      description: 'Warm small-batch loaves & buns baked every morning.',
      accent: 'orange',
      image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1100&q=85',
      subLabels: ['Brioche Buns', 'Sourdough', 'Croissants', 'Sandwich Bread'],
      sortOrder: 3,
    },
    {
      slug: 'grocery-essentials',
      title: 'Grocery Essentials',
      fixtureType: 'Wall Shelves & Racks',
      fixtureCode: 'Shelves D1–D6',
      subtitle: 'Sauces, cheese, flour, pasta, spices & oils',
      description: 'Tidy wall-mounted shelves stocked with pantry staples.',
      accent: 'amber',
      image: 'https://images.unsplash.com/photo-1534723452862-4c874018d66d?auto=format&fit=crop&w=1100&q=85',
      subLabels: ['Olive Oils', 'Sauces', 'Pasta & Flour', 'Cheeses & Spices'],
      sortOrder: 4,
    },
  ];
  const sectionMap = new Map<string, string>();
  for (const s of sections) {
    const rec = await prisma.grocerySection.upsert({
      where: { slug: s.slug },
      update: s,
      create: s,
    });
    sectionMap.set(s.slug, rec.id);
  }

  // 7. Seed 24 Grocery Products (Realistic Indian ₹ Pricing)
  const groceryProducts = [
    // Fresh Produce (6 items)
    { slug: 'heirloom-tomato-basket', sectionSlug: 'fresh-produce', categorySlug: 'grocery-produce', name: 'Heirloom Vine Tomatoes', fixtureSlot: 'Basket A1', shortDescription: 'Sweet sun-ripened vine tomatoes picked daily from local farms.', price: 48, pricePerUnitLabel: '₹96 / kg', unit: '500g basket', stockCount: 22, availability: AvailabilityStatus.IN_STOCK, rating: 4.9, reviewCount: 84, badge: 'Fresh Today', origin: 'Local Partner Farm', storageTip: 'Keep stem-side up at cool room temperature.', image: 'https://images.unsplash.com/photo-1546470427-e26264be0b11?auto=format&fit=crop&w=900&q=85', tags: ['Fresh', 'Produce'] },
    { slug: 'hass-avocados-pair', sectionSlug: 'fresh-produce', categorySlug: 'grocery-produce', name: 'Creamy Hass Avocados', fixtureSlot: 'Basket A2', shortDescription: 'Hand-checked ripe and ready-to-slice buttery avocados.', price: 199, pricePerUnitLabel: '₹99.5 / each', unit: 'Pack of 2', stockCount: 15, availability: AvailabilityStatus.IN_STOCK, rating: 4.8, reviewCount: 96, badge: 'Ripe Now', origin: 'Nilgiri Growers', storageTip: 'Refrigerate once gently soft.', image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=900&q=85', tags: ['Fresh', 'Produce'] },
    { slug: 'garden-basil-bunch', sectionSlug: 'fresh-produce', categorySlug: 'grocery-produce', name: 'Sweet Garden Basil', fixtureSlot: 'Basket A3', shortDescription: 'Fragrant greenhouse-grown basil with lush tender leaves.', price: 35, pricePerUnitLabel: '₹58 / 100g', unit: '60g bunch', stockCount: 8, availability: AvailabilityStatus.LOW_STOCK, rating: 4.9, reviewCount: 52, origin: 'Greenhouse 4', storageTip: 'Keep stems trimmed in a jar of cool water.', image: 'https://images.unsplash.com/photo-1618375569909-3c8616cf7733?auto=format&fit=crop&w=900&q=85', tags: ['Herb', 'Local'] },
    { slug: 'rainbow-bell-peppers', sectionSlug: 'fresh-produce', categorySlug: 'grocery-produce', name: 'Crisp Bell Pepper Trio', fixtureSlot: 'Basket A4', shortDescription: 'Sweet red, amber and yellow peppers ideal for grilling or roasting.', price: 110, pricePerUnitLabel: '₹36.7 / each', unit: 'Pack of 3', stockCount: 19, availability: AvailabilityStatus.IN_STOCK, rating: 4.7, reviewCount: 41, origin: 'Ooty Valley Farms', storageTip: 'Store dry in the crisper drawer.', image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=900&q=85', tags: ['Organic', 'Produce'] },
    { slug: 'fresh-broccoli-head', sectionSlug: 'fresh-produce', categorySlug: 'grocery-produce', name: 'Crisp Green Broccoli', fixtureSlot: 'Basket A5', shortDescription: 'Tight emerald florets packed with crunch for stir-fries & roasting.', price: 65, pricePerUnitLabel: '₹185 / kg', unit: '350g head', stockCount: 16, availability: AvailabilityStatus.IN_STOCK, rating: 4.8, reviewCount: 38, origin: 'Meadow Creek Farms', storageTip: 'Wrap loosely in a damp cloth inside the fridge.', image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=900&q=85', tags: ['Green', 'Produce'] },
    { slug: 'red-onions-bag', sectionSlug: 'fresh-produce', categorySlug: 'grocery-produce', name: 'Farm Red Onions', fixtureSlot: 'Basket A6', shortDescription: 'Crisp pungent everyday red onions sorted clean for kitchen prep.', price: 54, pricePerUnitLabel: '₹54 / kg', unit: '1kg net bag', stockCount: 32, availability: AvailabilityStatus.IN_STOCK, rating: 4.8, reviewCount: 74, origin: 'Nashik Farms', storageTip: 'Store in a cool, dry, ventilated basket.', image: 'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=900&q=85', tags: ['Everyday', 'Produce'] },

    // Meat & Frozen (6 items)
    { slug: 'wild-salmon-fillets', sectionSlug: 'meat-frozen', categorySlug: 'grocery-meat-frozen', name: 'Frozen Wild Salmon', fixtureSlot: 'Freezer Shelf 1', shortDescription: 'Flash-frozen center-cut fillets locked at peak freshness.', price: 599, pricePerUnitLabel: '₹1,497 / kg', unit: '400g pack', stockCount: 11, availability: AvailabilityStatus.IN_STOCK, rating: 4.8, reviewCount: 54, badge: 'Wild Caught', origin: 'Cold Water Catch', storageTip: 'Keep frozen at -18°C.', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=85', tags: ['Seafood', 'Frozen'] },
    { slug: 'smash-beef-patties-pack', sectionSlug: 'meat-frozen', categorySlug: 'grocery-meat-frozen', name: 'Grass-Fed Smash Patties', fixtureSlot: 'Freezer Shelf 2', shortDescription: 'Our exact Bunzo Kitchen coarse-ground patty blend for home skillets.', price: 349, pricePerUnitLabel: '₹87 / patty', unit: '4 patties (480g)', stockCount: 6, availability: AvailabilityStatus.LOW_STOCK, rating: 4.9, reviewCount: 138, badge: 'Kitchen Blend', origin: 'Pasture & Hearth', storageTip: 'Keep chilled or frozen.', image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=900&q=85', tags: ['Meat', 'Signature'] },
    { slug: 'free-range-chicken-breast', sectionSlug: 'meat-frozen', categorySlug: 'grocery-meat-frozen', name: 'Chicken Breast Fillets', fixtureSlot: 'Freezer Shelf 3', shortDescription: 'Tender air-chilled boneless fillets portioned and flash-frozen.', price: 249, pricePerUnitLabel: '₹498 / kg', unit: '500g pack', stockCount: 16, availability: AvailabilityStatus.IN_STOCK, rating: 4.8, reviewCount: 73, origin: 'Heritage Poultry', storageTip: 'Store frozen until ready to cook.', image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=900&q=85', tags: ['Chicken', 'Frozen'] },
    { slug: 'frozen-mixed-berries', sectionSlug: 'meat-frozen', categorySlug: 'grocery-meat-frozen', name: 'Orchard Mixed Berries', fixtureSlot: 'Freezer Drawer 4', shortDescription: 'Sweet blackberries, blueberries and raspberries frozen fresh.', price: 299, pricePerUnitLabel: '₹664 / kg', unit: '450g pouch', stockCount: 24, availability: AvailabilityStatus.IN_STOCK, rating: 4.9, reviewCount: 61, origin: 'Pine Ridge Orchards', storageTip: 'Reseal tightly in freezer.', image: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?auto=format&fit=crop&w=900&q=85', tags: ['Frozen', 'Fruit'] },
    { slug: 'frozen-chicken-nuggets', sectionSlug: 'meat-frozen', categorySlug: 'grocery-meat-frozen', name: 'Crispy Chicken Nuggets', fixtureSlot: 'Freezer Shelf 5', shortDescription: 'Golden crumb-coated nuggets ready to air-fry in 8 minutes.', price: 219, pricePerUnitLabel: '₹547 / kg', unit: '400g pack', stockCount: 18, availability: AvailabilityStatus.IN_STOCK, rating: 4.7, reviewCount: 89, origin: 'Bunzo Kitchen Frozen', storageTip: 'Cook straight from frozen.', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=900&q=85', tags: ['Chicken', 'Frozen'] },
    { slug: 'malai-paneer-cubes', sectionSlug: 'meat-frozen', categorySlug: 'grocery-meat-frozen', name: 'Chilled Malai Paneer', fixtureSlot: 'Chiller Shelf 6', shortDescription: 'Soft, rich cottage cheese block ideal for tikka, wraps & curries.', price: 115, pricePerUnitLabel: '₹575 / kg', unit: '200g block', stockCount: 21, availability: AvailabilityStatus.IN_STOCK, rating: 4.9, reviewCount: 144, badge: 'Daily Fresh', origin: 'Cloverfield Creamery', storageTip: 'Keep chilled at 2–4°C.', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=85', tags: ['Dairy', 'Veg'] },

    // Bakery (6 items)
    { slug: 'sesame-brioche-buns', sectionSlug: 'bakery', categorySlug: 'grocery-bakery', name: 'Sesame Brioche Buns', fixtureSlot: 'Rack C1', shortDescription: 'Pillowy golden burger buns brushed with butter & toasted sesame.', price: 119, pricePerUnitLabel: '₹29.75 / bun', unit: 'Pack of 4', stockCount: 14, availability: AvailabilityStatus.IN_STOCK, rating: 4.9, reviewCount: 112, badge: 'Warm Rack', origin: 'Bunzo Bakehouse', storageTip: 'Toast cut-side down in butter.', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85', tags: ['Bakery', 'Signature'] },
    { slug: 'country-sourdough-loaf', sectionSlug: 'bakery', categorySlug: 'grocery-bakery', name: 'Country Crust Sourdough', fixtureSlot: 'Rack C2', shortDescription: '48-hour naturally fermented loaf with crackling golden crust.', price: 189, pricePerUnitLabel: '₹290 / kg', unit: '650g loaf', stockCount: 7, availability: AvailabilityStatus.LOW_STOCK, rating: 4.9, reviewCount: 89, badge: 'Fresh Baked', origin: 'Bunzo Bakehouse', storageTip: 'Wrap in a linen bread bag.', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85', tags: ['Bakery', 'Sourdough'] },
    { slug: 'butter-croissants-box', sectionSlug: 'bakery', categorySlug: 'grocery-bakery', name: 'Flaky Butter Croissants', fixtureSlot: 'Rack C3', shortDescription: 'Hand-laminated cultured butter croissants baked crisp.', price: 149, pricePerUnitLabel: '₹74.5 / each', unit: 'Box of 2', stockCount: 12, availability: AvailabilityStatus.IN_STOCK, rating: 4.8, reviewCount: 104, origin: 'Bunzo Bakehouse', storageTip: 'Warm 3 min at 180°C.', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85', tags: ['Bakery', 'Pastry'] },
    { slug: 'soft-sandwich-bread', sectionSlug: 'bakery', categorySlug: 'grocery-bakery', name: 'Honey Oat Sandwich Loaf', fixtureSlot: 'Rack C4', shortDescription: 'Thick-sliced everyday sandwich loaf sweetened with honey.', price: 79, pricePerUnitLabel: '₹143 / kg', unit: '550g loaf', stockCount: 18, availability: AvailabilityStatus.IN_STOCK, rating: 4.7, reviewCount: 64, origin: 'Bunzo Bakehouse', storageTip: 'Store cool and sealed.', image: 'https://images.unsplash.com/photo-1598373182133-52452f7691ef?auto=format&fit=crop&w=900&q=85', tags: ['Bakery', 'Everyday'] },
    { slug: 'garlic-herb-baguette', sectionSlug: 'bakery', categorySlug: 'grocery-bakery', name: 'Crispy Garlic Baguette', fixtureSlot: 'Rack C5', shortDescription: 'Classic crusty French stick finished with roasted garlic butter.', price: 99, pricePerUnitLabel: '₹330 / kg', unit: '300g stick', stockCount: 10, availability: AvailabilityStatus.IN_STOCK, rating: 4.8, reviewCount: 57, origin: 'Bunzo Bakehouse', storageTip: 'Best served warm beside pasta.', image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=900&q=85', tags: ['Bakery', 'Bread'] },
    { slug: 'choco-chip-muffins', sectionSlug: 'bakery', categorySlug: 'grocery-bakery', name: 'Dark Choco Muffins', fixtureSlot: 'Rack C6', shortDescription: 'Tall bakery-style muffins studded with dark chocolate chunks.', price: 129, pricePerUnitLabel: '₹64.5 / each', unit: 'Pack of 2', stockCount: 15, availability: AvailabilityStatus.IN_STOCK, rating: 4.9, reviewCount: 72, origin: 'Bunzo Bakehouse', storageTip: 'Keep airtight up to 3 days.', image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=900&q=85', tags: ['Bakery', 'Sweet'] },

    // Grocery Essentials (6 items)
    { slug: 'extra-virgin-olive-oil', sectionSlug: 'grocery-essentials', categorySlug: 'grocery-essentials', name: 'Cold-Pressed Olive Oil', fixtureSlot: 'Shelf D1', shortDescription: 'Single-estate extra virgin olive oil for roasting & dipping.', price: 499, pricePerUnitLabel: '₹99.8 / 100ml', unit: '500ml bottle', stockCount: 17, availability: AvailabilityStatus.IN_STOCK, rating: 4.8, reviewCount: 67, badge: 'Pantry Pick', origin: 'Solis Grove', storageTip: 'Store capped away from sunlight.', image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=900&q=85', tags: ['Oils', 'Pantry'] },
    { slug: 'bunzo-ember-sauce-bottle', sectionSlug: 'grocery-essentials', categorySlug: 'grocery-essentials', name: 'Bunzo Ember Sauce', fixtureSlot: 'Shelf D2', shortDescription: 'Our famous smoky roasted-pepper burger sauce bottled for home.', price: 189, pricePerUnitLabel: '₹67.5 / 100ml', unit: '280ml bottle', stockCount: 9, availability: AvailabilityStatus.LOW_STOCK, rating: 5.0, reviewCount: 159, badge: 'House Bottled', origin: 'Bunzo Kitchen', storageTip: 'Refrigerate after opening.', image: 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&w=900&q=85', tags: ['Sauces', 'Signature'] },
    { slug: 'aged-cheddar-block', sectionSlug: 'grocery-essentials', categorySlug: 'grocery-essentials', name: 'Farmhouse Aged Cheddar', fixtureSlot: 'Shelf D3', shortDescription: 'Sharp cave-aged cheddar with crystalline bite & smooth melt.', price: 249, pricePerUnitLabel: '₹996 / kg', unit: '250g wedge', stockCount: 13, availability: AvailabilityStatus.IN_STOCK, rating: 4.9, reviewCount: 77, origin: 'Cloverfield Creamery', storageTip: 'Wrap in parchment in fridge.', image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=900&q=85', tags: ['Cheese', 'Dairy'] },
    { slug: 'bronze-cut-rigatoni', sectionSlug: 'grocery-essentials', categorySlug: 'grocery-essentials', name: 'Artisan Bronze Rigatoni', fixtureSlot: 'Shelf D4', shortDescription: 'Slow-dried durum wheat pasta with ridged sauce-hugging texture.', price: 165, pricePerUnitLabel: '₹330 / kg', unit: '500g box', stockCount: 28, availability: AvailabilityStatus.IN_STOCK, rating: 4.8, reviewCount: 48, origin: 'Molino Del Sole', storageTip: 'Boil 10 min for al dente.', image: 'https://images.unsplash.com/photo-1551462147-ff29053bfc14?auto=format&fit=crop&w=900&q=85', tags: ['Pasta', 'Pantry'] },
    { slug: 'smoked-paprika-jar', sectionSlug: 'grocery-essentials', categorySlug: 'grocery-essentials', name: 'Smoked Paprika Spice', fixtureSlot: 'Shelf D5', shortDescription: 'Rich wood-smoked paprika powder used on our crispy ember fries.', price: 129, pricePerUnitLabel: '₹129 / 100g', unit: '100g glass jar', stockCount: 20, availability: AvailabilityStatus.IN_STOCK, rating: 4.9, reviewCount: 62, origin: 'Spice Route Co.', storageTip: 'Keep tightly sealed in dry pantry.', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=85', tags: ['Spices', 'Pantry'] },
    { slug: 'raw-wildflower-honey', sectionSlug: 'grocery-essentials', categorySlug: 'grocery-essentials', name: 'Raw Wildflower Honey', fixtureSlot: 'Shelf D6', shortDescription: 'Unfiltered golden floral honey ideal for toast, glazes & teas.', price: 279, pricePerUnitLabel: '₹797 / kg', unit: '350g jar', stockCount: 14, availability: AvailabilityStatus.IN_STOCK, rating: 4.9, reviewCount: 91, origin: 'Coorg Apiaries', storageTip: 'Store at room temperature.', image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=900&q=85', tags: ['Honey', 'Pantry'] },
  ];

  for (const { sectionSlug, categorySlug, ...item } of groceryProducts) {
    const sectionId = sectionMap.get(sectionSlug)!;
    const categoryId = categoryMap.get(categorySlug)!;
    await prisma.groceryProduct.upsert({
      where: { slug: item.slug },
      update: { ...item, sectionId, categoryId },
      create: { ...item, sectionId, categoryId },
    });
  }

  console.log('✅ Indian ₹ BUNZO database seeded!');
  console.log('   24 Restaurant items · 27 Burger layers · 4 Grocery sections · 24 Grocery items · 3 Promos');
}

main()
  .catch((err) => {
    console.error('❌ Seed error:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
