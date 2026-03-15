import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Product } from '../../types';
import { formatPrice, getDiscount, getUniqueColors } from '../../utils';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

interface Props {
  product: Product;
  className?: string;
}

export default function ProductCard({ product, className = '' }: Props) {
  const [imageIndex, setImageIndex] = useState(0);
  const [adding, setAdding] = useState(false);
  const { addItem } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const discount = getDiscount(product.price, product.originalPrice);
  const colors = getUniqueColors(product);
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    const firstVariant = product.variants.find(v => v.stock > 0);
    if (!firstVariant) return;
    setAdding(true);
    addItem(product, firstVariant, 1);
    setTimeout(() => setAdding(false), 1200);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(product.id);
  };

  return (
    <div className={`group relative bg-white ${className}`}>
      {/* Image Container */}
      <Link to={`/products/${product.slug}`} className="block relative overflow-hidden rounded-xl aspect-[3/4] bg-neutral-100">
        <img
          src={product.images[imageIndex]}
          alt={product.name}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          onMouseEnter={() => product.images[1] && setImageIndex(1)}
          onMouseLeave={() => setImageIndex(0)}
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.newArrival && (
            <span className="bg-neutral-950 text-white text-[10px] font-mono px-2 py-1 rounded tracking-wider">NEW</span>
          )}
          {discount && (
            <span className="bg-brand-500 text-white text-[10px] font-mono px-2 py-1 rounded tracking-wider">-{discount}%</span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
            wishlisted
              ? 'bg-brand-500 text-white'
              : 'bg-white/90 text-neutral-600 opacity-0 group-hover:opacity-100 hover:bg-brand-50 hover:text-brand-500'
          }`}
        >
          <Heart size={14} fill={wishlisted ? 'currentColor' : 'none'} />
        </button>

        {/* Add to Cart */}
        <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          <button
            onClick={handleAddToCart}
            className={`w-full py-2.5 rounded-lg text-sm font-sans font-medium flex items-center justify-center gap-2 transition-all duration-200 ${
              adding
                ? 'bg-green-600 text-white'
                : 'bg-neutral-950 text-white hover:bg-brand-500'
            }`}
          >
            <ShoppingBag size={14} />
            {adding ? 'Added!' : 'Quick Add'}
          </button>
        </div>
      </Link>

      {/* Info */}
      <div className="mt-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-sans text-neutral-400 mb-0.5">{product.category}</p>
            <Link to={`/products/${product.slug}`} className="text-sm font-sans font-medium text-neutral-900 hover:text-brand-500 transition-colors line-clamp-1">
              {product.name}
            </Link>
          </div>
        </div>

        {/* Rating */}
        {product.reviewCount > 0 && (
          <div className="flex items-center gap-1 mt-1">
            <Star size={11} className="text-amber-400 fill-amber-400" />
            <span className="text-xs font-sans text-neutral-500">{product.rating} ({product.reviewCount})</span>
          </div>
        )}

        {/* Price */}
        <div className="flex items-center gap-2 mt-1.5">
          <span className="text-sm font-sans font-semibold text-neutral-900">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-xs font-sans text-neutral-400 line-through">{formatPrice(product.originalPrice)}</span>
          )}
        </div>

        {/* Colors */}
        {colors.length > 1 && (
          <div className="flex items-center gap-1.5 mt-2">
            {colors.map(v => (
              <span
                key={v.id}
                className="w-3.5 h-3.5 rounded-full border border-neutral-200 cursor-pointer hover:scale-125 transition-transform"
                style={{ backgroundColor: v.colorHex }}
                title={v.color}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
