import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CartItem, Product, ProductVariant } from '../types';

interface CartContextType {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  addItem: (product: Product, variant: ProductVariant, quantity?: number) => void;
  removeItem: (productId: string, variantId: string) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  clearCart: () => void;
  isInCart: (productId: string, variantId?: string) => boolean;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    const stored = localStorage.getItem('voga_cart');
    if (stored) {
      try { return JSON.parse(stored) as CartItem[]; } catch { return []; }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('voga_cart', JSON.stringify(items));
  }, [items]);

  const addItem = (product: Product, variant: ProductVariant, quantity = 1) => {
    setItems(prev => {
      const existing = prev.find(i => i.productId === product.id && i.selectedVariant.id === variant.id);
      if (existing) {
        return prev.map(i =>
          i.productId === product.id && i.selectedVariant.id === variant.id
            ? { ...i, quantity: Math.min(i.quantity + quantity, variant.stock) }
            : i
        );
      }
      return [...prev, { productId: product.id, product, quantity, selectedVariant: variant }];
    });
  };

  const removeItem = (productId: string, variantId: string) => {
    setItems(prev => prev.filter(i => !(i.productId === productId && i.selectedVariant.id === variantId)));
  };

  const updateQuantity = (productId: string, variantId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId, variantId);
      return;
    }
    setItems(prev => prev.map(i =>
      i.productId === productId && i.selectedVariant.id === variantId
        ? { ...i, quantity }
        : i
    ));
  };

  const clearCart = () => setItems([]);

  const isInCart = (productId: string, variantId?: string) => {
    if (variantId) return items.some(i => i.productId === productId && i.selectedVariant.id === variantId);
    return items.some(i => i.productId === productId);
  };

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const shipping = subtotal >= 1999 ? 0 : 99;
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + shipping + tax;

  return (
    <CartContext.Provider value={{ items, itemCount, subtotal, shipping, tax, total, addItem, removeItem, updateQuantity, clearCart, isInCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
