import React, { useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { User, Package, Heart, MapPin, LogOut, ChevronRight, Edit2, Eye, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';
import { PRODUCTS } from '../../data';
import { formatPrice } from '../../utils';
import { Order } from '../../types';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import ProductCard from '../../components/product/ProductCard';
import Modal from '../../components/common/Modal';

const STATUS_COLORS: Record<string, 'success' | 'info' | 'warning' | 'danger' | 'default'> = {
  delivered: 'success', processing: 'info', shipped: 'info', pending: 'warning', cancelled: 'danger',
};

type ProfileTab = 'profile' | 'orders' | 'wishlist' | 'addresses';

export default function ProfilePage() {
  // Derive active tab from URL hash or default to 'profile'
  const hash = (window.location.pathname.split('/profile/')[1] || '').replace(/\/$/, '') as ProfileTab;
  const validTabs: ProfileTab[] = ['profile', 'orders', 'wishlist', 'addresses'];
  const activeTab: ProfileTab = validTabs.includes(hash) ? hash : 'profile';

  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const { user, isAuthenticated, logout, updateUser } = useAuth();
  const { wishlist } = useWishlist();
  const wishlistProducts = PRODUCTS.filter(p => wishlist.includes(p.id));

  if (!isAuthenticated) return <Navigate to="/auth" replace />;

  const TABS: { id: ProfileTab; icon: React.ElementType; label: string }[] = [
    { id: 'profile', icon: User, label: 'My Profile' },
    { id: 'orders', icon: Package, label: 'My Orders' },
    { id: 'wishlist', icon: Heart, label: 'Wishlist' },
    { id: 'addresses', icon: MapPin, label: 'Addresses' },
  ];

  return (
    <div className="pt-[72px] min-h-screen bg-neutral-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center shadow-lg">
            <span className="font-display font-bold text-2xl text-white">
              {user?.name?.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <h1 className="font-display font-bold text-2xl text-neutral-900">{user?.name}</h1>
            <p className="text-sm font-sans text-neutral-500">{user?.email}</p>
            {user?.role === 'admin' && <Badge variant="brand" className="mt-1">Administrator</Badge>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Sidebar Nav */}
          <div className="md:col-span-1">
            <nav className="bg-white rounded-2xl border border-neutral-100 overflow-hidden">
              {TABS.map(({ id, icon: Icon, label }) => (
                <Link
                  key={id}
                  to={id === 'profile' ? '/profile' : `/profile/${id}`}
                  className={`flex items-center gap-3 px-4 py-3.5 text-sm font-sans font-medium transition-colors border-l-2 ${
                    activeTab === id
                      ? 'border-brand-500 text-brand-600 bg-brand-50'
                      : 'border-transparent text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
                  }`}
                >
                  <Icon size={16} />
                  <span className="flex-1">{label}</span>
                  {id === 'orders' && user?.orders.length! > 0 && (
                    <span className="text-xs font-mono bg-neutral-100 text-neutral-500 px-1.5 py-0.5 rounded-full">{user?.orders.length}</span>
                  )}
                  {id === 'wishlist' && wishlist.length > 0 && (
                    <span className="text-xs font-mono bg-neutral-100 text-neutral-500 px-1.5 py-0.5 rounded-full">{wishlist.length}</span>
                  )}
                </Link>
              ))}
              <button
                onClick={logout}
                className="w-full flex items-center gap-3 px-4 py-3.5 text-sm font-sans font-medium text-neutral-500 hover:text-red-500 hover:bg-red-50 transition-colors border-l-2 border-transparent"
              >
                <LogOut size={16} /> Logout
              </button>
            </nav>
          </div>

          {/* Content */}
          <div className="md:col-span-3 space-y-4">

            {/* ── Profile Tab ────────────────────────────────────── */}
            {activeTab === 'profile' && (
              <div className="bg-white rounded-2xl border border-neutral-100 p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="font-display font-semibold text-lg">Account Details</h2>
                  <Button variant="outline" size="sm"><Edit2 size={14} /> Edit Profile</Button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    ['Full Name', user?.name],
                    ['Email Address', user?.email],
                    ['Account Type', user?.role === 'admin' ? 'Administrator' : 'Customer'],
                    ['Member Since', new Date(user?.createdAt || '').toLocaleDateString('en-IN', { year: 'numeric', month: 'long' })],
                    ['Total Orders', `${user?.orders.length} order${user?.orders.length !== 1 ? 's' : ''}`],
                    ['Wishlist Items', `${wishlist.length} saved`],
                  ].map(([label, value]) => (
                    <div key={String(label)} className="p-4 bg-neutral-50 rounded-xl">
                      <p className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-1">{label}</p>
                      <p className="text-sm font-sans font-medium text-neutral-900">{String(value)}</p>
                    </div>
                  ))}
                </div>

                {user?.role === 'admin' && (
                  <div className="mt-5 p-4 bg-brand-50 border border-brand-100 rounded-xl flex items-center justify-between">
                    <div>
                      <p className="text-sm font-sans font-semibold text-brand-800">Admin Access</p>
                      <p className="text-xs font-sans text-brand-600 mt-0.5">You have full access to the admin dashboard.</p>
                    </div>
                    <Link to="/admin">
                      <Button variant="secondary" size="sm">Go to Admin <ChevronRight size={14} /></Button>
                    </Link>
                  </div>
                )}
              </div>
            )}

            {/* ── Orders Tab ─────────────────────────────────────── */}
            {activeTab === 'orders' && (
              <div className="bg-white rounded-2xl border border-neutral-100">
                <div className="p-6 border-b border-neutral-100 flex items-center justify-between">
                  <h2 className="font-display font-semibold text-lg">Order History</h2>
                  <span className="text-xs font-mono text-neutral-400">{user?.orders.length} orders</span>
                </div>
                {!user?.orders.length ? (
                  <div className="p-14 text-center">
                    <Package size={44} className="text-neutral-200 mx-auto mb-3" />
                    <p className="font-sans text-neutral-400 text-sm mb-4">You haven't placed any orders yet.</p>
                    <Link to="/products"><Button size="sm">Start Shopping</Button></Link>
                  </div>
                ) : (
                  <div className="divide-y divide-neutral-100">
                    {user?.orders.map(order => (
                      <div key={order.id} className="p-5 hover:bg-neutral-50/50 transition-colors">
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <p className="font-mono text-sm text-brand-600 font-medium">{order.id}</p>
                              <Badge variant={STATUS_COLORS[order.status] || 'default'}>{order.status}</Badge>
                            </div>
                            <p className="text-xs font-sans text-neutral-400 mt-1">
                              {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                              {' · '}{order.items.length} item{order.items.length !== 1 ? 's' : ''}
                            </p>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="font-sans font-semibold text-sm text-neutral-900">{formatPrice(order.total)}</p>
                            <button
                              onClick={() => setSelectedOrder(order)}
                              className="text-xs font-sans text-brand-500 hover:text-brand-600 mt-1 flex items-center gap-1 ml-auto"
                            >
                              <Eye size={12} /> View
                            </button>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          {order.items.slice(0, 4).map(item => (
                            <img key={item.productId} src={item.productImage} alt={item.productName}
                              className="w-14 h-14 object-cover rounded-xl border border-neutral-100" />
                          ))}
                          {order.items.length > 4 && (
                            <div className="w-14 h-14 rounded-xl bg-neutral-100 flex items-center justify-center text-xs font-mono text-neutral-500">
                              +{order.items.length - 4}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ── Wishlist Tab ────────────────────────────────────── */}
            {activeTab === 'wishlist' && (
              <div className="bg-white rounded-2xl border border-neutral-100 p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="font-display font-semibold text-lg">My Wishlist</h2>
                  <span className="text-xs font-mono text-neutral-400">{wishlistProducts.length} saved</span>
                </div>
                {wishlistProducts.length === 0 ? (
                  <div className="text-center py-10">
                    <Heart size={44} className="text-neutral-200 mx-auto mb-3" />
                    <p className="text-sm font-sans text-neutral-400 mb-4">Nothing saved yet</p>
                    <Link to="/products"><Button size="sm">Explore Products</Button></Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {wishlistProducts.map(p => <ProductCard key={p.id} product={p} />)}
                  </div>
                )}
              </div>
            )}

            {/* ── Addresses Tab ──────────────────────────────────── */}
            {activeTab === 'addresses' && (
              <div className="bg-white rounded-2xl border border-neutral-100 p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="font-display font-semibold text-lg">Saved Addresses</h2>
                  <Button variant="outline" size="sm"><X size={14} className="rotate-45" /> Add New</Button>
                </div>
                {!user?.addresses.length ? (
                  <div className="text-center py-10">
                    <MapPin size={44} className="text-neutral-200 mx-auto mb-3" />
                    <p className="text-sm font-sans text-neutral-400">No addresses saved yet.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {user?.addresses.map(addr => (
                      <div key={addr.id} className="p-4 border border-neutral-100 rounded-2xl hover:border-neutral-200 transition-colors">
                        <div className="flex items-start justify-between mb-2">
                          <Badge variant="default">{addr.label}</Badge>
                          <Button variant="ghost" size="sm" className="p-1"><Edit2 size={13} /></Button>
                        </div>
                        <p className="text-sm font-sans font-semibold text-neutral-900">{addr.name}</p>
                        <p className="text-sm font-sans text-neutral-600 mt-0.5">{addr.street}</p>
                        <p className="text-sm font-sans text-neutral-600">{addr.city}, {addr.state} {addr.zip}</p>
                        <p className="text-sm font-sans text-neutral-600">{addr.country}</p>
                        <p className="text-xs font-mono text-neutral-400 mt-2">{addr.phone}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Order Detail Modal */}
      <Modal isOpen={!!selectedOrder} onClose={() => setSelectedOrder(null)} title={`Order ${selectedOrder?.id}`} size="xl">
        {selectedOrder && (
          <div>
            <div className="flex items-center gap-3 mb-5">
              <Badge variant={STATUS_COLORS[selectedOrder.status] || 'default'} size="md">{selectedOrder.status}</Badge>
              <span className="text-xs font-sans text-neutral-400">
                Placed {new Date(selectedOrder.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
            </div>

            {/* Items */}
            <div className="space-y-3 mb-5">
              {selectedOrder.items.map(item => (
                <div key={item.productId} className="flex items-center gap-3 p-3 bg-neutral-50 rounded-xl">
                  <img src={item.productImage} alt={item.productName} className="w-14 h-14 object-cover rounded-lg" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-sans font-medium text-neutral-900 truncate">{item.productName}</p>
                    <p className="text-xs font-mono text-neutral-400">
                      {item.variant.color}{item.variant.size ? ` / ${item.variant.size}` : ''} × {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-sans font-semibold shrink-0">{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            {/* Shipping Address */}
            <div className="p-4 bg-neutral-50 rounded-xl mb-5">
              <p className="text-xs font-mono text-neutral-400 tracking-widest mb-2">SHIPPING ADDRESS</p>
              <p className="text-sm font-sans font-medium text-neutral-900">{selectedOrder.shippingAddress.name}</p>
              <p className="text-sm font-sans text-neutral-600">{selectedOrder.shippingAddress.street}</p>
              <p className="text-sm font-sans text-neutral-600">{selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} {selectedOrder.shippingAddress.zip}</p>
              <p className="text-sm font-sans text-neutral-600">{selectedOrder.shippingAddress.country}</p>
            </div>

            {/* Summary */}
            <div className="border-t border-neutral-100 pt-4 space-y-2 text-sm font-sans text-neutral-600">
              <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(selectedOrder.subtotal)}</span></div>
              <div className="flex justify-between"><span>Shipping</span>{selectedOrder.shipping === 0 ? <span className="text-green-600">Free</span> : <span>{formatPrice(selectedOrder.shipping)}</span>}</div>
              <div className="flex justify-between"><span>GST</span><span>{formatPrice(selectedOrder.tax)}</span></div>
              <div className="flex justify-between font-semibold text-neutral-900 pt-2 border-t border-neutral-100">
                <span>Total</span>
                <span className="font-display font-bold text-lg">{formatPrice(selectedOrder.total)}</span>
              </div>
            </div>

            <Button fullWidth className="mt-5" variant="outline" onClick={() => setSelectedOrder(null)}>Close</Button>
          </div>
        )}
      </Modal>
    </div>
  );
}
