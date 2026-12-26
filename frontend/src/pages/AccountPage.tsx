import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  User,
  MapPin,
  ReceiptText,
  Settings,
  LogOut,
  Plus,
  Trash2,
  ShieldCheck,
  Heart,
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';
import { bunzoApi } from '@/lib/api';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn, formatCurrency } from '@/lib/utils';

type AccountTab = 'profile' | 'addresses' | 'orders' | 'settings';

export function AccountPage() {
  const user = useAuthStore((s) => s.user);
  const updateUser = useAuthStore((s) => s.updateUser);
  const logout = useAuthStore((s) => s.logout);
  const pushToast = useUIStore((s) => s.pushToast);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [tab, setTab] = useState<AccountTab>('profile');
  const [fullName, setFullName] = useState(user?.fullName ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');

  // New address state
  const [addrLabel, setAddrLabel] = useState('Home');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');

  const { data: addresses = [] } = useQuery({
    queryKey: ['my-addresses'],
    queryFn: () => bunzoApi.getAddresses(),
    enabled: Boolean(user),
  });

  const { data: orders = [] } = useQuery({
    queryKey: ['my-orders'],
    queryFn: () => bunzoApi.getMyOrders(),
    enabled: Boolean(user),
  });

  const profileMutation = useMutation({
    mutationFn: () => bunzoApi.updateProfile({ fullName, phone }),
    onSuccess: (updated) => {
      updateUser(updated);
      pushToast({ title: 'Profile updated!', accent: 'green' });
    },
    onError: (err) => {
      pushToast({
        title: 'Update failed',
        subtitle: err instanceof Error ? err.message : undefined,
        accent: 'red',
      });
    },
  });

  const addAddressMutation = useMutation({
    mutationFn: () =>
      bunzoApi.addAddress({ label: addrLabel, street, city, postalCode, isDefault: addresses.length === 0 }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-addresses'] });
      setStreet('');
      setCity('');
      setPostalCode('');
      pushToast({ title: 'Address saved!', accent: 'green' });
    },
  });

  const deleteAddressMutation = useMutation({
    mutationFn: (id: string) => bunzoApi.deleteAddress(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-addresses'] });
      pushToast({ title: 'Address removed', accent: 'orange' });
    },
  });

  if (!user) {
    return <Navigate to="/login" state={{ from: '/account' }} replace />;
  }

  const handleLogout = () => {
    logout();
    queryClient.clear();
    pushToast({ title: 'Signed out cleanly', accent: 'orange' });
    navigate('/');
  };

  return (
    <div className="pt-28 sm:pt-32 pb-20 bg-[#F47B35] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <SectionHeading
            eyebrow={user.role === 'ADMIN' ? 'Admin Account' : 'Bunzo Member'}
            eyebrowVariant="white"
            tone="onOrange"
            title={`Hey, ${user.fullName.split(' ')[0]}!`}
            description="Manage your profile, saved delivery addresses, order history, and account preferences."
          />

          <div className="flex items-center gap-2.5">
            {user.role === 'ADMIN' && (
              <Link to="/admin">
                <Button variant="dark" size="md">
                  <ShieldCheck className="w-4 h-4 text-[#F47B35]" />
                  Admin Portal
                </Button>
              </Link>
            )}
            <Link to="/favorites">
              <Button variant="primary" size="md">
                <Heart className="w-4 h-4 text-[#D94C36]" />
                Likes
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Sidebar Tabs */}
          <aside className="lg:col-span-3 bg-[#FFF7EB] rounded-[28px] p-4 shadow-warm-md border-2 border-white space-y-1.5">
            {[
              { id: 'profile' as const, label: 'Profile Info', icon: User },
              { id: 'addresses' as const, label: 'Saved Addresses', icon: MapPin },
              { id: 'orders' as const, label: 'Order History', icon: ReceiptText },
              { id: 'settings' as const, label: 'Settings', icon: Settings },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-colors cursor-pointer',
                  tab === id
                    ? 'bg-[#33251F] text-[#FFF7EB]'
                    : 'text-[#5C4A3F] hover:bg-[#F8EBD7]',
                )}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}

            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold text-[#D94C36] hover:bg-[#D94C36]/10 cursor-pointer mt-2 border-t border-[#E5D3B8] pt-4"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </aside>

          {/* Main Tab Content */}
          <section className="lg:col-span-9 bg-[#FFF7EB] rounded-[32px] p-6 sm:p-9 shadow-warm-lg border-2 border-white">
            {tab === 'profile' && (
              <div className="space-y-6 max-w-xl">
                <div className="flex items-center gap-4 pb-5 border-b border-[#E5D3B8]">
                  <div className="h-16 w-16 rounded-full bg-[#33251F] text-[#FFF7EB] flex items-center justify-center font-display text-2xl font-bold">
                    {user.fullName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#33251F]">
                      {user.fullName}
                    </h2>
                    <p className="text-sm text-[#806D61]">{user.email}</p>
                    <Badge variant={user.role === 'ADMIN' ? 'orange' : 'green'} className="mt-1.5">
                      {user.role}
                    </Badge>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5C4A3F] mb-1.5">
                      Full Name
                    </label>
                    <input
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full h-11 rounded-2xl bg-white border border-[#E5D3B8] px-4 text-sm text-[#33251F]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5C4A3F] mb-1.5">
                      Phone Number
                    </label>
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full h-11 rounded-2xl bg-white border border-[#E5D3B8] px-4 text-sm text-[#33251F]"
                    />
                  </div>
                  <Button
                    variant="dark"
                    onClick={() => profileMutation.mutate()}
                    disabled={profileMutation.isPending}
                  >
                    Save Profile Changes
                  </Button>
                </div>
              </div>
            )}

            {tab === 'addresses' && (
              <div className="space-y-6">
                <h2 className="font-display text-2xl font-bold text-[#33251F]">
                  Saved Delivery Addresses
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#F8EBD7] p-4 rounded-2xl border border-[#E5D3B8]">
                  <input
                    value={addrLabel}
                    onChange={(e) => setAddrLabel(e.target.value)}
                    placeholder="Label (Home, Work)"
                    className="h-10 rounded-full bg-white border border-[#E5D3B8] px-4 text-sm"
                  />
                  <input
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    placeholder="Street address"
                    className="h-10 rounded-full bg-white border border-[#E5D3B8] px-4 text-sm"
                  />
                  <input
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City / Neighbourhood"
                    className="h-10 rounded-full bg-white border border-[#E5D3B8] px-4 text-sm"
                  />
                  <div className="flex gap-2">
                    <input
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="Postal code"
                      className="flex-1 h-10 rounded-full bg-white border border-[#E5D3B8] px-4 text-sm"
                    />
                    <Button
                      variant="dark"
                      size="sm"
                      className="h-10"
                      disabled={!street || !city || !postalCode}
                      onClick={() => addAddressMutation.mutate()}
                    >
                      <Plus className="w-4 h-4" />
                      Add
                    </Button>
                  </div>
                </div>

                {addresses.length === 0 ? (
                  <p className="text-sm text-[#806D61] py-6">
                    No saved addresses yet. Add your first delivery spot above!
                  </p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {addresses.map((addr) => (
                      <div
                        key={addr.id}
                        className="bg-white rounded-2xl p-4 border border-[#EFE2CE] flex justify-between items-start gap-3"
                      >
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-display font-bold text-[#33251F]">
                              {addr.label}
                            </span>
                            {addr.isDefault && <Badge variant="green">Default</Badge>}
                          </div>
                          <p className="text-sm text-[#5C4A3F]">
                            {addr.street}
                            {addr.apartment ? `, ${addr.apartment}` : ''}
                          </p>
                          <p className="text-xs text-[#806D61]">
                            {addr.city}, {addr.postalCode}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => deleteAddressMutation.mutate(addr.id)}
                          aria-label="Delete address"
                          className="text-[#806D61] hover:text-[#D94C36] cursor-pointer p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === 'orders' && (
              <div className="space-y-5">
                <h2 className="font-display text-2xl font-bold text-[#33251F]">Order History</h2>
                {orders.length === 0 ? (
                  <div className="py-10 text-center space-y-3">
                    <p className="text-sm text-[#806D61]">
                      No orders linked to your account yet.
                    </p>
                    <Link to="/restaurant">
                      <Button variant="dark" size="sm">Browse Restaurant Menu</Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {orders.map((order) => (
                      <div
                        key={order.id}
                        className="bg-white rounded-2xl p-4 border border-[#EFE2CE] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div>
                          <p className="font-display font-bold text-[#F47B35]">
                            {order.orderNumber}
                          </p>
                          <p className="text-xs text-[#806D61]">
                            {order.items.length} items ·{' '}
                            {new Date(order.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge variant="green">{order.status}</Badge>
                          <span className="font-display font-bold text-[#33251F]">
                            {formatCurrency(Number(order.total))}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === 'settings' && (
              <div className="space-y-5 max-w-lg">
                <h2 className="font-display text-2xl font-bold text-[#33251F]">Account Settings</h2>
                <p className="text-sm text-[#806D61]">
                  Signed in securely with JWT authentication powered by the Bunzo NestJS API.
                </p>
                <div className="bg-white rounded-2xl p-4 border border-[#EFE2CE] flex items-center justify-between">
                  <span className="text-sm font-medium text-[#33251F]">Order status updates</span>
                  <Badge variant="green">Enabled</Badge>
                </div>
                <Button variant="outline" className="text-[#D94C36] border-[#D94C36]/40 hover:bg-[#D94C36]/10" onClick={handleLogout}>
                  <LogOut className="w-4 h-4" />
                  Sign Out of All Sessions
                </Button>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
