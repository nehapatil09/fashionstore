import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import {
  BarChart2, Package, ShoppingBag, Users, TrendingUp, Plus,
  Edit2, Trash2, Search, Eye, CheckCircle, AlertCircle, ToggleLeft, ToggleRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { PRODUCTS, MOCK_ORDERS, MOCK_USERS } from '../../data';
import { formatPrice } from '../../utils';
import { Product } from '../../types';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Input from '../../components/common/Input';
import Modal from '../../components/common/Modal';
import { useToast } from '../../components/common/Toast';

type AdminTab = 'overview' | 'products' | 'orders' | 'customers';

const STATUS_COLORS: Record<string, 'success' | 'info' | 'warning' | 'danger' | 'default'> = {
  delivered: 'success', processing: 'info', shipped: 'info', pending: 'warning', cancelled: 'danger',
};

const BLANK_PRODUCT: Partial<Product> = {
  name: '', price: 0, originalPrice: undefined,
  category: 'Tops', collection: 'New Arrivals',
  description: '', featured: false, newArrival: true,
};

export default function AdminPage() {
  const { isAdmin } = useAuth();
  const { showToast } = useToast();
  const [tab, setTab] = useState<AdminTab>('overview');
  const [products, setProducts] = useState([...PRODUCTS]);
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [editTarget, setEditTarget] = useState<Product | null>(null);
  const [editForm, setEditForm] = useState<Partial<Product>>({});
  const [addOpen, setAddOpen] = useState(false);
  const [addForm, setAddForm] = useState<Partial<Product>>({ ...BLANK_PRODUCT });
  const [orderStatusMap, setOrderStatusMap] = useState<Record<string, string>>({});

  if (!isAdmin) return <Navigate to="/" />;

  const totalRevenue = MOCK_ORDERS.reduce((sum, o) => sum + o.total, 0);
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase()) ||
    p.collection.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = () => {
    if (!deleteTarget) return;
    setProducts(prev => prev.filter(p => p.id !== deleteTarget.id));
    showToast(`"${deleteTarget.name}" deleted`, 'success');
    setDeleteTarget(null);
  };

  const handleEditOpen = (product: Product) => {
    setEditTarget(product);
    setEditForm({
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      category: product.category,
      collection: product.collection,
      description: product.description,
      featured: product.featured,
      newArrival: product.newArrival,
    });
  };

  const handleEditSave = () => {
    if (!editTarget) return;
    setProducts(prev => prev.map(p => p.id === editTarget.id ? { ...p, ...editForm } : p));
    showToast('Product updated successfully!', 'success');
    setEditTarget(null);
  };

  const handleAddProduct = () => {
    if (!addForm.name?.trim() || !addForm.price) {
      showToast('Name and price are required', 'warning');
      return;
    }
    const newProduct: Product = {
      id: `p${Date.now()}`,
      slug: addForm.name!.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
      name: addForm.name!,
      description: addForm.description || 'Product description coming soon.',
      price: Number(addForm.price),
      originalPrice: addForm.originalPrice ? Number(addForm.originalPrice) : undefined,
      category: addForm.category || 'Tops',
      collection: addForm.collection || 'New Arrivals',
      images: ['https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800&q=80'],
      variants: [{ id: `v${Date.now()}`, size: 'M', color: 'Black', colorHex: '#1a1a1a', stock: 10 }],
      tags: [],
      reviews: [],
      featured: addForm.featured ?? false,
      newArrival: addForm.newArrival ?? true,
      rating: 0,
      reviewCount: 0,
      createdAt: new Date().toISOString(),
    };
    setProducts(prev => [newProduct, ...prev]);
    showToast(`"${newProduct.name}" added to catalog!`, 'success');
    setAddOpen(false);
    setAddForm({ ...BLANK_PRODUCT });
  };

  const handleOrderStatus = (orderId: string, status: string) => {
    setOrderStatusMap(prev => ({ ...prev, [orderId]: status }));
    showToast(`Order ${orderId} updated to "${status}"`, 'success');
  };

  const TABS: { id: AdminTab; icon: React.ElementType; label: string }[] = [
    { id: 'overview', icon: BarChart2, label: 'Overview' },
    { id: 'products', icon: Package, label: `Products (${products.length})` },
    { id: 'orders', icon: ShoppingBag, label: 'Orders' },
    { id: 'customers', icon: Users, label: 'Customers' },
  ];

  return (
    <div className="pt-[72px] min-h-screen bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-6">
          <p className="text-xs font-mono text-neutral-400 tracking-widest">ADMIN PANEL</p>
          <h1 className="font-display font-bold text-3xl text-neutral-900">Dashboard</h1>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-white border border-neutral-100 rounded-xl p-1 mb-8 overflow-x-auto">
          {TABS.map(({ id, icon: Icon, label }) => (
            <button key={id} onClick={() => setTab(id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-sans font-medium whitespace-nowrap transition-all ${tab === id ? 'bg-neutral-950 text-white' : 'text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900'}`}>
              <Icon size={16} /> {label}
            </button>
          ))}
        </div>

        {/* ── Overview ─────────────────────────────────────────────────── */}
        {tab === 'overview' && (
          <div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { label: 'Total Revenue', value: formatPrice(totalRevenue), icon: TrendingUp, color: 'text-green-500', bg: 'bg-green-50', change: '+12%' },
                { label: 'Total Orders', value: MOCK_ORDERS.length, icon: ShoppingBag, color: 'text-blue-500', bg: 'bg-blue-50', change: '+5%' },
                { label: 'Products', value: products.length, icon: Package, color: 'text-brand-500', bg: 'bg-brand-50', change: `+${products.length - PRODUCTS.length + 1}` },
                { label: 'Customers', value: MOCK_USERS.filter(u => u.role === 'customer').length, icon: Users, color: 'text-purple-500', bg: 'bg-purple-50', change: '+8%' },
              ].map(({ label, value, icon: Icon, color, bg, change }) => (
                <div key={label} className="bg-white rounded-2xl border border-neutral-100 p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center`}>
                      <Icon size={20} className={color} />
                    </div>
                    <span className="text-xs font-mono text-green-600 bg-green-50 px-2 py-0.5 rounded-full">{change}</span>
                  </div>
                  <p className="font-display font-bold text-2xl text-neutral-900">{value}</p>
                  <p className="text-xs font-sans text-neutral-400 mt-0.5">{label}</p>
                </div>
              ))}
            </div>

            {/* Inventory Alerts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-2xl border border-neutral-100">
                <div className="p-5 border-b border-neutral-100">
                  <h2 className="font-display font-semibold text-base">Low Stock Alert</h2>
                </div>
                <div className="p-3">
                  {products.filter(p => p.variants.reduce((s, v) => s + v.stock, 0) <= 10).slice(0, 5).map(p => {
                    const stock = p.variants.reduce((s, v) => s + v.stock, 0);
                    return (
                      <div key={p.id} className="flex items-center gap-3 p-2 hover:bg-neutral-50 rounded-lg">
                        <img src={p.images[0]} alt={p.name} className="w-10 h-10 object-cover rounded-lg" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-sans font-medium text-neutral-900 truncate">{p.name}</p>
                          <p className="text-xs font-mono text-neutral-400">{p.category}</p>
                        </div>
                        <Badge variant={stock <= 5 ? 'danger' : 'warning'}>{stock} left</Badge>
                      </div>
                    );
                  })}
                  {products.filter(p => p.variants.reduce((s, v) => s + v.stock, 0) <= 10).length === 0 && (
                    <p className="text-sm font-sans text-neutral-400 text-center py-4">All products well-stocked ✓</p>
                  )}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-neutral-100">
                <div className="p-5 border-b border-neutral-100">
                  <h2 className="font-display font-semibold text-base">Recent Orders</h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-left text-xs font-mono text-neutral-400 bg-neutral-50">
                        <th className="px-4 py-3">ORDER</th>
                        <th className="px-4 py-3">TOTAL</th>
                        <th className="px-4 py-3">STATUS</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-50">
                      {MOCK_ORDERS.map(order => (
                        <tr key={order.id} className="hover:bg-neutral-50/50">
                          <td className="px-4 py-3 text-xs font-mono text-brand-600">{order.id}</td>
                          <td className="px-4 py-3 text-sm font-sans font-semibold">{formatPrice(order.total)}</td>
                          <td className="px-4 py-3"><Badge variant={STATUS_COLORS[orderStatusMap[order.id] || order.status] || 'default'}>{orderStatusMap[order.id] || order.status}</Badge></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Top Products */}
            <div className="bg-white rounded-2xl border border-neutral-100">
              <div className="p-5 border-b border-neutral-100">
                <h2 className="font-display font-semibold text-base">Top Products by Rating</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-xs font-mono text-neutral-400 bg-neutral-50">
                      <th className="px-5 py-3">PRODUCT</th>
                      <th className="px-5 py-3">CATEGORY</th>
                      <th className="px-5 py-3">PRICE</th>
                      <th className="px-5 py-3">RATING</th>
                      <th className="px-5 py-3">REVIEWS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-50">
                    {[...products].sort((a, b) => b.rating - a.rating).slice(0, 5).map(p => (
                      <tr key={p.id} className="hover:bg-neutral-50/50">
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-3">
                            <img src={p.images[0]} alt={p.name} className="w-9 h-9 object-cover rounded-lg" />
                            <p className="text-sm font-sans font-medium text-neutral-900 truncate max-w-[180px]">{p.name}</p>
                          </div>
                        </td>
                        <td className="px-5 py-3 text-sm font-sans text-neutral-600">{p.category}</td>
                        <td className="px-5 py-3 text-sm font-sans font-semibold">{formatPrice(p.price)}</td>
                        <td className="px-5 py-3 text-sm font-sans">{p.rating > 0 ? `${p.rating} ★` : '—'}</td>
                        <td className="px-5 py-3 text-sm font-sans text-neutral-500">{p.reviewCount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ── Products ─────────────────────────────────────────────────── */}
        {tab === 'products' && (
          <div className="bg-white rounded-2xl border border-neutral-100">
            <div className="flex items-center justify-between p-5 border-b border-neutral-100 gap-4 flex-wrap">
              <div className="flex-1 min-w-[200px] max-w-xs">
                <Input placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} leftIcon={<Search size={16} />} />
              </div>
              <Button size="sm" variant="secondary" onClick={() => setAddOpen(true)}>
                <Plus size={16} /> Add Product
              </Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-xs font-mono text-neutral-400 bg-neutral-50">
                    <th className="px-5 py-3">PRODUCT</th>
                    <th className="px-5 py-3">CATEGORY</th>
                    <th className="px-5 py-3">COLLECTION</th>
                    <th className="px-5 py-3">PRICE</th>
                    <th className="px-5 py-3">STOCK</th>
                    <th className="px-5 py-3">FEATURED</th>
                    <th className="px-5 py-3">ACTIONS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-50">
                  {filtered.map(product => {
                    const totalStock = product.variants.reduce((s, v) => s + v.stock, 0);
                    return (
                      <tr key={product.id} className="hover:bg-neutral-50/50 transition-colors">
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-3">
                            <img src={product.images[0]} alt={product.name} className="w-10 h-10 object-cover rounded-lg" />
                            <div>
                              <p className="text-sm font-sans font-medium text-neutral-900 line-clamp-1 max-w-[140px]">{product.name}</p>
                              <p className="text-xs font-mono text-neutral-400">{product.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3 text-sm font-sans text-neutral-600">{product.category}</td>
                        <td className="px-5 py-3 text-xs font-sans text-neutral-500">{product.collection}</td>
                        <td className="px-5 py-3 text-sm font-sans font-semibold">{formatPrice(product.price)}</td>
                        <td className="px-5 py-3">
                          <span className={`text-sm font-mono font-medium ${totalStock <= 5 ? 'text-red-500' : totalStock <= 15 ? 'text-amber-500' : 'text-green-600'}`}>
                            {totalStock}
                          </span>
                        </td>
                        <td className="px-5 py-3">
                          {product.featured
                            ? <ToggleRight size={20} className="text-brand-500" />
                            : <ToggleLeft size={20} className="text-neutral-300" />}
                        </td>
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-1">
                            <a href={`/products/${product.slug}`} target="_blank" rel="noreferrer"
                              className="p-1.5 text-neutral-400 hover:text-blue-500 transition-colors"><Eye size={15} /></a>
                            <button onClick={() => handleEditOpen(product)}
                              className="p-1.5 text-neutral-400 hover:text-brand-500 transition-colors"><Edit2 size={15} /></button>
                            <button onClick={() => setDeleteTarget(product)}
                              className="p-1.5 text-neutral-400 hover:text-red-500 transition-colors"><Trash2 size={15} /></button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {filtered.length === 0 && (
              <p className="text-sm font-sans text-neutral-400 text-center py-10">No products match "{search}"</p>
            )}
          </div>
        )}

        {/* ── Orders ───────────────────────────────────────────────────── */}
        {tab === 'orders' && (
          <div className="bg-white rounded-2xl border border-neutral-100">
            <div className="p-5 border-b border-neutral-100">
              <h2 className="font-display font-semibold text-base">All Orders ({MOCK_ORDERS.length})</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-xs font-mono text-neutral-400 bg-neutral-50">
                    <th className="px-5 py-3">ORDER ID</th>
                    <th className="px-5 py-3">DATE</th>
                    <th className="px-5 py-3">CUSTOMER</th>
                    <th className="px-5 py-3">ITEMS</th>
                    <th className="px-5 py-3">TOTAL</th>
                    <th className="px-5 py-3">STATUS</th>
                    <th className="px-5 py-3">UPDATE STATUS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-50">
                  {MOCK_ORDERS.map(order => {
                    const currentStatus = orderStatusMap[order.id] || order.status;
                    return (
                      <tr key={order.id} className="hover:bg-neutral-50/50">
                        <td className="px-5 py-4 text-sm font-mono text-brand-600">{order.id}</td>
                        <td className="px-5 py-4 text-xs font-sans text-neutral-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                        <td className="px-5 py-4 text-sm font-sans text-neutral-700">{order.shippingAddress.name}</td>
                        <td className="px-5 py-4">
                          <div className="flex gap-1">
                            {order.items.slice(0, 2).map(item => (
                              <img key={item.productId} src={item.productImage} alt="" className="w-8 h-8 rounded-lg object-cover" />
                            ))}
                            {order.items.length > 2 && <span className="w-8 h-8 bg-neutral-100 rounded-lg flex items-center justify-center text-[10px] font-mono text-neutral-500">+{order.items.length - 2}</span>}
                          </div>
                        </td>
                        <td className="px-5 py-4 text-sm font-sans font-semibold">{formatPrice(order.total)}</td>
                        <td className="px-5 py-4"><Badge variant={STATUS_COLORS[currentStatus] || 'default'}>{currentStatus}</Badge></td>
                        <td className="px-5 py-4">
                          <select value={currentStatus}
                            onChange={e => handleOrderStatus(order.id, e.target.value)}
                            className="text-xs font-sans border border-neutral-200 rounded-lg px-2 py-1.5 outline-none focus:border-brand-400 cursor-pointer">
                            {['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map(s => (
                              <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── Customers ────────────────────────────────────────────────── */}
        {tab === 'customers' && (
          <div className="bg-white rounded-2xl border border-neutral-100">
            <div className="flex items-center justify-between p-5 border-b border-neutral-100">
              <h2 className="font-display font-semibold text-base">All Customers ({MOCK_USERS.length})</h2>
            </div>
            <div className="divide-y divide-neutral-50">
              {MOCK_USERS.map(u => (
                <div key={u.id} className="flex items-center justify-between px-5 py-4 hover:bg-neutral-50/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center">
                      <span className="font-display font-bold text-sm text-brand-600">{u.name.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="text-sm font-sans font-medium text-neutral-900">{u.name}</p>
                      <p className="text-xs font-sans text-neutral-400">{u.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <p className="text-xs font-mono text-neutral-400 hidden sm:block">
                      Joined {new Date(u.createdAt).getFullYear()}
                    </p>
                    <Badge variant={u.role === 'admin' ? 'brand' : 'default'}>{u.role}</Badge>
                    {u.role === 'admin'
                      ? <CheckCircle size={16} className="text-green-500" />
                      : <AlertCircle size={16} className="text-neutral-300" />}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Delete Confirm Modal ─────────────────────────────────────── */}
      <Modal isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Product">
        <div className="flex items-start gap-3 mb-5">
          {deleteTarget && <img src={deleteTarget.images[0]} alt="" className="w-16 h-16 object-cover rounded-xl shrink-0" />}
          <div>
            <p className="text-sm font-sans font-medium text-neutral-900">{deleteTarget?.name}</p>
            <p className="text-xs font-sans text-neutral-500 mt-1">
              Are you sure you want to permanently delete this product? This action cannot be undone.
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" fullWidth onClick={() => setDeleteTarget(null)}>Cancel</Button>
          <Button variant="danger" fullWidth onClick={handleDelete}>Delete Product</Button>
        </div>
      </Modal>

      {/* ── Edit Product Modal ───────────────────────────────────────── */}
      <Modal isOpen={!!editTarget} onClose={() => setEditTarget(null)} title="Edit Product" size="lg">
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <Input label="Product Name" value={editForm.name || ''}
              onChange={e => setEditForm(f => ({ ...f, name: e.target.value }))} />
          </div>
          <Input label="Price (₹)" type="number" value={editForm.price?.toString() || ''}
            onChange={e => setEditForm(f => ({ ...f, price: Number(e.target.value) }))} />
          <Input label="Original Price (₹)" type="number" value={editForm.originalPrice?.toString() || ''}
            onChange={e => setEditForm(f => ({ ...f, originalPrice: e.target.value ? Number(e.target.value) : undefined }))} />
          <div>
            <label className="block text-xs font-sans font-medium text-neutral-600 mb-1.5 tracking-wide uppercase">Category</label>
            <select value={editForm.category || ''} onChange={e => setEditForm(f => ({ ...f, category: e.target.value }))}
              className="w-full border border-neutral-200 rounded-lg px-3 py-2.5 text-sm font-sans outline-none focus:border-brand-400">
              {['Tops', 'Bottoms', 'Dresses', 'Outerwear', 'Accessories'].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-sans font-medium text-neutral-600 mb-1.5 tracking-wide uppercase">Collection</label>
            <select value={editForm.collection || ''} onChange={e => setEditForm(f => ({ ...f, collection: e.target.value }))}
              className="w-full border border-neutral-200 rounded-lg px-3 py-2.5 text-sm font-sans outline-none focus:border-brand-400">
              {['Summer 2025', 'Street Style', 'Minimal Edit', 'Festival', 'New Arrivals'].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="col-span-2">
            <label className="block text-xs font-sans font-medium text-neutral-600 mb-1.5 tracking-wide uppercase">Description</label>
            <textarea value={editForm.description || ''} onChange={e => setEditForm(f => ({ ...f, description: e.target.value }))}
              rows={3} className="w-full border border-neutral-200 rounded-lg px-3 py-2.5 text-sm font-sans outline-none focus:border-brand-400 resize-none" />
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={editForm.featured ?? false}
              onChange={e => setEditForm(f => ({ ...f, featured: e.target.checked }))} className="accent-brand-500 w-4 h-4" />
            <span className="text-sm font-sans text-neutral-700">Featured Product</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={editForm.newArrival ?? false}
              onChange={e => setEditForm(f => ({ ...f, newArrival: e.target.checked }))} className="accent-brand-500 w-4 h-4" />
            <span className="text-sm font-sans text-neutral-700">New Arrival</span>
          </label>
        </div>
        <div className="flex gap-3 mt-5">
          <Button variant="outline" fullWidth onClick={() => setEditTarget(null)}>Cancel</Button>
          <Button fullWidth onClick={handleEditSave}>Save Changes</Button>
        </div>
      </Modal>

      {/* ── Add Product Modal ────────────────────────────────────────── */}
      <Modal isOpen={addOpen} onClose={() => setAddOpen(false)} title="Add New Product" size="lg">
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <Input label="Product Name *" value={addForm.name || ''} placeholder="e.g. Oversized Linen Blazer"
              onChange={e => setAddForm(f => ({ ...f, name: e.target.value }))} />
          </div>
          <Input label="Price (₹) *" type="number" placeholder="1999" value={addForm.price?.toString() || ''}
            onChange={e => setAddForm(f => ({ ...f, price: Number(e.target.value) }))} />
          <Input label="Original Price (₹)" type="number" placeholder="2499 (leave blank if no discount)"
            value={addForm.originalPrice?.toString() || ''}
            onChange={e => setAddForm(f => ({ ...f, originalPrice: e.target.value ? Number(e.target.value) : undefined }))} />
          <div>
            <label className="block text-xs font-sans font-medium text-neutral-600 mb-1.5 tracking-wide uppercase">Category *</label>
            <select value={addForm.category || 'Tops'} onChange={e => setAddForm(f => ({ ...f, category: e.target.value }))}
              className="w-full border border-neutral-200 rounded-lg px-3 py-2.5 text-sm font-sans outline-none focus:border-brand-400">
              {['Tops', 'Bottoms', 'Dresses', 'Outerwear', 'Accessories'].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-sans font-medium text-neutral-600 mb-1.5 tracking-wide uppercase">Collection *</label>
            <select value={addForm.collection || 'New Arrivals'} onChange={e => setAddForm(f => ({ ...f, collection: e.target.value }))}
              className="w-full border border-neutral-200 rounded-lg px-3 py-2.5 text-sm font-sans outline-none focus:border-brand-400">
              {['Summer 2025', 'Street Style', 'Minimal Edit', 'Festival', 'New Arrivals'].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="col-span-2">
            <label className="block text-xs font-sans font-medium text-neutral-600 mb-1.5 tracking-wide uppercase">Description</label>
            <textarea value={addForm.description || ''} placeholder="Product description..." rows={3}
              onChange={e => setAddForm(f => ({ ...f, description: e.target.value }))}
              className="w-full border border-neutral-200 rounded-lg px-3 py-2.5 text-sm font-sans outline-none focus:border-brand-400 resize-none" />
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={addForm.featured ?? false}
              onChange={e => setAddForm(f => ({ ...f, featured: e.target.checked }))} className="accent-brand-500 w-4 h-4" />
            <span className="text-sm font-sans text-neutral-700">Mark as Featured</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={addForm.newArrival ?? true}
              onChange={e => setAddForm(f => ({ ...f, newArrival: e.target.checked }))} className="accent-brand-500 w-4 h-4" />
            <span className="text-sm font-sans text-neutral-700">Mark as New Arrival</span>
          </label>
        </div>
        <p className="text-xs font-sans text-neutral-400 mt-3">A default image and variant (M / Black) will be assigned. Edit the product to add more variants.</p>
        <div className="flex gap-3 mt-4">
          <Button variant="outline" fullWidth onClick={() => setAddOpen(false)}>Cancel</Button>
          <Button variant="secondary" fullWidth onClick={handleAddProduct}>
            <Plus size={16} /> Add Product
          </Button>
        </div>
      </Modal>
    </div>
  );
}
