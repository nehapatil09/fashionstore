import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Grid3X3, Grid2X2, LayoutList, ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import { ProductFilters as FiltersType } from '../../types';
import { useProducts } from '../../hooks';
import ProductCard from '../../components/product/ProductCard';
import { ProductCardSkeleton } from '../../components/common/Skeleton';
import Button from '../../components/common/Button';
import { CATEGORIES, COLLECTIONS, SIZES, COLORS } from '../../data';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'popular', label: 'Most Popular' },
] as const;

function FilterPanel({ filters, onChange }: { filters: FiltersType; onChange: (f: FiltersType) => void }) {
  const update = (key: keyof FiltersType, value: unknown) => onChange({ ...filters, [key]: value });
  const toggleArray = (key: 'sizes' | 'colors', value: string) => {
    const arr = (filters[key] as string[]) || [];
    const updated = arr.includes(value) ? arr.filter(v => v !== value) : [...arr, value];
    update(key, updated.length ? updated : undefined);
  };
  const hasActive = !!(
    (filters.category && filters.category !== 'All') ||
    (filters.collection && filters.collection !== 'All') ||
    filters.minPrice !== undefined || filters.maxPrice !== undefined ||
    filters.sizes?.length || filters.colors?.length
  );

  return (
    <div>
      {hasActive && (
        <button onClick={() => onChange({ sortBy: filters.sortBy, search: filters.search })}
          className="flex items-center gap-1.5 text-xs font-sans text-brand-500 hover:text-brand-600 mb-4">
          <X size={12} /> Clear all filters
        </button>
      )}
      <div className="mb-5">
        <p className="text-xs font-sans font-semibold text-neutral-700 uppercase tracking-widest mb-2.5">Category</p>
        <div className="flex flex-col gap-1.5">
          {CATEGORIES.map(cat => (
            <label key={cat} className="flex items-center gap-2 cursor-pointer group">
              <input type="radio" name="cat" checked={(filters.category || 'All') === cat}
                onChange={() => update('category', cat)} className="accent-brand-500" />
              <span className="text-sm font-sans text-neutral-600 group-hover:text-neutral-900 transition-colors">{cat}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="mb-5">
        <p className="text-xs font-sans font-semibold text-neutral-700 uppercase tracking-widest mb-2.5">Collection</p>
        <div className="flex flex-col gap-1.5">
          {COLLECTIONS.map(col => (
            <label key={col} className="flex items-center gap-2 cursor-pointer group">
              <input type="radio" name="col" checked={(filters.collection || 'All') === col}
                onChange={() => update('collection', col)} className="accent-brand-500" />
              <span className="text-sm font-sans text-neutral-600 group-hover:text-neutral-900 transition-colors">{col}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="mb-5">
        <p className="text-xs font-sans font-semibold text-neutral-700 uppercase tracking-widest mb-2.5">Price Range</p>
        <div className="flex items-center gap-2 mb-2">
          <input type="number" placeholder="Min" value={filters.minPrice ?? ''}
            onChange={e => update('minPrice', e.target.value ? Number(e.target.value) : undefined)}
            className="w-full border border-neutral-200 rounded-lg px-3 py-2 text-sm font-sans outline-none focus:border-brand-400" />
          <span className="text-neutral-400">–</span>
          <input type="number" placeholder="Max" value={filters.maxPrice ?? ''}
            onChange={e => update('maxPrice', e.target.value ? Number(e.target.value) : undefined)}
            className="w-full border border-neutral-200 rounded-lg px-3 py-2 text-sm font-sans outline-none focus:border-brand-400" />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {([['< ₹999', 0, 999], ['₹999–1999', 999, 1999], ['₹1999–3000', 1999, 3000], ['> ₹3000', 3000, undefined]] as const).map(([label, min, max]) => (
            <button key={String(label)}
              onClick={() => onChange({ ...filters, minPrice: Number(min), maxPrice: max as number | undefined })}
              className="text-xs font-sans bg-neutral-100 hover:bg-brand-100 hover:text-brand-700 px-2.5 py-1 rounded-full transition-colors">
              {String(label)}
            </button>
          ))}
        </div>
      </div>
      <div className="mb-5">
        <p className="text-xs font-sans font-semibold text-neutral-700 uppercase tracking-widest mb-2.5">Size</p>
        <div className="flex flex-wrap gap-2">
          {SIZES.map(size => {
            const selected = filters.sizes?.includes(size);
            return (
              <button key={size} onClick={() => toggleArray('sizes', size)}
                className={`w-10 h-10 rounded-lg text-xs font-mono font-medium border transition-all ${selected ? 'bg-neutral-950 text-white border-neutral-950' : 'bg-white text-neutral-700 border-neutral-200 hover:border-neutral-900'}`}>
                {size}
              </button>
            );
          })}
        </div>
      </div>
      <div className="mb-2">
        <p className="text-xs font-sans font-semibold text-neutral-700 uppercase tracking-widest mb-2.5">Color</p>
        <div className="flex flex-wrap gap-2">
          {COLORS.map(c => {
            const selected = filters.colors?.includes(c.name);
            return (
              <button key={c.name} onClick={() => toggleArray('colors', c.name)} title={c.name}
                className={`w-7 h-7 rounded-full border-2 transition-all hover:scale-110 ${selected ? 'border-brand-500 scale-110' : 'border-transparent hover:border-neutral-300'}`}
                style={{ backgroundColor: c.hex }} />
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [grid, setGrid] = useState<2 | 3 | 4>(4);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [filters, setFilters] = useState<FiltersType>({
    category: searchParams.get('category') || 'All',
    collection: searchParams.get('collection') || 'All',
    search: searchParams.get('search') || undefined,
    sortBy: 'newest',
  });

  useEffect(() => {
    setFilters(prev => ({
      ...prev,
      category: searchParams.get('category') || 'All',
      collection: searchParams.get('collection') || 'All',
      search: searchParams.get('search') || undefined,
    }));
  }, [searchParams]);

  const { products, loading, total } = useProducts(filters);

  const handleFiltersChange = (updated: FiltersType) => {
    setFilters(updated);
    const params: Record<string, string> = {};
    if (updated.category && updated.category !== 'All') params.category = updated.category;
    if (updated.collection && updated.collection !== 'All') params.collection = updated.collection;
    if (updated.search) params.search = updated.search;
    setSearchParams(params);
  };

  const hasActiveFilters = !!(
    (filters.category && filters.category !== 'All') ||
    (filters.collection && filters.collection !== 'All') ||
    filters.minPrice !== undefined || filters.maxPrice !== undefined ||
    filters.sizes?.length || filters.colors?.length
  );

  const breadcrumb = [
    filters.category && filters.category !== 'All' ? filters.category : null,
    filters.collection && filters.collection !== 'All' ? filters.collection : null,
    filters.search ? `"${filters.search}"` : null,
  ].filter(Boolean).join(' · ') || 'All Products';

  const gridCols: Record<number, string> = {
    2: 'grid-cols-2', 3: 'grid-cols-2 sm:grid-cols-3', 4: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
  };

  return (
    <div className="pt-[72px] min-h-screen">
      <div className="bg-neutral-50 border-b border-neutral-100 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-xs font-mono text-neutral-400 tracking-widest mb-1">SHOP</p>
          <h1 className="font-display font-bold text-3xl text-neutral-900">{breadcrumb}</h1>
          <p className="text-sm font-sans text-neutral-500 mt-1">{loading ? 'Loading...' : `${total} product${total !== 1 ? 's' : ''}`}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Toolbar */}
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => setMobileFilterOpen(true)}
            className="md:hidden flex items-center gap-2 text-sm font-sans font-medium border border-neutral-200 px-4 py-2 rounded-lg hover:border-neutral-900 transition-colors">
            <SlidersHorizontal size={16} />
            Filter
            {hasActiveFilters && <span className="bg-brand-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-mono">!</span>}
          </button>
          <div className="flex items-center gap-3 ml-auto">
            <div className="relative">
              <select value={filters.sortBy || 'newest'}
                onChange={e => handleFiltersChange({ ...filters, sortBy: e.target.value as FiltersType['sortBy'] })}
                className="appearance-none bg-white border border-neutral-200 rounded-lg pl-3 pr-8 py-2 text-sm font-sans text-neutral-700 outline-none cursor-pointer hover:border-neutral-900 transition-colors">
                {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
              <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
            </div>
            <div className="hidden md:flex items-center border border-neutral-200 rounded-lg overflow-hidden">
              {([2, 3, 4] as const).map(n => (
                <button key={n} onClick={() => setGrid(n)}
                  className={`p-2 transition-colors ${grid === n ? 'bg-neutral-950 text-white' : 'text-neutral-500 hover:bg-neutral-50'}`}>
                  {n === 2 ? <Grid2X2 size={16} /> : n === 3 ? <LayoutList size={16} /> : <Grid3X3 size={16} />}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden md:block w-56 shrink-0">
            <div className="sticky top-24">
              <p className="font-sans font-semibold text-xs tracking-widest text-neutral-900 mb-4 uppercase">Filters</p>
              <FilterPanel filters={filters} onChange={handleFiltersChange} />
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1 min-w-0">
            {loading ? (
              <div className={`grid ${gridCols[grid]} gap-4 sm:gap-6`}>
                {Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-20">
                <p className="font-display text-2xl text-neutral-300 mb-3">No products found</p>
                <p className="text-sm font-sans text-neutral-400 mb-6">Try adjusting your filters or search term.</p>
                <button onClick={() => handleFiltersChange({ sortBy: filters.sortBy })}
                  className="text-sm font-sans text-brand-500 hover:text-brand-600">Clear all filters</button>
              </div>
            ) : (
              <div className={`grid ${gridCols[grid]} gap-4 sm:gap-6`}>
                {products.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileFilterOpen(false)} />
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl p-6 max-h-[85vh] overflow-y-auto animate-slide-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-semibold text-lg">Filters</h3>
              <button onClick={() => setMobileFilterOpen(false)}><X size={20} /></button>
            </div>
            <FilterPanel filters={filters} onChange={handleFiltersChange} />
            <Button fullWidth onClick={() => setMobileFilterOpen(false)} className="mt-4">Show {total} Products</Button>
          </div>
        </div>
      )}
    </div>
  );
}
