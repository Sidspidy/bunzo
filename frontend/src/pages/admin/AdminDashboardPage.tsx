import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Boxes,
  DollarSign,
  FolderKanban,
  LayoutDashboard,
  MapPin,
  Minus,
  Plus,
  ReceiptText,
  Settings,
  ShoppingBag,
  Store,
  Tag,
  Trash2,
  Users,
  UtensilsCrossed,
  Star,
} from 'lucide-react';
import { useAdminStore } from '@/store/adminStore';
import { useOrderStore, type OrderStatus } from '@/store/orderStore';
import { useUIStore } from '@/store/uiStore';
import { GROCERY_FIXTURES } from '@/data/grocery';
import { HERO_MEDIA } from '@/data/catalog';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { cn, formatCurrency } from '@/lib/utils';

type AdminTab =
  | 'overview'
  | 'restaurant'
  | 'grocery'
  | 'categories'
  | 'sections'
  | 'orders'
  | 'inventory'
  | 'customers'
  | 'promotions'
  | 'settings';

const NAV_ITEMS: { id: AdminTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'restaurant', label: 'Restaurant Menu', icon: UtensilsCrossed },
  { id: 'grocery', label: 'Grocery Products', icon: Store },
  { id: 'categories', label: 'Categories', icon: FolderKanban },
  { id: 'sections', label: 'Grocery Sections', icon: MapPin },
  { id: 'orders', label: 'Orders', icon: ReceiptText },
  { id: 'inventory', label: 'Inventory', icon: Boxes },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'promotions', label: 'Promotions', icon: Tag },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const WEEKLY_SALES = [
  { day: 'Mon', restaurant: 420, grocery: 190 },
  { day: 'Tue', restaurant: 380, grocery: 240 },
  { day: 'Wed', restaurant: 510, grocery: 260 },
  { day: 'Thu', restaurant: 640, grocery: 310 },
  { day: 'Fri', restaurant: 890, grocery: 410 },
  { day: 'Sat', restaurant: 1020, grocery: 540 },
  { day: 'Sun', restaurant: 810, grocery: 470 },
];

