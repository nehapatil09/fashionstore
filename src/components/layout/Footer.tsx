import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Youtube, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-300 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <h2 className="font-display font-bold text-3xl text-white mb-3">
              VŌ<span className="text-brand-400">GA</span>
            </h2>
            <p className="text-sm font-sans text-neutral-400 leading-relaxed mb-4">
              Modern fashion for the bold generation. Curated with intention, worn with attitude.
            </p>
            <div className="flex gap-3">
              {[Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-neutral-800 hover:bg-brand-500 flex items-center justify-center transition-colors">
                  <Icon size={16} className="text-neutral-300" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-sans font-semibold text-white text-sm tracking-widest mb-4">SHOP</h3>
            <ul className="space-y-2.5">
              {['New Arrivals', 'All Products', 'Tops', 'Bottoms', 'Dresses', 'Accessories'].map(item => (
                <li key={item}>
                  <Link to={`/products?category=${item}`} className="text-sm font-sans text-neutral-400 hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="font-sans font-semibold text-white text-sm tracking-widest mb-4">HELP</h3>
            <ul className="space-y-2.5">
              {['Size Guide', 'Shipping & Returns', 'Track Order', 'FAQ', 'Contact Us'].map(item => (
                <li key={item}>
                  <a href="#" className="text-sm font-sans text-neutral-400 hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-sans font-semibold text-white text-sm tracking-widest mb-4">STAY IN THE LOOP</h3>
            <p className="text-sm font-sans text-neutral-400 mb-4">
              Drop styles first, trends second. Join the VŌGA inner circle.
            </p>
            <form className="flex gap-2" onSubmit={e => e.preventDefault()}>
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-sm font-sans text-white placeholder-neutral-500 outline-none focus:border-brand-400"
              />
              <button type="submit" className="bg-brand-500 hover:bg-brand-600 text-white rounded-lg px-3 py-2 transition-colors">
                <Mail size={16} />
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-sans text-neutral-500">
            © 2025 VŌGA Fashion. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs font-sans text-neutral-500">We accept:</span>
            <div className="flex gap-2">
              {['VISA', 'MC', 'UPI', 'COD'].map(m => (
                <span key={m} className="text-[10px] font-mono bg-neutral-800 px-2 py-1 rounded text-neutral-400">{m}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
