import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, RefreshCw, Shield, Headphones } from 'lucide-react';
import { PRODUCTS, COLLECTIONS, CATEGORIES } from '../../data';
import ProductCard from '../../components/product/ProductCard';
import Button from '../../components/common/Button';

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1600&q=80',
    tag: 'New Arrivals',
    title: 'Wear the\nSeason',
    sub: 'Fresh drops for the bold & expressive. Summer 2025 is here.',
    cta: 'Shop New Arrivals',
    link: '/products?collection=New Arrivals',
  },
  {
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=80',
    tag: 'Street Style',
    title: 'Street\nReady',
    sub: 'Effortless edge for every occasion. Curated for the streets.',
    cta: 'Shop Street Style',
    link: '/products?collection=Street Style',
  },
  {
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1600&q=80',
    tag: 'Minimal Edit',
    title: 'Quiet\nLuxury',
    sub: 'Stripped back. Refined. Timeless pieces for a curated wardrobe.',
    cta: 'Explore Collection',
    link: '/products?collection=Minimal Edit',
  },
];

const FEATURES = [
  { icon: Truck, title: 'Free Shipping', desc: 'On orders above ₹1,999' },
  { icon: RefreshCw, title: 'Easy Returns', desc: '15-day hassle-free returns' },
  { icon: Shield, title: 'Secure Payment', desc: '100% protected checkout' },
  { icon: Headphones, title: '24/7 Support', desc: 'Dedicated customer care' },
];

export default function HomePage() {
  const [slide, setSlide] = useState(0);
  const featured = PRODUCTS.filter(p => p.featured);
  const newArrivals = PRODUCTS.filter(p => p.newArrival);

  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % HERO_SLIDES.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="pt-[72px]">
      {/* HERO */}
      <section className="relative h-[90vh] min-h-[580px] overflow-hidden bg-neutral-950">
        {HERO_SLIDES.map((s, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === slide ? 'opacity-100' : 'opacity-0'}`}
          >
            <img src={s.image} alt={s.title} className="w-full h-full object-cover object-center opacity-60" />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
            <div className="max-w-lg">
              <span className="inline-block text-xs font-mono tracking-[0.25em] text-brand-300 uppercase mb-4 animate-fade-up">
                {HERO_SLIDES[slide].tag}
              </span>
              <h1 className="font-display text-6xl sm:text-7xl font-bold text-white leading-[1.05] mb-5 whitespace-pre-line animate-fade-up">
                {HERO_SLIDES[slide].title}
              </h1>
              <p className="text-base font-sans text-white/80 mb-8 animate-fade-up">
                {HERO_SLIDES[slide].sub}
              </p>
              <div className="flex items-center gap-4 animate-fade-up">
                <Link to={HERO_SLIDES[slide].link}>
                  <Button variant="secondary" size="lg">
                    {HERO_SLIDES[slide].cta}
                    <ArrowRight size={16} />
                  </Button>
                </Link>
                <Link to="/products" className="text-sm font-sans text-white/80 hover:text-white flex items-center gap-1.5 transition-colors">
                  Browse all <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlide(i)}
              className={`transition-all duration-300 rounded-full ${i === slide ? 'w-8 h-2 bg-brand-400' : 'w-2 h-2 bg-white/40 hover:bg-white/70'}`}
            />
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-neutral-50 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-100 rounded-xl flex items-center justify-center shrink-0">
                  <Icon size={20} className="text-brand-600" />
                </div>
                <div>
                  <p className="text-sm font-sans font-semibold text-neutral-900">{title}</p>
                  <p className="text-xs font-sans text-neutral-500">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES BANNER */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-display font-bold text-3xl text-neutral-900">Shop by Category</h2>
          <Link to="/products" className="text-sm font-sans text-brand-500 hover:text-brand-600 flex items-center gap-1">View All <ArrowRight size={14} /></Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {CATEGORIES.filter(c => c !== 'All').map((cat, i) => {
            const catImages: Record<string, string> = {
              Tops: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400&q=80',
              Bottoms: 'https://images.unsplash.com/photo-1617952236317-0bd127407984?w=400&q=80',
              Dresses: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80',
              Outerwear: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4deb?w=400&q=80',
              Accessories: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80',
            };
            return (
              <Link
                key={cat}
                to={`/products?category=${cat}`}
                className="group relative overflow-hidden rounded-2xl aspect-square bg-neutral-100"
              >
                <img
                  src={catImages[cat]}
                  alt={cat}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="font-display font-semibold text-white text-sm sm:text-base">{cat}</p>
                  <p className="text-[10px] font-mono text-white/70 mt-0.5">{PRODUCTS.filter(p => p.category === cat).length} items</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs font-mono text-brand-500 tracking-widest mb-1">HANDPICKED</p>
            <h2 className="font-display font-bold text-3xl text-neutral-900">Featured Products</h2>
          </div>
          <Link to="/products" className="text-sm font-sans text-brand-500 hover:text-brand-600 flex items-center gap-1">See all <ArrowRight size={14} /></Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* COLLECTIONS BANNER */}
      <section className="py-16 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-8">
            <h2 className="font-display font-bold text-3xl text-white">Our Collections</h2>
            <Link to="/products" className="text-sm font-sans text-brand-300 hover:text-brand-400 flex items-center gap-1">View All <ArrowRight size={14} /></Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COLLECTIONS.filter(c => c !== 'All').map(col => {
              const colImages: Record<string, string> = {
                'Summer 2025': 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80',
                'Street Style': 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80',
                'Minimal Edit': 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600&q=80',
                'Festival': 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&q=80',
                'New Arrivals': 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=600&q=80',
              };
              return (
                <Link
                  key={col}
                  to={`/products?collection=${col}`}
                  className="group relative overflow-hidden rounded-2xl aspect-[3/4] bg-neutral-800"
                >
                  <img src={colImages[col]} alt={col} className="w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="font-display font-semibold text-white text-lg">{col}</p>
                    <div className="flex items-center gap-1.5 mt-1 text-xs font-sans text-white/70 group-hover:text-brand-300 transition-colors">
                      Explore <ArrowRight size={12} />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs font-mono text-brand-500 tracking-widest mb-1">JUST IN</p>
            <h2 className="font-display font-bold text-3xl text-neutral-900">New Arrivals</h2>
          </div>
          <Link to="/products?collection=New Arrivals" className="text-sm font-sans text-brand-500 hover:text-brand-600 flex items-center gap-1">See all <ArrowRight size={14} /></Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {newArrivals.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="mx-4 sm:mx-6 mb-16 rounded-3xl overflow-hidden relative">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1400&q=80"
          alt="Sale"
          className="w-full h-72 object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900/90 to-brand-600/60 flex items-center">
          <div className="px-8 sm:px-14">
            <p className="text-xs font-mono tracking-[0.3em] text-brand-200 mb-2">LIMITED TIME</p>
            <h2 className="font-display font-bold text-4xl text-white mb-3">Up to 30% Off</h2>
            <p className="text-base font-sans text-white/80 mb-6 max-w-xs">Selected styles. No code needed. Shop now before they're gone.</p>
            <Link to="/products">
              <Button size="lg" className="bg-white !text-neutral-900 hover:!bg-brand-50">
                Shop the Sale <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
