import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { ToastProvider } from './components/common/Toast';
import ProtectedRoute from './components/common/ProtectedRoute';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/Home';
import ProductsPage from './pages/Products';
import ProductDetailPage from './pages/ProductDetail';
import CartPage from './pages/Cart';
import CheckoutPage from './pages/Checkout';
import AuthPage from './pages/Auth';
import ProfilePage from './pages/Profile';
import WishlistPage from './pages/Wishlist';
import AdminPage from './pages/Admin';
import NotFoundPage from './pages/NotFound';

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            <ToastProvider>
              <Routes>
                {/* Public routes */}
                <Route path="/" element={<Layout><HomePage /></Layout>} />
                <Route path="/products" element={<Layout><ProductsPage /></Layout>} />
                <Route path="/products/:slug" element={<Layout><ProductDetailPage /></Layout>} />
                <Route path="/cart" element={<Layout><CartPage /></Layout>} />
                <Route path="/auth" element={<AuthPage />} />

                {/* Protected – requires login */}
                <Route path="/checkout" element={
                  <ProtectedRoute><Layout><CheckoutPage /></Layout></ProtectedRoute>
                } />
                <Route path="/profile" element={
                  <ProtectedRoute><Layout><ProfilePage /></Layout></ProtectedRoute>
                } />
                <Route path="/profile/:section" element={
                  <ProtectedRoute><Layout><ProfilePage /></Layout></ProtectedRoute>
                } />
                <Route path="/wishlist" element={
                  <ProtectedRoute><Layout><WishlistPage /></Layout></ProtectedRoute>
                } />

                {/* Admin-only */}
                <Route path="/admin" element={
                  <ProtectedRoute requireAdmin><Layout><AdminPage /></Layout></ProtectedRoute>
                } />

                {/* 404 catch-all */}
                <Route path="*" element={<Layout><NotFoundPage /></Layout>} />
              </Routes>
            </ToastProvider>
          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
