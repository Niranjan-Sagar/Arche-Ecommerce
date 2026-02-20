// src/components/shop/ProductCard.jsx
import { useState } from 'react';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useUI } from '@/context/UIContext';
import { formatPrice, calcDiscount } from '@/utils/helpers';
import clsx from 'clsx';

export default function ProductCard({ product, index = 0 }) {
  const { addItem } = useCart();
  const { toggle, has } = useWishlist();
  const { openQuick } = useUI();
  const [adding, setAdding] = useState(false);

  const wished   = has(product.id);
  const discount = calcDiscount(product.price, product.comparePrice);
  const isLowStock = product.stockCount <= 5;

  const handleAdd = async (e) => {
    e.stopPropagation();
    // If product has only one size, add directly; else open quick view
    if (product.sizes.length === 1) {
      setAdding(true);
      addItem(product, product.sizes[0]);
      await new Promise((r) => setTimeout(r, 600));
      setAdding(false);
    } else {
      openQuick(product);
    }
  };

  return (
    <article
      className="product-card group reveal"
      style={{ animationDelay: `${index * 0.06}s` }}
      onClick={() => openQuick(product)}
      role="button"
      tabIndex={0}
    >
      {/* ─── IMAGE AREA ──────────────────────────────────────── */}
      <div className="relative aspect-[3/4] overflow-hidden bg-ink-soft">
        {/* Product Image */}
        <div className="card-img-inner w-full h-full bg-ink-soft">
          <img
            src={product.thumbnail || product.images?.[0]}
            alt={product.name}
            className="w-full h-full object-cover"
            loading="lazy"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.parentNode.innerHTML = `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:72px;opacity:0.5">${product.emoji}</div>`;
            }}
          />
        </div>

        {/* Overlay gradient */}
        <div className="card-overlay" />

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10">
          {product.badge && (
            <span className="bg-gold text-ink text-[0.55rem] tracking-[0.25em] uppercase font-700 px-2.5 py-1">
              {product.badge}
            </span>
          )}
          {isLowStock && (
            <span className="bg-rust/90 text-white text-[0.55rem] tracking-[0.25em] uppercase font-700 px-2.5 py-1">
              Only {product.stockCount} left
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          className={clsx(
            'absolute top-4 right-4 z-10 w-9 h-9 border flex items-center justify-center',
            'transition-all duration-300',
            wished
              ? 'bg-rust border-rust text-white'
              : 'bg-ink/60 backdrop-blur-sm border-border text-cream hover:bg-rust hover:border-rust'
          )}
          onClick={(e) => { e.stopPropagation(); toggle(product); }}
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart size={14} fill={wished ? 'currentColor' : 'none'} />
        </button>

        {/* CTA row */}
        <div className="card-cta absolute bottom-0 left-0 right-0 p-4 z-10 flex gap-2">
          <button
            onClick={handleAdd}
            disabled={adding}
            className="flex-1 btn-gold py-3 text-[0.62rem] flex items-center justify-center gap-2"
          >
            <span>{adding ? 'Added ✓' : product.sizes.length > 1 ? 'Select Size' : 'Add to Cart'}</span>
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); openQuick(product); }}
            className="w-11 h-11 border border-border/60 bg-ink/60 backdrop-blur-sm
                       flex items-center justify-center text-cream
                       hover:border-gold hover:text-gold transition-all duration-300"
            aria-label="Quick view"
          >
            <Eye size={14} />
          </button>
        </div>
      </div>

      {/* ─── INFO ────────────────────────────────────────────── */}
      <div className="p-5">
        <p className="text-[0.58rem] tracking-[0.3em] uppercase text-sage mb-2">{product.category}</p>
        <h3 className="font-display text-lg leading-snug mb-2">{product.name}</h3>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={clsx('w-3 h-3', i < Math.floor(product.rating) ? 'text-gold' : 'text-white/20')}
                fill="currentColor" viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-[0.6rem] text-cream-dim">({product.reviewCount})</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-3">
          <span className="text-gold font-600 text-lg">{formatPrice(product.price)}</span>
          {product.comparePrice && (
            <>
              <span className="text-cream-dim text-sm line-through">{formatPrice(product.comparePrice)}</span>
              <span className="text-rust text-[0.58rem] tracking-widest font-700">−{discount}%</span>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
