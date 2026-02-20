// src/context/UIContext.jsx
import { createContext, useContext, useState, useEffect } from 'react';

const UIContext = createContext(null);

export function UIProvider({ children }) {
  const [cartOpen,    setCartOpen]    = useState(false);
  const [wishOpen,    setWishOpen]    = useState(false);
  const [searchOpen,  setSearchOpen]  = useState(false);
  const [quickView,   setQuickView]   = useState(null); // product or null
  const [mobileMenu,  setMobileMenu]  = useState(false);

  // Lock body scroll when any overlay is open
  useEffect(() => {
    const any = cartOpen || wishOpen || searchOpen || !!quickView || mobileMenu;
    document.body.style.overflow = any ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [cartOpen, wishOpen, searchOpen, quickView, mobileMenu]);

  // Close everything on ESC
  useEffect(() => {
    const handler = (e) => {
      if (e.key !== 'Escape') return;
      setCartOpen(false);
      setWishOpen(false);
      setSearchOpen(false);
      setQuickView(null);
      setMobileMenu(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <UIContext.Provider
      value={{
        cartOpen,    openCart:   () => setCartOpen(true),  closeCart:   () => setCartOpen(false),
        wishOpen,    openWish:   () => setWishOpen(true),  closeWish:   () => setWishOpen(false),
        searchOpen,  openSearch: () => setSearchOpen(true), closeSearch: () => setSearchOpen(false),
        quickView,   openQuick:  (p) => setQuickView(p),   closeQuick:  () => setQuickView(null),
        mobileMenu,  openMenu:   () => setMobileMenu(true), closeMenu:   () => setMobileMenu(false),
        toggleMenu: () => setMobileMenu((v) => !v),
      }}
    >
      {children}
    </UIContext.Provider>
  );
}

export const useUI = () => {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error('useUI must be inside UIProvider');
  return ctx;
};
