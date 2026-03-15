import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Tag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils';
import Button from '../../components/common/Button';
import ProductCard from '../../components/product/ProductCard';
import { PRODUCTS } from '../../data';

export default function CartPage() {
  const { items, itemCount, subtotal, shipping, tax, total, updateQuantity, removeItem, clearCart } = useCart();
  const navigate = useNavigate();
  const suggestions = PRODUCTS.filter(p => !items.some(i => i.productId === p.id)).slice(0, 4);

  if (items.length === 0) {
    return (
      <div className="pt-[72px] min-h-screen flex flex-col items-center justify-center px-4 text-center">
        <div className="w-20 h-20 bg-neutral-100 rounded-full flex items-center justify-center mb-5">
          <ShoppingBag size={36} className="text-neutral-300" />
        </div>
        <h2 className="font-display font-bold text-2xl text-neutral-900 mb-2">Your cart is empty</h2>
        <p className="text-sm font-sans text-neutral-500 mb-8 max-w-xs">Looks like you haven't added anything yet. Start exploring our collections!</p>
        <Link to="/products"><Button size="lg">Start Shopping <ArrowRight size={16} /></Button></Link>

        {suggestions.length > 0 && (
          <div className="mt-20 w-full max-w-5xl">
            <h3 className="font-display font-bold text-xl text-neutral-900 mb-6">You Might Like</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {suggestions.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="pt-[72px] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-display font-bold text-3xl text-neutral-900">
            Your Cart <span className="text-neutral-400 font-normal text-xl">({itemCount})</span>
          </h1>
          <button onClick={clearCart} className="text-sm font-sans text-neutral-400 hover:text-red-500 transition-colors">Clear cart</button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map(item => (
              <div key={`${item.productId}-${item.selectedVariant.id}`}
                className="flex gap-4 p-4 bg-white border border-neutral-100 rounded-2xl hover:border-neutral-200 transition-colors"
              >
                <Link to={`/products/${item.product.slug}`} className="w-20 sm:w-24 shrink-0">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-full aspect-[3/4] object-cover rounded-xl"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-sans text-neutral-400 mb-0.5">{item.product.category}</p>
                      <Link to={`/products/${item.product.slug}`} className="text-sm font-sans font-semibold text-neutral-900 hover:text-brand-500 transition-colors line-clamp-2">
                        {item.product.name}
                      </Link>
                      <div className="flex items-center gap-2 mt-1">
                        {item.selectedVariant.color && (
                          <div className="flex items-center gap-1.5">
                            <div className="w-3 h-3 rounded-full border border-neutral-200" style={{ backgroundColor: item.selectedVariant.colorHex }} />
                            <span className="text-xs font-mono text-neutral-500">{item.selectedVariant.color}</span>
                          </div>
                        )}
                        {item.selectedVariant.size && (
                          <span className="text-xs font-mono text-neutral-500">/ {item.selectedVariant.size}</span>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => removeItem(item.productId, item.selectedVariant.id)}
                      className="text-neutral-300 hover:text-red-500 transition-colors shrink-0 p-1"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    {/* Quantity */}
                    <div className="flex items-center border border-neutral-200 rounded-lg">
                      <button onClick={() => updateQuantity(item.productId, item.selectedVariant.id, item.quantity - 1)} className="p-2 hover:bg-neutral-50 transition-colors">
                        <Minus size={13} />
                      </button>
                      <span className="w-8 text-center text-sm font-mono">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.productId, item.selectedVariant.id, item.quantity + 1)} className="p-2 hover:bg-neutral-50 transition-colors">
                        <Plus size={13} />
                      </button>
                    </div>
                    <span className="text-sm font-sans font-semibold text-neutral-900">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))}

            {/* Promo Code */}
            <div className="p-4 border border-dashed border-neutral-200 rounded-2xl">
              <div className="flex gap-2">
                <div className="flex-1 flex items-center gap-2 border border-neutral-200 rounded-lg px-3 py-2">
                  <Tag size={16} className="text-neutral-400" />
                  <input
                    type="text"
                    placeholder="Enter promo code"
                    className="flex-1 text-sm font-sans outline-none placeholder-neutral-400"
                  />
                </div>
                <Button variant="outline">Apply</Button>
              </div>
              <p className="text-xs font-sans text-neutral-400 mt-2">Try: <span className="font-mono text-brand-500 cursor-pointer">FIRST10</span> for 10% off your first order</p>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-neutral-50 rounded-2xl p-6 sticky top-24">
              <h2 className="font-display font-semibold text-lg text-neutral-900 mb-5">Order Summary</h2>

              <div className="space-y-3 mb-5 text-sm font-sans">
                <div className="flex justify-between text-neutral-600">
                  <span>Subtotal ({itemCount} items)</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Shipping</span>
                  {shipping === 0
                    ? <span className="text-green-600 font-medium">Free</span>
                    : <span>{formatPrice(shipping)}</span>
                  }
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>GST (18%)</span>
                  <span>{formatPrice(tax)}</span>
                </div>
                {shipping > 0 && (
                  <div className="bg-amber-50 border border-amber-100 rounded-lg px-3 py-2 text-xs text-amber-700">
                    Add {formatPrice(1999 - subtotal)} more for free shipping!
                  </div>
                )}
              </div>

              <div className="border-t border-neutral-200 pt-4 mb-5">
                <div className="flex justify-between font-sans font-semibold text-neutral-900">
                  <span>Total</span>
                  <span className="font-display font-bold text-xl">{formatPrice(total)}</span>
                </div>
                <p className="text-xs font-sans text-neutral-400 mt-1">Inclusive of all taxes</p>
              </div>

              <Button fullWidth size="lg" onClick={() => navigate('/checkout')}>
                Proceed to Checkout <ArrowRight size={16} />
              </Button>

              <Link to="/products" className="block text-center text-sm font-sans text-neutral-400 hover:text-neutral-700 mt-4 transition-colors">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>

        {/* Suggestions */}
        {suggestions.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display font-bold text-xl text-neutral-900 mb-6">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {suggestions.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