export function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryDomain, setNewCategoryDomain] = useState<'restaurant' | 'grocery'>('restaurant');
  const [newPromoCode, setNewPromoCode] = useState('');
  const [newPromoLabel, setNewPromoLabel] = useState('');
  const [newPromoValue, setNewPromoValue] = useState('15');

  const menuItems = useAdminStore((s) => s.menuItems);
  const groceryItems = useAdminStore((s) => s.groceryItems);
  const categories = useAdminStore((s) => s.categories);
  const customers = useAdminStore((s) => s.customers);
  const promos = useAdminStore((s) => s.promos);
  const settings = useAdminStore((s) => s.settings);
  const toggleMenuAvailability = useAdminStore((s) => s.toggleMenuAvailability);
  const deleteMenuItem = useAdminStore((s) => s.deleteMenuItem);
  const deleteGroceryItem = useAdminStore((s) => s.deleteGroceryItem);
  const updateGroceryStock = useAdminStore((s) => s.updateGroceryStock);
  const addCategory = useAdminStore((s) => s.addCategory);
  const togglePromo = useAdminStore((s) => s.togglePromo);
  const addPromo = useAdminStore((s) => s.addPromo);
  const updateSettings = useAdminStore((s) => s.updateSettings);

  const orders = useOrderStore((s) => s.orders);
  const updateOrderStatus = useOrderStore((s) => s.updateOrderStatus);
  const pushToast = useUIStore((s) => s.pushToast);

  const metrics = useMemo(() => {
    const liveRevenue = orders.reduce((s, o) => s + o.total, 0);
    const totalRestaurantWeekly = WEEKLY_SALES.reduce((s, d) => s + d.restaurant, 0);
    const totalGroceryWeekly = WEEKLY_SALES.reduce((s, d) => s + d.grocery, 0);
    const totalRevenue = totalRestaurantWeekly + totalGroceryWeekly + liveRevenue;
    const restaurantPct = Math.round(
      (totalRestaurantWeekly / (totalRestaurantWeekly + totalGroceryWeekly)) * 100,
    );
    return {
      totalOrders: 32 + orders.length,
      totalRevenue,
      totalCustomers: customers.length + 148,
      restaurantPct,
      groceryPct: 100 - restaurantPct,
      lowStockCount: groceryItems.filter((g) => g.stockCount <= 8).length,
    };
  }, [orders, customers, groceryItems]);

  const maxBarValue = Math.max(...WEEKLY_SALES.map((d) => d.restaurant + d.grocery));

  return (
    <div className="min-h-screen bg-[#FFF7EB] text-[#33251F] flex flex-col lg:flex-row">
      {/* Dark Espresso Sidebar */}
      <aside className="lg:w-72 shrink-0 bg-[#33251F] text-[#FFF7EB] flex flex-col border-b lg:border-b-0 lg:border-r border-white/10">
        <div className="p-6 flex items-center justify-between lg:justify-start gap-3 border-b border-white/10">
          <Link to="/" className="inline-flex items-center gap-2.5 bg-[#FFF7EB] rounded-2xl px-3 py-1.5">
            <img src={HERO_MEDIA.mascotLogo} alt="Bunzo" className="h-9 w-auto object-contain" />
          </Link>
          <div>
            <p className="font-display text-sm font-bold leading-tight">Admin Portal</p>
            <p className="text-[11px] text-[#E6D6C3]">Operations Console</p>
          </div>
        </div>

        <nav
          aria-label="Admin sections"
          className="flex lg:flex-col overflow-x-auto lg:overflow-x-visible no-scrollbar gap-1 p-3 lg:p-4 flex-1"
        >
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={cn(
                  'relative flex items-center gap-3 px-4 py-2.5 rounded-2xl text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0',
                  isActive
                    ? 'bg-[#F47B35] text-white shadow-warm-sm'
                    : 'text-[#E6D6C3] hover:bg-white/10 hover:text-white',
                )}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        <div className="hidden lg:block p-4 border-t border-white/10">
          <Link to="/">
            <Button variant="primary" size="sm" fullWidth>
              <ArrowLeft className="w-4 h-4" />
              Back to Storefront
            </Button>
          </Link>
        </div>
      </aside>

      {/* Main Admin Workspace */}
      <main className="flex-1 min-w-0 p-5 sm:p-8 lg:p-10 space-y-8 overflow-y-auto">
        {/* Top Bar */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5D3B8]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F47B35]">
              BUNZO Management
            </p>
            <h1 className="font-display text-3xl font-bold text-[#33251F] mt-0.5">
              {NAV_ITEMS.find((n) => n.id === activeTab)?.label}
            </h1>
          </div>
          <div className="flex items-center gap-2.5">
            <Badge variant="green">API Target: {settings.apiBaseUrl}</Badge>
            <Link to="/" className="lg:hidden">
              <Button variant="dark" size="sm">Storefront</Button>
            </Link>
          </div>
        </header>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="space-y-7"
        >
          {/* 1. OVERVIEW */}
          {activeTab === 'overview' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                {[
                  { label: 'Total Orders', value: metrics.totalOrders.toString(), sub: `${orders.length} from live bag`, icon: ShoppingBag, color: 'bg-[#F47B35]/15 text-[#C65214]' },
                  { label: 'Total Revenue', value: formatCurrency(metrics.totalRevenue), sub: 'Last 7 days + live', icon: DollarSign, color: 'bg-[#7DA76C]/18 text-[#416534]' },
                  { label: 'Customers', value: metrics.totalCustomers.toString(), sub: 'Active neighbourhood', icon: Users, color: 'bg-[#33251F]/10 text-[#33251F]' },
                  { label: 'Low Stock Alerts', value: metrics.lowStockCount.toString(), sub: 'Grocery items ≤ 8 qty', icon: Boxes, color: 'bg-[#D94C36]/14 text-[#A92D1A]' },
                ].map(({ label, value, sub, icon: Icon, color }) => (
                  <div
                    key={label}
                    className="bg-white rounded-[26px] p-5 border border-[#EFE2CE] shadow-warm-sm flex items-start justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs font-semibold text-[#806D61]">{label}</p>
                      <p className="font-display text-3xl font-bold text-[#33251F] mt-1">{value}</p>
                      <p className="text-xs text-[#806D61] mt-1">{sub}</p>
                    </div>
                    <span className={cn('h-11 w-11 rounded-2xl flex items-center justify-center shrink-0', color)}>
                      <Icon className="w-5 h-5" />
                    </span>
                  </div>
                ))}
              </div>

              {/* Sales Chart & Restaurant vs Grocery Split */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                <div className="xl:col-span-8 bg-white rounded-[28px] p-6 border border-[#EFE2CE] shadow-warm-sm space-y-6">
                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <div>
                      <h2 className="font-display text-xl font-bold text-[#33251F]">Weekly Sales</h2>
                      <p className="text-xs text-[#806D61]">Restaurant Kitchen vs Grocery Shop</p>
                    </div>
                    <div className="flex items-center gap-4 text-xs font-semibold">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-full bg-[#F47B35]" />
                        Restaurant
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-full bg-[#7DA76C]" />
                        Grocery
                      </span>
                    </div>
                  </div>

                  <div className="h-56 flex items-end justify-between gap-3 sm:gap-5 pt-4">
                    {WEEKLY_SALES.map((day) => {
                      const total = day.restaurant + day.grocery;
                      const heightPct = Math.round((total / maxBarValue) * 100);
                      const restPct = Math.round((day.restaurant / total) * 100);
                      return (
                        <div key={day.day} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                          <span className="text-[10px] font-bold text-[#806D61]">${total}</span>
                          <div
                            className="w-full max-w-[44px] rounded-2xl overflow-hidden flex flex-col justify-end shadow-warm-sm"
                            style={{ height: `${heightPct}%` }}
                          >
                            <div className="w-full bg-[#7DA76C]" style={{ height: `${100 - restPct}%` }} />
                            <div className="w-full bg-[#F47B35]" style={{ height: `${restPct}%` }} />
                          </div>
                          <span className="text-xs font-semibold text-[#33251F]">{day.day}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Split Card */}
                <div className="xl:col-span-4 bg-white rounded-[28px] p-6 border border-[#EFE2CE] shadow-warm-sm flex flex-col justify-between space-y-6">
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#33251F]">Sales Split</h2>
                    <p className="text-xs text-[#806D61]">Share of total order volume</p>
                  </div>

                  <div className="space-y-4">
                    <div className="h-5 w-full rounded-full overflow-hidden flex bg-[#F8EBD7]">
                      <div className="bg-[#F47B35]" style={{ width: `${metrics.restaurantPct}%` }} />
                      <div className="bg-[#7DA76C]" style={{ width: `${metrics.groceryPct}%` }} />
                    </div>

                    <div className="space-y-2.5 text-sm">
                      <div className="flex justify-between items-center bg-[#F8EBD7]/70 rounded-2xl px-4 py-3">
                        <span className="font-semibold text-[#C65214]">Bunzo Restaurant</span>
                        <span className="font-display text-lg font-bold">{metrics.restaurantPct}%</span>
                      </div>
                      <div className="flex justify-between items-center bg-[#7DA76C]/14 rounded-2xl px-4 py-3">
                        <span className="font-semibold text-[#416534]">Grocery Shop</span>
                        <span className="font-display text-lg font-bold">{metrics.groceryPct}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Popular Products */}
              <div className="bg-white rounded-[28px] p-6 border border-[#EFE2CE] shadow-warm-sm space-y-4">
                <h2 className="font-display text-xl font-bold text-[#33251F]">Popular Products</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {menuItems.slice(0, 4).map((item) => (
                    <div key={item.id} className="flex items-center gap-3 p-3 rounded-2xl bg-[#FFF7EB] border border-[#EFE2CE]">
                      <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold truncate">{item.name}</p>
                        <p className="text-xs text-[#806D61] flex items-center gap-1">
                          <Star className="w-3 h-3 fill-[#F5B52E] text-[#F5B52E]" />
                          {item.rating.toFixed(1)} · {formatCurrency(item.price)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* 2. RESTAURANT MENU MANAGEMENT */}
          {activeTab === 'restaurant' && (
            <div className="bg-white rounded-[28px] border border-[#EFE2CE] shadow-warm-sm overflow-hidden">
              <div className="p-6 border-b border-[#EFE2CE] flex items-center justify-between">
                <p className="text-sm text-[#806D61]">{menuItems.length} dishes on menu</p>
                <Link to="/burger-builder">
                  <Button variant="dark" size="sm">Open Burger Builder</Button>
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-[#F8EBD7] text-xs uppercase tracking-wider text-[#5C4A3F]">
                    <tr>
                      <th className="px-5 py-3.5">Dish</th>
                      <th className="px-5 py-3.5">Category</th>
                      <th className="px-5 py-3.5">Price</th>
                      <th className="px-5 py-3.5">Featured</th>
                      <th className="px-5 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F4E8D6]">
                    {menuItems.map((item) => (
                      <tr key={item.id} className="hover:bg-[#FFF7EB]/70">
                        <td className="px-5 py-3.5 flex items-center gap-3">
                          <img src={item.image} alt={item.name} className="w-11 h-11 rounded-xl object-cover" />
                          <span className="font-display font-bold">{item.name}</span>
                        </td>
                        <td className="px-5 py-3.5">{item.category}</td>
                        <td className="px-5 py-3.5 font-semibold">{formatCurrency(item.price)}</td>
                        <td className="px-5 py-3.5">
                          <button
                            type="button"
                            onClick={() => toggleMenuAvailability(item.id)}
                            className="cursor-pointer"
                          >
                            <Badge variant={item.isPopular ? 'orange' : 'cream'}>
                              {item.isPopular ? 'Popular' : 'Standard'}
                            </Badge>
                          </button>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              deleteMenuItem(item.id);
                              pushToast({ title: `Removed ${item.name}`, accent: 'red' });
                            }}
                            className="p-2 text-[#806D61] hover:text-[#D94C36] cursor-pointer"
                            aria-label={`Delete ${item.name}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 3. GROCERY PRODUCT MANAGEMENT */}
          {activeTab === 'grocery' && (
            <div className="bg-white rounded-[28px] border border-[#EFE2CE] shadow-warm-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-[#7DA76C]/15 text-xs uppercase tracking-wider text-[#416534]">
                    <tr>
                      <th className="px-5 py-3.5">Product</th>
                      <th className="px-5 py-3.5">Fixture</th>
                      <th className="px-5 py-3.5">Unit</th>
                      <th className="px-5 py-3.5">Price</th>
                      <th className="px-5 py-3.5">Status</th>
                      <th className="px-5 py-3.5 text-right">Remove</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F4E8D6]">
                    {groceryItems.map((item) => (
                      <tr key={item.id} className="hover:bg-[#FFF7EB]/70">
                        <td className="px-5 py-3.5 flex items-center gap-3">
                          <img src={item.image} alt={item.name} className="w-11 h-11 rounded-xl object-cover" />
                          <span className="font-display font-bold">{item.name}</span>
                        </td>
                        <td className="px-5 py-3.5">{item.fixtureSlot}</td>
                        <td className="px-5 py-3.5 text-[#806D61]">{item.unit}</td>
                        <td className="px-5 py-3.5 font-semibold">{formatCurrency(item.price)}</td>
                        <td className="px-5 py-3.5">
                          <Badge
                            variant={
                              item.availability === 'in-stock'
                                ? 'green'
                                : item.availability === 'low-stock'
                                  ? 'orange'
                                  : 'red'
                            }
                          >
                            {item.availability}
                          </Badge>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              deleteGroceryItem(item.id);
                              pushToast({ title: `Removed ${item.name}`, accent: 'red' });
                            }}
                            className="p-2 text-[#806D61] hover:text-[#D94C36] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 4. CATEGORY MANAGEMENT */}
          {activeTab === 'categories' && (
            <div className="space-y-6">
              <div className="bg-white rounded-[28px] p-6 border border-[#EFE2CE] shadow-warm-sm flex flex-col sm:flex-row gap-3">
                <input
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  placeholder="New category name (e.g. Smoothies)"
                  className="flex-1 h-11 rounded-full bg-[#FFF7EB] border border-[#E5D3B8] px-4 text-sm focus:outline-none focus:border-[#F47B35]"
                />
                <select
                  value={newCategoryDomain}
                  onChange={(e) => setNewCategoryDomain(e.target.value as 'restaurant' | 'grocery')}
                  className="h-11 rounded-full bg-[#FFF7EB] border border-[#E5D3B8] px-4 text-sm"
                >
                  <option value="restaurant">Restaurant</option>
                  <option value="grocery">Grocery</option>
                </select>
                <Button
                  variant="dark"
                  onClick={() => {
                    if (!newCategoryName.trim()) return;
                    addCategory(newCategoryName, newCategoryDomain);
                    setNewCategoryName('');
                    pushToast({ title: 'Category added!', accent: 'green' });
                  }}
                >
                  <Plus className="w-4 h-4" />
                  Add Category
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {categories.map((cat) => (
                  <div
                    key={cat.id}
                    className="bg-white rounded-2xl p-5 border border-[#EFE2CE] shadow-warm-sm flex items-center justify-between"
                  >
                    <div>
                      <p className="font-display font-bold text-lg">{cat.name}</p>
                      <p className="text-xs text-[#806D61]">{cat.itemCount} items</p>
                    </div>
                    <Badge variant={cat.domain === 'grocery' ? 'green' : 'orange'}>
                      {cat.domain}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. GROCERY SECTION MANAGEMENT */}
          {activeTab === 'sections' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {GROCERY_FIXTURES.map((fixture) => (
                <div
                  key={fixture.id}
                  className="bg-white rounded-[28px] overflow-hidden border border-[#EFE2CE] shadow-warm-sm flex flex-col"
                >
                  <img src={fixture.image} alt={fixture.title} className="h-44 w-full object-cover" />
                  <div className="p-6 space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-xl font-bold">{fixture.title}</h3>
                      <Badge variant="green">{fixture.fixtureCode}</Badge>
                    </div>
                    <p className="text-xs font-semibold text-[#806D61]">{fixture.fixtureType}</p>
                    <p className="text-sm text-[#5C4A3F]">{fixture.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 6. ORDERS MANAGEMENT */}
          {activeTab === 'orders' && (
            <div className="bg-white rounded-[28px] border border-[#EFE2CE] shadow-warm-sm overflow-hidden">
              {orders.length === 0 ? (
                <div className="p-12 text-center space-y-3">
                  <p className="font-display text-xl font-bold">No live orders placed yet</p>
                  <p className="text-sm text-[#806D61]">
                    Complete a simulated checkout in the storefront and it will appear here immediately!
                  </p>
                  <Link to="/restaurant">
                    <Button variant="dark" size="sm">Place a Demo Order</Button>
                  </Link>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-[#F8EBD7] text-xs uppercase tracking-wider text-[#5C4A3F]">
                      <tr>
                        <th className="px-5 py-3.5">Order #</th>
                        <th className="px-5 py-3.5">Customer</th>
                        <th className="px-5 py-3.5">Items</th>
                        <th className="px-5 py-3.5">Total</th>
                        <th className="px-5 py-3.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F4E8D6]">
                      {orders.map((order) => (
                        <tr key={order.orderNumber}>
                          <td className="px-5 py-3.5 font-display font-bold text-[#F47B35]">
                            {order.orderNumber}
                          </td>
                          <td className="px-5 py-3.5">{order.customer.fullName}</td>
                          <td className="px-5 py-3.5">{order.items.length}</td>
                          <td className="px-5 py-3.5 font-bold">{formatCurrency(order.total)}</td>
                          <td className="px-5 py-3.5">
                            <select
                              value={order.status}
                              onChange={(e) => {
                                updateOrderStatus(order.orderNumber, e.target.value as OrderStatus);
                                pushToast({ title: `Updated ${order.orderNumber}`, accent: 'green' });
                              }}
                              className="h-9 rounded-full bg-[#FFF7EB] border border-[#E5D3B8] px-3 text-xs font-semibold"
                            >
                              <option value="confirmed">Confirmed</option>
                              <option value="preparing">Preparing</option>
                              <option value="out-for-delivery">Out for Delivery</option>
                              <option value="delivered">Delivered</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* 7. INVENTORY MANAGEMENT */}
          {activeTab === 'inventory' && (
            <div className="bg-white rounded-[28px] border border-[#EFE2CE] shadow-warm-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-[#F8EBD7] text-xs uppercase tracking-wider text-[#5C4A3F]">
                    <tr>
                      <th className="px-5 py-3.5">Grocery Item</th>
                      <th className="px-5 py-3.5">Fixture Slot</th>
                      <th className="px-5 py-3.5">Status</th>
                      <th className="px-5 py-3.5 text-right">Stock Control</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F4E8D6]">
                    {groceryItems.map((item) => (
                      <tr key={item.id}>
                        <td className="px-5 py-3.5 font-display font-bold">{item.name}</td>
                        <td className="px-5 py-3.5 text-[#806D61]">{item.fixtureSlot}</td>
                        <td className="px-5 py-3.5">
                          <Badge
                            variant={
                              item.availability === 'in-stock'
                                ? 'green'
                                : item.availability === 'low-stock'
                                  ? 'orange'
                                  : 'red'
                            }
                          >
                            {item.availability}
                          </Badge>
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => updateGroceryStock(item.id, item.stockCount - 1)}
                              className="h-8 w-8 rounded-full bg-[#F8EBD7] flex items-center justify-center cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="min-w-[32px] text-center font-display font-bold">
                              {item.stockCount}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateGroceryStock(item.id, item.stockCount + 1)}
                              className="h-8 w-8 rounded-full bg-[#F8EBD7] flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 8. CUSTOMER MANAGEMENT */}
          {activeTab === 'customers' && (
            <div className="bg-white rounded-[28px] border border-[#EFE2CE] shadow-warm-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-[#F8EBD7] text-xs uppercase tracking-wider text-[#5C4A3F]">
                    <tr>
                      <th className="px-5 py-3.5">Customer</th>
                      <th className="px-5 py-3.5">Email</th>
                      <th className="px-5 py-3.5">Orders</th>
                      <th className="px-5 py-3.5">Total Spent</th>
                      <th className="px-5 py-3.5">Joined</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F4E8D6]">
                    {customers.map((c) => (
                      <tr key={c.id}>
                        <td className="px-5 py-3.5 font-display font-bold">{c.name}</td>
                        <td className="px-5 py-3.5 text-[#806D61]">{c.email}</td>
                        <td className="px-5 py-3.5">{c.ordersCount}</td>
                        <td className="px-5 py-3.5 font-bold">{formatCurrency(c.totalSpent)}</td>
                        <td className="px-5 py-3.5 text-[#806D61]">{c.joinedAt}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 9. PROMOTIONS */}
          {activeTab === 'promotions' && (
            <div className="space-y-6">
              <div className="bg-white rounded-[28px] p-6 border border-[#EFE2CE] shadow-warm-sm grid grid-cols-1 sm:grid-cols-4 gap-3">
                <input
                  value={newPromoCode}
                  onChange={(e) => setNewPromoCode(e.target.value)}
                  placeholder="CODE (e.g. WEEKEND15)"
                  className="h-11 rounded-full bg-[#FFF7EB] border border-[#E5D3B8] px-4 text-sm uppercase"
                />
                <input
                  value={newPromoLabel}
                  onChange={(e) => setNewPromoLabel(e.target.value)}
                  placeholder="Description"
                  className="h-11 rounded-full bg-[#FFF7EB] border border-[#E5D3B8] px-4 text-sm"
                />
                <input
                  type="number"
                  value={newPromoValue}
                  onChange={(e) => setNewPromoValue(e.target.value)}
                  placeholder="% off"
                  className="h-11 rounded-full bg-[#FFF7EB] border border-[#E5D3B8] px-4 text-sm"
                />
                <Button
                  variant="dark"
                  onClick={() => {
                    if (!newPromoCode.trim()) return;
                    addPromo({
                      code: newPromoCode.trim().toUpperCase(),
                      label: newPromoLabel.trim() || `${newPromoValue}% off order`,
                      type: 'percent',
                      value: Number(newPromoValue) || 10,
                      isActive: true,
                    });
                    setNewPromoCode('');
                    setNewPromoLabel('');
                    pushToast({ title: 'Promotion created!', accent: 'green' });
                  }}
                >
                  Create Promo
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {promos.map((p) => (
                  <div
                    key={p.code}
                    className="bg-white rounded-2xl p-5 border border-[#EFE2CE] shadow-warm-sm space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-lg font-bold text-[#F47B35]">{p.code}</span>
                      <button type="button" onClick={() => togglePromo(p.code)} className="cursor-pointer">
                        <Badge variant={p.isActive ? 'green' : 'cream'}>
                          {p.isActive ? 'Active' : 'Paused'}
                        </Badge>
                      </button>
                    </div>
                    <p className="text-sm text-[#5C4A3F]">{p.label}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 10. SETTINGS */}
          {activeTab === 'settings' && (
            <div className="bg-white rounded-[28px] p-6 sm:p-8 border border-[#EFE2CE] shadow-warm-sm max-w-2xl space-y-5">
              <div>
                <label className="block text-xs font-semibold text-[#5C4A3F] mb-1.5">Store Name</label>
                <input
                  value={settings.storeName}
                  onChange={(e) => updateSettings({ storeName: e.target.value })}
                  className="w-full h-11 rounded-2xl bg-[#FFF7EB] border border-[#E5D3B8] px-4 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5C4A3F] mb-1.5">Store Address</label>
                <input
                  value={settings.storeAddress}
                  onChange={(e) => updateSettings({ storeAddress: e.target.value })}
                  className="w-full h-11 rounded-2xl bg-[#FFF7EB] border border-[#E5D3B8] px-4 text-sm"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#5C4A3F] mb-1.5">Open Hours</label>
                  <input
                    value={settings.openHours}
                    onChange={(e) => updateSettings({ openHours: e.target.value })}
                    className="w-full h-11 rounded-2xl bg-[#FFF7EB] border border-[#E5D3B8] px-4 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5C4A3F] mb-1.5">
                    Free Delivery Threshold ($)
                  </label>
                  <input
                    type="number"
                    value={settings.freeDeliveryThreshold}
                    onChange={(e) =>
                      updateSettings({ freeDeliveryThreshold: Number(e.target.value) || 0 })
                    }
                    className="w-full h-11 rounded-2xl bg-[#FFF7EB] border border-[#E5D3B8] px-4 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5C4A3F] mb-1.5">
                  Backend API Base URL
                </label>
                <input
                  value={settings.apiBaseUrl}
                  onChange={(e) => updateSettings({ apiBaseUrl: e.target.value })}
                  className="w-full h-11 rounded-2xl bg-[#FFF7EB] border border-[#E5D3B8] px-4 text-sm font-mono"
                />
              </div>
              <Button
                variant="dark"
                onClick={() => pushToast({ title: 'Settings saved!', accent: 'green' })}
              >
                Save Settings
              </Button>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
}
