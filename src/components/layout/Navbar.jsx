// src/components/layout/Navbar.jsx
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Heart, Search, Menu, X, ChevronDown } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useUI } from '@/context/UIContext';
import clsx from 'clsx';

const NAV_LINKS = [
  { label: 'Shop',        href: '/shop' },
  { label: 'Collections', href: '/collections' },
  { label: 'About',       href: '/about' },
  { label: 'Journal',     href: '/journal' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { itemCount } = useCart();
  const { count: wishCount } = useWishlist();
  const { openCart, openWish, openSearch, mobileMenu, toggleMenu } = useUI();
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    if (mobileMenu) toggleMenu();
  }, [location.pathname]);

 return (
    <>
      {/* ── SALE STRIP ── fixed at very top */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-gold text-ink text-center py-2.5 px-4 text-[0.62rem] font-700 tracking-[0.25em] uppercase">
        Winter Archive Sale — Up to 30% Off Select Pieces
        <span className="opacity-50 mx-3">·</span>
        Use code <strong>ARCHE20</strong>
      </div>

      {/* ── MAIN NAV ── */}
      <nav
        className={clsx(
          'fixed left-0 right-0 z-40 transition-all duration-500',
          'flex items-center justify-between px-8 md:px-14',
          scrolled
            ? 'bg-ink/95 backdrop-blur-xl border-b border-border py-4'
            : 'bg-transparent py-7'
        )}
        style={{ top: '38px' }}
      >
        <Link
          to="/"
          className="font-display text-[1.85rem] font-700 tracking-[0.35em] text-gold
                     hover:text-gold-lt transition-colors duration-300"
        >
          ARCHE
        </Link>

        <ul className="hidden md:flex items-center gap-10 list-none">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <Link
                to={href}
                className={clsx(
                  'font-body text-[0.7rem] tracking-[0.2em] uppercase font-500',
                  'relative transition-colors duration-300',
                  'after:absolute after:bottom-[-4px] after:left-0 after:h-px after:w-0',
                  'after:bg-gold after:transition-all after:duration-300 hover:after:w-full',
                  location.pathname === href ? 'text-gold after:w-full' : 'text-cream hover:text-gold'
                )}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <button onClick={openSearch} className="p-2 text-cream hover:text-gold transition-colors duration-300">
            <Search size={18} strokeWidth={1.5} />
          </button>
          <button onClick={openWish} className="p-2 relative text-cream hover:text-gold transition-colors duration-300">
            <Heart size={18} strokeWidth={1.5} />
            {wishCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-rust text-white w-4 h-4 rounded-full text-[9px] font-700 flex items-center justify-center">
                {wishCount}
              </span>
            )}
          </button>
          <button onClick={openCart} className="p-2 relative text-cream hover:text-gold transition-colors duration-300">
            <ShoppingBag size={18} strokeWidth={1.5} />
            {itemCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-gold text-ink w-4 h-4 rounded-full text-[9px] font-700 flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </button>
          <button onClick={toggleMenu} className="md:hidden p-2 text-cream hover:text-gold transition-colors duration-300">
            {mobileMenu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* ── MOBILE MENU ── */}
      <div
        className={clsx(
          'fixed inset-0 z-40 bg-ink transition-all duration-500 md:hidden flex flex-col',
          'pt-[110px] px-8',
          mobileMenu ? 'opacity-100 pointer-events-all' : 'opacity-0 pointer-events-none'
        )}
      >
        {NAV_LINKS.map(({ label, href }, i) => (
          <Link
            key={label}
            to={href}
            className="font-display text-4xl font-300 text-cream hover:text-gold
                       transition-colors duration-300 py-5 border-b border-white/5"
            style={{ animationDelay: `${i * 0.08}s` }}
          >
            {label}
          </Link>
        ))}
        <div className="mt-10 flex gap-4">
          <a href="#" className="font-body text-xs tracking-[0.2em] uppercase text-cream-dim hover:text-gold">Instagram</a>
          <a href="#" className="font-body text-xs tracking-[0.2em] uppercase text-cream-dim hover:text-gold">Pinterest</a>
        </div>
      </div>
    </>
  );
}