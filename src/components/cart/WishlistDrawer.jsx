// src/components/cart/WishlistDrawer.jsx
import { X, ShoppingBag, Trash2 } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';
import { useUI } from '@/context/UIContext';
import { formatPrice } from '@/utils/helpers';
import clsx from 'clsx';

export default function WishlistDrawer() {
  const { wishOpen, closeWish } = useUI();
  const { items, remove } = useWishlist();
  const { addItem } = useCart();

  const handleMoveToCart = (product) => {
    addItem(product, product.sizes[0]);
    remove(product.id);
  };

  return (
    <>
      <div className={clsx('drawer-overlay', wishOpen && 'open')} onClick={closeWish} />

      <aside
        className={clsx(
          'fixed right-0 top-0 bottom-0 z-[901] w-full max-w-[440px]',
          'bg-ink border-l border-border flex flex-col',
          'transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]',
          wishOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-border flex-shrink-0">
          <div>
            <h2 className="font-display text-2xl">Wishlist</h2>
            <p className="text-[0.65rem] tracking-[0.2em] uppercase text-gold mt-0.5">
              {items.length} saved {items.length === 1 ? 'piece' : 'pieces'}
            </p>
          </div>
          <button
            onClick={closeWish}
            className="w-9 h-9 border border-border flex items-center justify-center
                       text-cream hover:bg-gold hover:border-gold hover:text-ink transition-all duration-300"
          >
            <X size={16} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-8 py-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="text-6xl mb-5 opacity-30">🤍</div>
              <p className="font-display text-2xl mb-2">Nothing saved yet</p>
              <p className="text-cream-dim text-sm">Heart pieces to save them here</p>
            </div>
          ) : (
            <div className="flex flex-col divide-y divide-white/5">
              {items.map((product) => (
                <div key={product.id} className="flex gap-4 py-5">
                  <div className="w-[80px] h-[100px] bg-ink-soft border border-border flex-shrink-0
                                  flex items-center justify-center text-3xl">
                    {product.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[0.58rem] tracking-[0.25em] uppercase text-cream-dim mb-1">{product.category}</p>
                    <p className="font-display text-base leading-snug mb-2 truncate">{product.name}</p>
                    <p className="text-gold font-600 text-base mb-4">{formatPrice(product.price)}</p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleMoveToCart(product)}
                        className="flex items-center gap-2 px-3 py-2 bg-gold text-ink text-[0.6rem]
                                   tracking-widest uppercase font-700 hover:bg-gold-lt transition-colors"
                      >
                        <ShoppingBag size={11} />
                        Move to Cart
                      </button>
                      <button
                        onClick={() => remove(product.id)}
                        className="w-8 h-8 border border-border flex items-center justify-center
                                   text-cream-dim hover:text-rust hover:border-rust transition-all"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
