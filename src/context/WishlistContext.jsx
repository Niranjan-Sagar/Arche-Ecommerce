// src/context/WishlistContext.jsx
import { createContext, useContext, useState } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [items, setItems] = useLocalStorage('arche_wishlist', []);

  const toggle = (product) => {
    setItems((prev) => {
      const has = prev.some((p) => p.id === product.id);
      return has ? prev.filter((p) => p.id !== product.id) : [...prev, product];
    });
  };

  const has = (id) => items.some((p) => p.id === id);
  const remove = (id) => setItems((prev) => prev.filter((p) => p.id !== id));
  const clear = () => setItems([]);

  return (
    <WishlistContext.Provider value={{ items, toggle, has, remove, clear, count: items.length }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be inside WishlistProvider');
  return ctx;
};
