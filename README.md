# VŌGA Fashion Store 🛍️

A modern, fully-featured e-commerce web application built with **React 18 + TypeScript + Tailwind CSS**.

## 🚀 Quick Start

```bash
npm install
npm run dev        # → http://localhost:5173
npm run build      # Production build
```

## 🔑 Demo Accounts

| Role     | Email                  | Password     |
|----------|------------------------|--------------|
| Customer | customer@voga.com      | any password |
| Admin    | admin@voga.com         | any password |

## ✨ Features

- **Product Catalog** – grid/list view, category & collection filters, sort
- **Product Detail** – image gallery, color/size variants, reviews & ratings
- **Shopping Cart** – add/remove/update, promo code, order summary
- **Wishlist** – save favourites, persisted in localStorage
- **Authentication** – login, register, redirect-back after login
- **Protected Routes** – checkout, profile, wishlist, admin are route-guarded
- **Checkout** – 3-step flow: Shipping → Payment (Card/UPI/COD) → Review
- **Admin Dashboard** – stats, product CRUD, orders, customer management
- **404 Page** – branded not-found with quick-nav
- **Custom Hooks** – useLocalStorage, useDebounce, useProducts, useWindowSize, useMediaQuery, useClickOutside, useScrollLock

## 📁 Architecture

```
src/
├── components/
│   ├── common/     → Button, Input, Badge, Modal, Toast, StarRating, ProtectedRoute
│   ├── layout/     → Navbar, Footer
│   └── product/    → ProductCard, ProductFilters
├── context/        → AuthContext, CartContext, WishlistContext
├── data/           → Mock products, users, orders
├── hooks/          → Custom React hooks
├── pages/          → Home, Products, ProductDetail, Cart, Checkout,
│                       Auth, Profile, Wishlist, Admin, NotFound
├── types/          → TypeScript interfaces
└── utils/          → formatPrice, filterProducts, helpers
```

## 🛣️ Routes

| Path | Access |
|------|--------|
| `/`, `/products`, `/products/:slug`, `/cart`, `/auth` | Public |
| `/checkout`, `/profile`, `/profile/:section`, `/wishlist` | 🔒 Login required |
| `/admin` | 🔒 Admin only |
| `*` | 404 Not Found |

## 🎨 Design

- **Fonts**: Playfair Display (display) · DM Sans (body) · DM Mono (labels)
- **Colors**: Warm rust brand `#e05c30` on neutral base
- **Stack**: React 18 · TypeScript 5 · Vite 5 · Tailwind CSS 3 · React Router v6
