import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag, Truck, RotateCcw, Shield, Share2, ChevronRight, Star, Minus, Plus } from 'lucide-react';
import { PRODUCTS } from '../../data';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../components/common/Toast';
import { formatPrice, getDiscount, getUniqueColors, getUniqueSizes, getVariantByColorAndSize } from '../../utils';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import StarRating from '../../components/common/StarRating';
import ProductCard from '../../components/product/ProductCard';
import { Review } from '../../types';
import { useAuth } from '../../context/AuthContext';

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const product = PRODUCTS.find(p => p.slug === slug);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(
    product ? getUniqueColors(product)[0]?.color : undefined
  );
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [tab, setTab] = useState<'description' | 'reviews'>('description');
  const { addItem } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { showToast } = useToast();
  const { isAuthenticated, user } = useAuth();

  if (!product) {
    return (
      <div className="pt-[72px] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="font-display text-3xl text-neutral-300 mb-4">Product not found</p>
          <Button onClick={() => navigate('/products')}>Back to Products</Button>
        </div>
      </div>
    );
  }

  const colors = getUniqueColors(product);
  const sizes = getUniqueSizes(product);
  const selectedVariant = getVariantByColorAndSize(product, selectedColor, selectedSize);
  const discount = getDiscount(product.price, product.originalPrice);
  const wishlisted = isWishlisted(product.id);
  const related = PRODUCTS.filter(p => p.id !== product.id && (p.category === product.category || p.collection === product.collection)).slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedVariant) {
      showToast('Please select your size and color', 'warning');
      return;
    }
    if (selectedVariant.stock === 0) {
      showToast('This variant is out of stock', 'error');
      return;
    }
    addItem(product, selectedVariant, quantity);
    showToast(`${product.name} added to cart!`, 'success');
  };

  const handleBuyNow = () => {
    if (!selectedVariant) {
      showToast('Please select your size and color', 'warning');
      return;
    }
    addItem(product, selectedVariant, quantity);
    navigate('/checkout');
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      showToast('Please login to submit a review', 'info');
      return;
    }
    if (!reviewText.trim()) return;
    const newReview: Review = {
      id: `r${Date.now()}`,
      userId: user!.id,
      userName: user!.name,
      rating: reviewRating,
      comment: reviewText,
      createdAt: new Date().toISOString().split('T')[0],
    };
    product.reviews.push(newReview);
    product.rating = ((product.rating * product.reviewCount) + reviewRating) / (product.reviewCount + 1);
    product.reviewCount += 1;
    setReviewText('');
    setReviewRating(5);
    showToast('Review submitted!', 'success');
  };

  return (
    <div className="pt-[72px] min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <nav className="flex items-center gap-1.5 text-xs font-sans text-neutral-400">
          <Link to="/" className="hover:text-neutral-700">Home</Link>
          <ChevronRight size={12} />
          <Link to="/products" className="hover:text-neutral-700">Products</Link>
          <ChevronRight size={12} />
          <Link to={`/products?category=${product.category}`} className="hover:text-neutral-700">{product.category}</Link>
          <ChevronRight size={12} />
          <span className="text-neutral-700 truncate max-w-[160px]">{product.name}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          {/* IMAGES */}
          <div className="flex gap-3">
            {/* Thumbnails */}
            <div className="flex flex-col gap-2 w-16 sm:w-20">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`rounded-xl overflow-hidden border-2 transition-all aspect-square ${
                    selectedImage === i ? 'border-neutral-950' : 'border-transparent hover:border-neutral-300'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Main Image */}
            <div className="flex-1 rounded-2xl overflow-hidden aspect-[3/4] bg-neutral-100">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover object-top transition-all duration-300"
              />
            </div>
          </div>

          {/* DETAILS */}
          <div>
            <div className="flex items-start justify-between gap-4 mb-2">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="default">{product.category}</Badge>
                  <Badge variant="info">{product.collection}</Badge>
                  {product.newArrival && <Badge variant="brand">New</Badge>}
                </div>
                <h1 className="font-display font-bold text-3xl text-neutral-900">{product.name}</h1>
              </div>
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`shrink-0 p-2.5 rounded-full border transition-all ${
                  wishlisted ? 'bg-brand-50 border-brand-200 text-brand-500' : 'border-neutral-200 text-neutral-500 hover:border-brand-200 hover:text-brand-400'
                }`}
              >
                <Heart size={20} fill={wishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Rating */}
            {product.reviewCount > 0 && (
              <div className="flex items-center gap-2 mb-4">
                <StarRating rating={product.rating} size={16} />
                <span className="text-sm font-sans text-neutral-500">{product.rating} · {product.reviewCount} reviews</span>
              </div>
            )}

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="font-display font-bold text-3xl text-neutral-900">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <>
                  <span className="text-lg font-sans text-neutral-400 line-through">{formatPrice(product.originalPrice)}</span>
                  {discount && <Badge variant="danger">-{discount}%</Badge>}
                </>
              )}
            </div>

            {/* Color Selector */}
            {colors.length > 0 && (
              <div className="mb-5">
                <p className="text-xs font-sans font-semibold text-neutral-700 uppercase tracking-wider mb-2.5">
                  Color: <span className="text-brand-500 normal-case font-normal">{selectedColor || 'Select'}</span>
                </p>
                <div className="flex gap-2.5">
                  {colors.map(v => (
                    <button
                      key={v.id}
                      onClick={() => setSelectedColor(v.color)}
                      title={v.color}
                      className={`w-9 h-9 rounded-full border-4 transition-all hover:scale-110 ${
                        selectedColor === v.color ? 'border-brand-500 scale-110' : 'border-neutral-200'
                      }`}
                      style={{ backgroundColor: v.colorHex }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size Selector */}
            {sizes.length > 0 && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2.5">
                  <p className="text-xs font-sans font-semibold text-neutral-700 uppercase tracking-wider">
                    Size: <span className="text-brand-500 normal-case font-normal">{selectedSize || 'Select'}</span>
                  </p>
                  <button className="text-xs font-sans text-neutral-400 hover:text-neutral-700 underline">Size Guide</button>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {sizes.map(size => {
                    const v = getVariantByColorAndSize(product, selectedColor, size);
                    const outOfStock = !v || v.stock === 0;
                    return (
                      <button
                        key={size}
                        onClick={() => !outOfStock && setSelectedSize(size)}
                        disabled={outOfStock}
                        className={`min-w-[44px] h-11 px-3 rounded-xl text-sm font-mono font-medium border transition-all ${
                          selectedSize === size
                            ? 'bg-neutral-950 text-white border-neutral-950'
                            : outOfStock
                            ? 'bg-neutral-50 text-neutral-300 border-neutral-100 cursor-not-allowed line-through'
                            : 'bg-white text-neutral-700 border-neutral-200 hover:border-neutral-950'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border border-neutral-200 rounded-xl">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="p-2.5 text-neutral-600 hover:text-neutral-900 transition-colors">
                  <Minus size={16} />
                </button>
                <span className="w-10 text-center text-sm font-mono font-medium">{quantity}</span>
                <button onClick={() => setQuantity(q => Math.min(selectedVariant?.stock ?? 10, q + 1))} className="p-2.5 text-neutral-600 hover:text-neutral-900 transition-colors">
                  <Plus size={16} />
                </button>
              </div>
              {selectedVariant && selectedVariant.stock <= 5 && selectedVariant.stock > 0 && (
                <span className="text-xs font-sans text-amber-600">Only {selectedVariant.stock} left!</span>
              )}
            </div>

            {/* CTAs */}
            <div className="flex gap-3 mb-6">
              <Button onClick={handleAddToCart} fullWidth size="lg" variant="outline">
                <ShoppingBag size={18} /> Add to Cart
              </Button>
              <Button onClick={handleBuyNow} fullWidth size="lg" variant="primary">
                Buy Now
              </Button>
            </div>

            {/* Share */}
            <button className="flex items-center gap-2 text-sm font-sans text-neutral-400 hover:text-neutral-700 mb-8 transition-colors">
              <Share2 size={16} /> Share this product
            </button>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-3 p-4 bg-neutral-50 rounded-2xl">
              {[
                { icon: Truck, text: 'Free delivery above ₹1,999' },
                { icon: RotateCcw, text: '15-day easy returns' },
                { icon: Shield, text: 'Secure checkout' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex flex-col items-center text-center gap-1.5">
                  <Icon size={18} className="text-brand-500" />
                  <p className="text-[10px] font-sans text-neutral-600 leading-tight">{text}</p>
                </div>
              ))}
            </div>

            {/* Tags */}
            <div className="mt-5 flex flex-wrap gap-2">
              {product.tags.map(tag => (
                <span key={tag} className="text-xs font-mono text-neutral-400 bg-neutral-100 px-2.5 py-1 rounded-full">#{tag}</span>
              ))}
            </div>
          </div>
        </div>

        {/* TABS */}
        <div className="mt-16">
          <div className="flex gap-0 border-b border-neutral-200 mb-8">
            {(['description', 'reviews'] as const).map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-6 py-3 text-sm font-sans font-medium capitalize transition-colors border-b-2 -mb-px ${
                  tab === t ? 'border-neutral-950 text-neutral-950' : 'border-transparent text-neutral-400 hover:text-neutral-700'
                }`}
              >
                {t} {t === 'reviews' && `(${product.reviews.length})`}
              </button>
            ))}
          </div>

          {tab === 'description' && (
            <div className="max-w-2xl">
              <p className="font-sans text-neutral-700 leading-relaxed mb-6">{product.description}</p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  ['Material', 'Premium quality fabric'],
                  ['Fit', 'Regular / Relaxed Fit'],
                  ['Care', 'Machine wash cold'],
                  ['Origin', 'Made in India'],
                ].map(([k, v]) => (
                  <div key={k} className="flex gap-3 p-3 bg-neutral-50 rounded-xl">
                    <span className="text-xs font-mono text-neutral-400 w-20 shrink-0">{k}</span>
                    <span className="text-xs font-sans text-neutral-700">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'reviews' && (
            <div className="max-w-2xl">
              {/* Rating Summary */}
              {product.reviewCount > 0 && (
                <div className="flex items-center gap-6 p-5 bg-neutral-50 rounded-2xl mb-8">
                  <div className="text-center">
                    <p className="font-display font-bold text-5xl text-neutral-900">{product.rating.toFixed(1)}</p>
                    <StarRating rating={product.rating} size={16} />
                    <p className="text-xs font-sans text-neutral-500 mt-1">{product.reviewCount} reviews</p>
                  </div>
                  <div className="flex-1">
                    {[5, 4, 3, 2, 1].map(n => {
                      const count = product.reviews.filter(r => Math.round(r.rating) === n).length;
                      const pct = product.reviewCount ? (count / product.reviewCount) * 100 : 0;
                      return (
                        <div key={n} className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-mono text-neutral-500 w-3">{n}</span>
                          <Star size={10} className="text-amber-400 fill-amber-400" />
                          <div className="flex-1 h-1.5 bg-neutral-200 rounded-full overflow-hidden">
                            <div className="h-full bg-amber-400 rounded-full" style={{ width: `${pct}%` }} />
                          </div>
                          <span className="text-xs font-mono text-neutral-400 w-4">{count}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Reviews List */}
              <div className="space-y-5 mb-8">
                {product.reviews.length === 0 ? (
                  <p className="text-sm font-sans text-neutral-400 text-center py-8">No reviews yet. Be the first!</p>
                ) : (
                  product.reviews.map(r => (
                    <div key={r.id} className="p-4 border border-neutral-100 rounded-2xl">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div>
                          <p className="text-sm font-sans font-semibold text-neutral-900">{r.userName}</p>
                          <p className="text-xs font-mono text-neutral-400">{r.createdAt}</p>
                        </div>
                        <StarRating rating={r.rating} size={13} />
                      </div>
                      <p className="text-sm font-sans text-neutral-700 leading-relaxed">{r.comment}</p>
                    </div>
                  ))
                )}
              </div>

              {/* Review Form */}
              <div className="border-t border-neutral-100 pt-8">
                <h3 className="font-display font-semibold text-lg mb-4">Write a Review</h3>
                <form onSubmit={handleReviewSubmit}>
                  <div className="mb-4">
                    <p className="text-xs font-sans font-semibold text-neutral-600 uppercase tracking-wider mb-2">Your Rating</p>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map(n => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setReviewRating(n)}
                          className="p-1"
                        >
                          <Star size={22} className={n <= reviewRating ? 'text-amber-400 fill-amber-400' : 'text-neutral-200 fill-neutral-200'} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea
                    value={reviewText}
                    onChange={e => setReviewText(e.target.value)}
                    placeholder="Share your experience with this product..."
                    rows={4}
                    className="w-full border border-neutral-200 rounded-xl px-4 py-3 text-sm font-sans text-neutral-900 outline-none resize-none focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20 placeholder-neutral-400"
                  />
                  <Button type="submit" className="mt-3" disabled={!reviewText.trim()}>Submit Review</Button>
                </form>
              </div>
            </div>
          )}
        </div>

        {/* RELATED */}
        {related.length > 0 && (
          <div className="mt-20">
            <h2 className="font-display font-bold text-2xl text-neutral-900 mb-6">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
