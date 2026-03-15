import { Product, ProductFilters } from '../types';

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
};

export const getDiscount = (price: number, originalPrice?: number): number | null => {
  if (!originalPrice || originalPrice <= price) return null;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
};

export const filterProducts = (products: Product[], filters: ProductFilters): Product[] => {
  let result = [...products];

  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q)) ||
      p.category.toLowerCase().includes(q)
    );
  }

  if (filters.category && filters.category !== 'All') {
    result = result.filter(p => p.category === filters.category);
  }

  if (filters.collection && filters.collection !== 'All') {
    result = result.filter(p => p.collection === filters.collection);
  }

  if (filters.minPrice !== undefined) {
    result = result.filter(p => p.price >= (filters.minPrice ?? 0));
  }

  if (filters.maxPrice !== undefined) {
    result = result.filter(p => p.price <= (filters.maxPrice ?? Infinity));
  }

  if (filters.sizes && filters.sizes.length > 0) {
    result = result.filter(p =>
      p.variants.some(v => v.size && filters.sizes!.includes(v.size))
    );
  }

  if (filters.colors && filters.colors.length > 0) {
    result = result.filter(p =>
      p.variants.some(v => v.color && filters.colors!.includes(v.color))
    );
  }

  if (filters.sortBy) {
    switch (filters.sortBy) {
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'popular':
        result.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
    }
  }

  return result;
};

export const getStarArray = (rating: number): ('full' | 'half' | 'empty')[] => {
  const stars: ('full' | 'half' | 'empty')[] = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) stars.push('full');
    else if (rating >= i - 0.5) stars.push('half');
    else stars.push('empty');
  }
  return stars;
};

export const getUniqueColors = (product: Product) => {
  const seen = new Set<string>();
  return product.variants.filter(v => {
    if (!v.color || seen.has(v.color)) return false;
    seen.add(v.color);
    return true;
  });
};

export const getUniqueSizes = (product: Product): string[] => {
  const seen = new Set<string>();
  product.variants.forEach(v => { if (v.size) seen.add(v.size); });
  const order = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  return [...seen].sort((a, b) => order.indexOf(a) - order.indexOf(b));
};

export const getVariantByColorAndSize = (product: Product, color?: string, size?: string) => {
  return product.variants.find(v => {
    if (color && size) return v.color === color && v.size === size;
    if (color) return v.color === color;
    if (size) return v.size === size;
    return true;
  });
};
