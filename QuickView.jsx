// src/components/shop/QuickView.jsx
import { useState, useEffect } from 'react';
import { X, Heart, ShoppingBag, Star, Shield, RotateCcw, Truck, ChevronDown } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useUI } from '@/context/UIContext';
import { formatPrice, calcDiscount } from '@/utils/helpers';
import clsx from 'clsx';

export default function QuickView() {
  const { quickView: product, closeQuick } = useUI();
  const { addItem } = useCart();
  const { toggle, has } = useWishlist();

  const [selectedSize, setSelectedSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState('description');
  const [sizeError, setSizeError] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0]);
      setQty(1);
      setTab('description');
      setAdded(false);
      setSizeError(false);
    }
  }, [product]);

  if (!product) return null;

  const wished   = has(product.id);
  const discount = calcDiscount(product.price, product.comparePrice);

  const handleAdd = async () => {
    if (!selectedSize) { setSizeError(true); return; }
    setSizeError(false);
    addItem(product, selectedSize, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-[950] bg-black/80 backdrop-blur-[8px]
                   transition-opacity duration-400"
        onClick={closeQuick}
      />

      {/* Modal */}
      <div
        className="fixed inset-0 z-[951] flex items-center justify-center p-4 md:p-8"
        onClick={(e) => e.target === e.currentTarget && closeQuick()}
      >
        <div className="relative bg-ink border border-border w-full max-w-[960px]
                        max-h-[92vh] overflow-y-auto grid md:grid-cols-2 anim-scale-in">

          {/* Close */}
          <button
            onClick={closeQuick}
            className="absolute top-5 right-5 z-10 w-9 h-9 border border-border
                       flex items-center justify-center text-cream
                       hover:bg-rust hover:border-rust transition-all duration-300"
          >
            <X size={15} />
          </button>

          {/* ─── LEFT: IMAGE ─────────────────────────────────── */}
          <div className="relative bg-ink-soft flex items-center justify-center min-h-[380px] md:min-h-0">
            {product.badge && (
              <span className="absolute top-5 left-5 bg-gold text-ink text-[0.55rem]
                               tracking-[0.25em] uppercase font-700 px-2.5 py-1.5">
                {product.badge}
              </span>
            )}
            {product.thumbnail || product.images?.[0] ? (
              <img
                src={product.thumbnail || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }}
              />
            ) : null}
            <span
              className="text-[140px] anim-float"
              style={{ filter: 'drop-shadow(0 40px 80px rgba(0,0,0,0.7))', display: (product.thumbnail || product.images?.[0]) ? 'none' : 'block' }}
            >
              {product.emoji}
            </span>
          </div>

          {/* ─── RIGHT: INFO ─────────────────────────────────── */}
          <div className="p-8 md:p-10 flex flex-col">
            <p className="section-tag mb-3">{product.category} / {product.subcategory}</p>
            <h2 className="font-display text-[2rem] leading-[1.1] mb-4">{product.name}</h2>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={12}
                    className={i < Math.floor(product.rating) ? 'text-gold fill-gold' : 'text-white/20'}
                  />
                ))}
              </div>
              <span className="text-gold text-sm font-600">{product.rating}</span>
              <span className="text-cream-dim text-xs">({product.reviewCount} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="font-display text-[2.2rem] text-gold">{formatPrice(product.price)}</span>
              {product.comparePrice && (
                <>
                  <span className="text-cream-dim text-lg line-through">{formatPrice(product.comparePrice)}</span>
                  <span className="bg-rust text-white text-[0.6rem] tracking-widest font-700 px-2 py-0.5">
                    −{discount}%
                  </span>
                </>
              )}
            </div>

            {/* Sizes */}
            {product.sizes.length > 1 && (
              <div className="mb-6">
                <div className="flex justify-between mb-2">
                  <span className="text-[0.62rem] tracking-[0.25em] uppercase text-cream-dim">Select Size</span>
                  <button className="text-[0.62rem] tracking-[0.2em] uppercase text-gold hover:text-gold-lt
                                     underline underline-offset-2 flex items-center gap-1">
                    Size Guide <ChevronDown size={10} />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => { setSelectedSize(size); setSizeError(false); }}
                      className={clsx(
                        'border text-[0.7rem] px-4 py-2.5 font-500 transition-all duration-300',
                        selectedSize === size
                          ? 'bg-gold border-gold text-ink font-700'
                          : sizeError
                          ? 'border-rust/60 text-cream-dim hover:border-gold hover:text-cream'
                          : 'border-border text-cream-dim hover:border-gold hover:text-cream'
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                {sizeError && (
                  <p className="text-rust text-xs mt-2 tracking-wide">Please select a size to continue.</p>
                )}
              </div>
            )}

            {/* Qty + Add */}
            <div className="flex gap-3 mb-6">
              {/* Qty */}
              <div className="flex border border-border">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-11 h-12 flex items-center justify-center text-cream-dim
                             hover:text-cream hover:bg-white/5 transition-all"
                >
                  −
                </button>
                <span className="w-12 h-12 flex items-center justify-center text-sm border-x border-border">
                  {qty}
                </span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="w-11 h-12 flex items-center justify-center text-cream-dim
                             hover:text-cream hover:bg-white/5 transition-all"
                >
                  +
                </button>
              </div>

              {/* Add to cart */}
              <button
                onClick={handleAdd}
                className={clsx(
                  'flex-1 btn-gold h-12 flex items-center justify-center gap-2 text-[0.68rem]',
                  added && 'bg-sage border-sage'
                )}
              >
                <ShoppingBag size={14} />
                <span>{added ? 'Added to Cart ✓' : 'Add to Cart'}</span>
              </button>

              {/* Wishlist */}
              <button
                onClick={() => toggle(product)}
                className={clsx(
                  'w-12 h-12 border flex items-center justify-center transition-all duration-300',
                  wished
                    ? 'bg-rust border-rust text-white'
                    : 'border-border text-cream-dim hover:border-rust hover:text-rust'
                )}
              >
                <Heart size={15} fill={wished ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-2 mb-6">
              {[
                { icon: Truck, label: 'Free Shipping', sub: 'Over ₹600' },
                { icon: RotateCcw, label: '30-Day Returns', sub: 'No questions' },
                { icon: Shield, label: 'Authenticated', sub: 'Certificate incl.' },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="border border-border p-3 text-center">
                  <Icon size={14} className="text-gold mx-auto mb-1.5" />
                  <p className="text-[0.58rem] tracking-widest uppercase font-600 text-cream mb-0.5">{label}</p>
                  <p className="text-[0.55rem] text-cream-dim">{sub}</p>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div>
              <div className="flex border-b border-border mb-4">
                {['description', 'specs', 'care'].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={clsx(
                      'px-5 pb-3 text-[0.62rem] tracking-[0.2em] uppercase font-600 transition-colors duration-300',
                      tab === t
                        ? 'text-gold border-b border-gold -mb-px'
                        : 'text-cream-dim hover:text-cream'
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>

              {tab === 'description' && (
                <p className="text-sm text-cream-dim leading-relaxed">{product.description}</p>
              )}
              {tab === 'specs' && (
                <dl className="space-y-2">
                  {Object.entries(product.specs).map(([k, v]) => (
                    <div key={k} className="flex gap-3">
                      <dt className="text-[0.62rem] tracking-widest uppercase text-gold min-w-[100px] pt-0.5">{k}</dt>
                      <dd className="text-sm text-cream-dim">{v}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {tab === 'care' && (
                <p className="text-sm text-cream-dim leading-relaxed">{product.care}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
