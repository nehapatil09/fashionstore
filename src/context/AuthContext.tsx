import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';
import { MOCK_USERS, MOCK_ORDERS } from '../data';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('voga_user');
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as User;
        // Attach orders for demo user
        if (parsed.id === 'u1') {
          parsed.orders = MOCK_ORDERS;
        }
        setUser(parsed);
      } catch {
        localStorage.removeItem('voga_user');
      }
    }
  }, []);

  const login = async (email: string, _password: string): Promise<boolean> => {
    // Demo: accept any password for mock users
    const found = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (found) {
      const userWithOrders = { ...found, orders: found.id === 'u1' ? MOCK_ORDERS : [] };
      setUser(userWithOrders);
      localStorage.setItem('voga_user', JSON.stringify(userWithOrders));
      return true;
    }
    return false;
  };

  const register = async (name: string, email: string, _password: string): Promise<boolean> => {
    const exists = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) return false;
    const newUser: User = {
      id: `u${Date.now()}`,
      email,
      name,
      role: 'customer',
      addresses: [],
      orders: [],
      wishlist: [],
      createdAt: new Date().toISOString(),
    };
    setUser(newUser);
    localStorage.setItem('voga_user', JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('voga_user');
  };

  const updateUser = (updates: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    setUser(updated);
    localStorage.setItem('voga_user', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      isAdmin: user?.role === 'admin',
      login,
      register,
      logout,
      updateUser,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
