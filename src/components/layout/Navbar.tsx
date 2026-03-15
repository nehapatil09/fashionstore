import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, Heart, User, Search, Menu, X, ChevronDown } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';
import { CATEGORIES } from '../../data';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const { itemCount } = useCart();
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const { wishlist } = useWishlist();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [location]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-sm' : 'bg-white/95 backdrop-blur-sm'
      }`}>
        {/* Announcement Bar */}
        <div className="bg-neutral-950 text-white text-xs text-center py-2 font-sans tracking-widest">
          FREE SHIPPING ON ORDERS ABOVE ₹1,999 · USE CODE <span className="text-brand-400">FIRST10</span> FOR 10% OFF
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="font-display font-bold text-2xl tracking-tight text-neutral-950">
              VŌ<span className="text-brand-500">GA</span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <Link to="/products" className="text-sm font-sans font-medium text-neutral-700 hover:text-brand-500 transition-colors">
                All Products
              </Link>
              {CATEGORIES.filter(c => c !== 'All').slice(0, 4).map(cat => (
                <Link
                  key={cat}
                  to={`/products?category=${cat}`}
                  className="text-sm font-sans font-medium text-neutral-700 hover:text-brand-500 transition-colors"
                >
                  {cat}
                </Link>
              ))}
              {isAdmin && (
                <Link to="/admin" className="text-sm font-sans font-medium text-brand-500 hover:text-brand-600 transition-colors">
                  Admin
                </Link>
              )}
            </div>

            {/* Icons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 text-neutral-700 hover:text-brand-500 transition-colors"
                aria-label="Search"
              >
                <Search size={20} />
              </button>

              <Link to="/wishlist" className="p-2 text-neutral-700 hover:text-brand-500 transition-colors relative" aria-label="Wishlist">
                <Heart size={20} />
                {wishlist.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-brand-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-mono">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              <Link to="/cart" className="p-2 text-neutral-700 hover:text-brand-500 transition-colors relative" aria-label="Cart">
                <ShoppingBag size={20} />
                {itemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-brand-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-mono">
                    {itemCount}
                  </span>
                )}
              </Link>

              {isAuthenticated ? (
                <div className="relative group hidden md:block">
                  <button className="flex items-center gap-1 p-2 text-neutral-700 hover:text-brand-500 transition-colors">
                    <User size={20} />
                    <ChevronDown size={14} />
                  </button>
                  <div className="absolute right-0 top-full mt-1 w-44 bg-white border border-neutral-100 shadow-lg rounded-lg py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <p className="px-4 py-2 text-xs text-neutral-500 font-sans border-b border-neutral-100">{user?.name}</p>
                    <Link to="/profile" className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 font-sans">My Profile</Link>
                    <Link to="/profile/orders" className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 font-sans">My Orders</Link>
                    {isAdmin && <Link to="/admin" className="block px-4 py-2 text-sm text-brand-500 hover:bg-neutral-50 font-sans">Admin Panel</Link>}
                    <button onClick={logout} className="block w-full text-left px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 font-sans border-t border-neutral-100 mt-1">
                      Logout
                    </button>
                  </div>
                </div>
              ) : (
                <Link to="/auth" className="hidden md:flex items-center gap-1 p-2 text-neutral-700 hover:text-brand-500 transition-colors">
                  <User size={20} />
                </Link>
              )}

              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="p-2 text-neutral-700 hover:text-brand-500 transition-colors md:hidden"
                aria-label="Menu"
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-neutral-100 py-4 px-4 animate-fade-in">
            <div className="flex flex-col gap-1">
              <Link to="/products" className="py-3 text-sm font-sans font-medium text-neutral-700 border-b border-neutral-50">All Products</Link>
              {CATEGORIES.filter(c => c !== 'All').map(cat => (
                <Link key={cat} to={`/products?category=${cat}`} className="py-3 text-sm font-sans font-medium text-neutral-700 border-b border-neutral-50">
                  {cat}
                </Link>
              ))}
              {isAuthenticated ? (
                <>
                  <Link to="/profile" className="py-3 text-sm font-sans font-medium text-neutral-700">My Profile</Link>
                  <Link to="/profile/orders" className="py-3 text-sm font-sans font-medium text-neutral-700">My Orders</Link>
                  {isAdmin && <Link to="/admin" className="py-3 text-sm font-sans font-medium text-brand-500">Admin Panel</Link>}
                  <button onClick={logout} className="py-3 text-left text-sm font-sans font-medium text-neutral-700">Logout</button>
                </>
              ) : (
                <Link to="/auth" className="py-3 text-sm font-sans font-medium text-neutral-700">Login / Register</Link>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[60] bg-black/60 flex items-start justify-center pt-28 px-4 animate-fade-in" onClick={() => setSearchOpen(false)}>
          <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl p-6" onClick={e => e.stopPropagation()}>
            <form onSubmit={handleSearch} className="flex items-center gap-3">
              <Search size={20} className="text-neutral-400 shrink-0" />
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search for products, styles, collections..."
                className="flex-1 text-base outline-none font-sans text-neutral-900 placeholder-neutral-400"
              />
              <button type="button" onClick={() => setSearchOpen(false)} className="text-neutral-400 hover:text-neutral-700">
                <X size={20} />
              </button>
            </form>
            <div className="mt-4 pt-4 border-t border-neutral-100">
              <p className="text-xs font-sans text-neutral-400 mb-2 tracking-wider">POPULAR SEARCHES</p>
              <div className="flex flex-wrap gap-2">
                {['Blazer', 'Cargo Pants', 'Midi Dress', 'Tote Bag', 'Cardigan'].map(term => (
                  <button
                    key={term}
                    onClick={() => { navigate(`/products?search=${term}`); setSearchOpen(false); }}
                    className="text-xs bg-neutral-100 hover:bg-brand-50 hover:text-brand-600 px-3 py-1.5 rounded-full font-sans transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
