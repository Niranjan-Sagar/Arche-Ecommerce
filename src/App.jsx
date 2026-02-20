// src/App.jsx
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import { CartProvider }     from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';
import { UIProvider }       from '@/context/UIContext';

import Navbar         from '@/components/layout/Navbar';
import CartDrawer     from '@/components/cart/CartDrawer';
import WishlistDrawer from '@/components/cart/WishlistDrawer';
import SearchModal    from '@/components/common/SearchModal';
import QuickView      from '@/components/shop/QuickView';
import Cursor         from '@/components/common/Cursor';

import Home     from '@/pages/Home';
import Shop     from '@/pages/Shop';
import NotFound from '@/pages/NotFound';
import Checkout from '@/pages/Checkout';

function AppShell() {
  return (
    <>
      <Cursor />
      <Navbar />

      {/* Global overlays / drawers */}
      <CartDrawer />
      <WishlistDrawer />
      <SearchModal />
      <QuickView />

      {/* Toast notifications */}
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: '#161616',
            color: '#f2ece0',
            border: '1px solid rgba(200,169,81,0.3)',
            borderRadius: '0',
            fontFamily: '"Syne", sans-serif',
            fontSize: '0.78rem',
            letterSpacing: '0.04em',
            padding: '14px 20px',
          },
          success: {
            iconTheme: { primary: '#c8a951', secondary: '#161616' },
          },
        }}
      />

      {/* Routes */}
      <Routes>
        <Route path="/"            element={<Home />} />
        <Route path="/shop"        element={<Shop />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/collections" element={<Shop />} />
        <Route path="/about"       element={<Home />} /> {/* placeholder */}
        <Route path="/journal"     element={<Home />} /> {/* placeholder */}
        <Route path="*"            element={<NotFound />} />
        
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <WishlistProvider>
          <UIProvider>
            <AppShell />
          </UIProvider>
        </WishlistProvider>
      </CartProvider>
    </BrowserRouter>
  );
}
