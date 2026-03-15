import React, { useState } from 'react';
import { ChevronDown, ChevronUp, SlidersHorizontal, X } from 'lucide-react';
import { ProductFilters } from '../../types';
import { CATEGORIES, COLLECTIONS, SIZES, COLORS } from '../../data';
import Button from '../common/Button';

interface Props {
  filters: ProductFilters;
  onChange: (filters: ProductFilters) => void;
  productCount: number;
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="border-b border-neutral-100 pb-4 mb-4">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between text-sm font-sans font-semibold text-neutral-800 mb-3 hover:text-brand-500 transition-colors"
      >
        {title}
        {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      {open && <div>{children}</div>}
    </div>
  );
}

export default function ProductFilters({ filters, onChange, productCount }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const update = (key: keyof ProductFilters, value: unknown) => {
    onChange({ ...filters, [key]: value });
  };

  const toggleArray = (key: 'sizes' | 'colors', value: string) => {
    const arr = (filters[key] as string[]) || [];
    const updated = arr.includes(value) ? arr.filter(v => v !== value) : [...arr, value];
    update(key, updated.length ? updated : undefined);
  };

  const hasActiveFilters = !!(
    (filters.category && filters.category !== 'All') ||
    (filters.collection && filters.collection !== 'All') ||
    filters.minPrice ||
    filters.maxPrice ||
    (filters.sizes?.length) ||
    (filters.colors?.length)
  );

  const clearAll = () => onChange({ sortBy: filters.sortBy, search: filters.search });

  const FilterContent = () => (
    <div>
      {hasActiveFilters && (
        <button
          onClick={clearAll}
          className="flex items-center gap-1.5 text-xs font-sans text-brand-500 hover:text-brand-600 mb-4"
        >
          <X size={12} /> Clear all filters
        </button>
      )}

      <Section title="Category">
        <div className="flex flex-col gap-1.5">
          {CATEGORIES.map(cat => (
            <label key={cat} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                name="category"
                checked={(filters.category || 'All') === cat}
                onChange={() => update('category', cat)}
                className="accent-brand-500"
              />
              <span className="text-sm font-sans text-neutral-600 group-hover:text-neutral-900 transition-colors">{cat}</span>
            </label>
          ))}
        </div>
      </Section>

      <Section title="Collection">
        <div className="flex flex-col gap-1.5">
          {COLLECTIONS.map(col => (
            <label key={col} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                name="collection"
                checked={(filters.collection || 'All') === col}
                onChange={() => update('collection', col)}
                className="accent-brand-500"
              />
              <span className="text-sm font-sans text-neutral-600 group-hover:text-neutral-900 transition-colors">{col}</span>
            </label>
          ))}
        </div>
      </Section>

      <Section title="Price Range">
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.minPrice ?? ''}
            onChange={e => update('minPrice', e.target.value ? Number(e.target.value) : undefined)}
            className="w-full border border-neutral-200 rounded-lg px-3 py-2 text-sm font-sans outline-none focus:border-brand-400"
          />
          <span className="text-neutral-400 text-sm">–</span>
          <input
            type="number"
            placeholder="Max"
            value={filters.maxPrice ?? ''}
            onChange={e => update('maxPrice', e.target.value ? Number(e.target.value) : undefined)}
            className="w-full border border-neutral-200 rounded-lg px-3 py-2 text-sm font-sans outline-none focus:border-brand-400"
          />
        </div>
        <div className="flex flex-wrap gap-1.5 mt-2">
          {[['Under ₹999', 0, 999], ['₹999–₹1999', 999, 1999], ['₹1999–₹3000', 1999, 3000], ['Above ₹3000', 3000, undefined]].map(([label, min, max]) => (
            <button
              key={String(label)}
              onClick={() => onChange({ ...filters, minPrice: Number(min), maxPrice: max as number | undefined })}
              className="text-xs font-sans bg-neutral-100 hover:bg-brand-100 hover:text-brand-700 px-2.5 py-1 rounded-full transition-colors"
            >
              {String(label)}
            </button>
          ))}
        </div>
      </Section>

      <Section title="Size">
        <div className="flex flex-wrap gap-2">
          {SIZES.map(size => {
            const selected = filters.sizes?.includes(size);
            return (
              <button
                key={size}
                onClick={() => toggleArray('sizes', size)}
                className={`w-10 h-10 rounded-lg text-xs font-mono font-medium border transition-all ${
                  selected
                    ? 'bg-neutral-950 text-white border-neutral-950'
                    : 'bg-white text-neutral-700 border-neutral-200 hover:border-neutral-900'
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </Section>

      <Section title="Color">
        <div className="flex flex-wrap gap-2">
          {COLORS.map(c => {
            const selected = filters.colors?.includes(c.name);
            return (
              <button
                key={c.name}
                onClick={() => toggleArray('colors', c.name)}
                title={c.name}
                className={`w-7 h-7 rounded-full border-2 transition-all hover:scale-110 ${
                  selected ? 'border-brand-500 scale-110' : 'border-transparent hover:border-neutral-300'
                }`}
                style={{ backgroundColor: c.hex }}
              />
            );
          })}
        </div>
      </Section>
    </div>
  );

  return (
    <>
      {/* Mobile Trigger */}
      <button
        onClick={() => setMobileOpen(true)}
        className="md:hidden flex items-center gap-2 text-sm font-sans font-medium border border-neutral-200 px-4 py-2 rounded-lg hover:border-neutral-900 transition-colors"
      >
        <SlidersHorizontal size={16} />
        Filter {hasActiveFilters && <span className="bg-brand-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">!</span>}
      </button>

      {/* Desktop Sidebar */}
      <div className="hidden md:block w-56 shrink-0">
        <div className="sticky top-24">
          <h3 className="font-sans font-semibold text-sm tracking-widest text-neutral-900 mb-4 uppercase">Filters</h3>
          <FilterContent />
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl p-6 max-h-[85vh] overflow-y-auto animate-slide-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-semibold text-lg">Filters</h3>
              <button onClick={() => setMobileOpen(false)}><X size={20} /></button>
            </div>
            <FilterContent />
            <Button fullWidth onClick={() => setMobileOpen(false)} className="mt-2">
              Show {productCount} Products
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
