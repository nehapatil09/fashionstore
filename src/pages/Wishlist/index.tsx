import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import { PRODUCTS } from '../../data';
import ProductCard from '../../components/product/ProductCard';
import Button from '../../components/common/Button';

export default function WishlistPage() {
  const { wishlist } = useWishlist();
  const products = PRODUCTS.filter(p => wishlist.includes(p.id));

  return (
    <div className="pt-[72px] min-h-screen">
      <div className="bg-neutral-50 border-b border-neutral-100 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h1 className="font-display font-bold text-3xl text-neutral-900">My Wishlist</h1>
          <p className="text-sm font-sans text-neutral-500 mt-1">{products.length} saved items</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {products.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-5">
              <Heart size={36} className="text-neutral-300" />
            </div>
            <h2 className="font-display font-bold text-2xl text-neutral-900 mb-2">Nothing saved yet</h2>
            <p className="text-sm font-sans text-neutral-500 mb-8">Tap the heart on any product to save it here.</p>
            <Link to="/products"><Button size="lg">Explore Products <ArrowRight size={16} /></Button></Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {products.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}
