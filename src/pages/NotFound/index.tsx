import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Home, Search, ShoppingBag } from 'lucide-react';
import Button from '../../components/common/Button';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="pt-[72px] min-h-screen bg-neutral-50 flex items-center justify-center px-4">
      <div className="max-w-lg w-full text-center">
        {/* Big 404 */}
        <div className="relative mb-8">
          <p className="font-display font-bold text-[160px] sm:text-[200px] leading-none text-neutral-100 select-none">
            404
          </p>
          <div className="absolute inset-0 flex items-center justify-center">
            <div>
              <p className="font-display font-bold text-3xl sm:text-4xl text-neutral-900 mb-2">
                Page Not Found
              </p>
              <p className="text-sm font-sans text-neutral-500">
                Looks like this page stepped out — just like last season's trends.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-3 gap-3 mb-8 max-w-xs mx-auto">
          {[
            { icon: Home, label: 'Home', to: '/' },
            { icon: ShoppingBag, label: 'Shop', to: '/products' },
            { icon: Search, label: 'Search', to: '/products' },
          ].map(({ icon: Icon, label, to }) => (
            <Link
              key={label}
              to={to}
              className="flex flex-col items-center gap-2 p-4 bg-white border border-neutral-100 rounded-2xl hover:border-brand-200 hover:bg-brand-50 transition-all group"
            >
              <Icon size={20} className="text-neutral-400 group-hover:text-brand-500 transition-colors" />
              <span className="text-xs font-sans font-medium text-neutral-600 group-hover:text-brand-600 transition-colors">
                {label}
              </span>
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-center gap-3">
          <Button variant="outline" onClick={() => navigate(-1)}>
            <ArrowLeft size={16} /> Go Back
          </Button>
          <Link to="/">
            <Button>Back to Home</Button>
          </Link>
        </div>

        {/* Brand */}
        <p className="mt-10 font-display font-bold text-2xl text-neutral-200 select-none">
          VŌ<span className="text-brand-200">GA</span>
        </p>
      </div>
    </div>
  );
}
