// src/components/cart/CartDrawer.jsx
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { X, Minus, Plus, Trash2, Tag, Lock, ChevronRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useUI } from '@/context/UIContext';
import { formatPrice } from '@/utils/helpers';
import { FREE_SHIPPING_THRESHOLD } from '@/data/products';
import clsx from 'clsx';

export default function CartDrawer() {
  const { cartOpen, closeCart } = useUI();
  const navigate = useNavigate();
  const {
    items, itemCount, subtotal, discount, shipping, total,
    coupon, couponError, freeShipLeft, discountRate,
    removeItem, updateQty, applyCoupon, removeCoupon,
    clearCart,
  } = useCart();

  const [couponInput, setCouponInput] = useState('');

  const handleCoupon = () => {
    applyCoupon(couponInput.trim());
    setCouponInput('');
  };

  const handleCheckout = () => {
  closeCart();
  navigate('/checkout');
};

  return (
    <>
      {/* Overlay */}
      <div
        className={clsx('drawer-overlay', cartOpen && 'open')}
        onClick={closeCart}
      />

      {/* Drawer */}
      <aside
        className={clsx(
          'fixed right-0 top-0 bottom-0 z-[901] w-full max-w-[480px]',
          'bg-ink border-l border-border flex flex-col',
          'transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]',
          cartOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-border flex-shrink-0">
          <div>
            <h2 className="font-display text-2xl tracking-wide">Your Cart</h2>
            <p className="text-[0.65rem] tracking-[0.2em] uppercase text-gold mt-0.5">
              {itemCount} {itemCount === 1 ? 'item' : 'items'}
            </p>
          </div>
          <button
            onClick={closeCart}
            className="w-9 h-9 border border-border flex items-center justify-center
                       text-cream hover:bg-gold hover:border-gold hover:text-ink
                       transition-all duration-300"
          >
            <X size={16} />
          </button>
        </div>

        {/* Free shipping progress */}
        {freeShipLeft > 0 && items.length > 0 && (
          <div className="px-8 py-4 bg-ink-soft border-b border-border flex-shrink-0">
            <p className="text-[0.65rem] tracking-[0.15em] uppercase text-cream-dim mb-2">
              Add <span className="text-gold font-700">{formatPrice(freeShipLeft)}</span> for free shipping
            </p>
            <div className="h-0.5 bg-white/10">
              <div
                className="h-full bg-gold transition-all duration-700"
                style={{ width: `${Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)}%` }}
              />
            </div>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-8 py-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="text-6xl mb-5 opacity-30">🛍️</div>
              <p className="font-display text-2xl mb-2">Your cart is empty</p>
              <p className="text-cream-dim text-sm">Discover pieces worth keeping</p>
              <button
                onClick={closeCart}
                className="mt-8 btn-gold text-sm"
              >
                <span>Continue Shopping</span>
              </button>
            </div>
          ) : (
            <div className="flex flex-col divide-y divide-white/5">
              {items.map((item) => (
                <CartItem
                  key={item.key}
                  item={item}
                  onQty={(qty) => updateQty(item.key, qty)}
                  onRemove={() => removeItem(item.key)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="flex-shrink-0 px-8 pb-8 pt-5 border-t border-border bg-ink">
            {/* Coupon */}
            <div className="flex gap-2 mb-5">
              {coupon ? (
                <div className="flex items-center gap-3 w-full px-4 py-3 bg-sage/10 border border-sage/30">
                  <Tag size={14} className="text-sage" />
                  <span className="text-[0.7rem] uppercase tracking-widest text-sage font-700 flex-1">
                    {coupon} — {Math.round(discountRate * 100)}% off
                  </span>
                  <button onClick={removeCoupon} className="text-cream-dim hover:text-rust transition-colors">
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <>
                  <input
                    className="field text-[0.8rem] py-3 flex-1"
                    placeholder="Promo code"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleCoupon()}
                  />
                  <button
                    onClick={handleCoupon}
                    className="px-5 border border-gold text-gold text-[0.65rem] tracking-[0.2em]
                               uppercase font-700 hover:bg-gold hover:text-ink transition-all duration-300
                               whitespace-nowrap"
                  >
                    Apply
                  </button>
                </>
              )}
            </div>
            {couponError && (
              <p className="text-rust text-xs mb-3 tracking-wide">{couponError}</p>
            )}

            {/* Totals */}
            <div className="space-y-2 mb-5">
              <div className="flex justify-between text-sm text-cream-dim">
                <span>Subtotal</span><span>{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-sm text-sage">
                  <span>Discount ({Math.round(discountRate * 100)}%)</span>
                  <span>−{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm text-cream-dim">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-white/10 text-base font-600">
                <span>Total</span>
                <span className="text-gold text-lg">{formatPrice(total)}</span>
              </div>
            </div>

            <button
  onClick={handleCheckout}
  className="w-full btn-gold py-4 text-[0.7rem] tracking-[0.25em] flex items-center justify-center gap-3"
>
  <Lock size={13} />
  <span>Secure Checkout</span>
  <ChevronRight size={13} />
</button>

            <p className="text-center text-[0.6rem] tracking-[0.2em] uppercase text-cream-dim/50 mt-3">
              SSL Encrypted · PCI DSS Compliant · Stripe Powered
            </p>

            {/* Payment logos */}
            <div className="flex justify-center gap-2 mt-3">
              {['VISA', 'MC', 'AMEX', 'PAYPAL', 'APPLE'].map((p) => (
                <span
                  key={p}
                  className="px-2.5 py-1 text-[0.55rem] tracking-widest border border-white/10
                             text-cream-dim/40 font-mono"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        )}
      </aside>
    </>
  );
}

function CartItem({ item, onQty, onRemove }) {
  const { product, size, qty } = item;
  return (
    <div className="flex gap-4 py-5">
      {/* Image placeholder */}
      <div className="w-[88px] h-[108px] bg-ink-soft border border-border flex-shrink-0
                      flex items-center justify-center text-4xl">
        {product.emoji}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-[0.6rem] tracking-[0.2em] uppercase text-cream-dim mb-1">
          {product.category}
        </p>
        <p className="font-display text-[1.05rem] leading-snug mb-1 truncate">
          {product.name}
        </p>
        {size && size !== 'One Size' && (
          <p className="text-[0.65rem] tracking-widest uppercase text-cream-dim/60 mb-3">
            {size}
          </p>
        )}

        <div className="flex items-center justify-between">
          {/* Qty */}
          <div className="flex items-center border border-border">
            <button
              onClick={() => qty === 1 ? onRemove() : onQty(qty - 1)}
              className="w-8 h-8 flex items-center justify-center text-cream-dim
                         hover:text-cream hover:bg-white/5 transition-all"
            >
              {qty === 1 ? <Trash2 size={12} /> : <Minus size={12} />}
            </button>
            <span className="w-9 h-8 flex items-center justify-center text-sm border-x border-border">
              {qty}
            </span>
            <button
              onClick={() => onQty(qty + 1)}
              className="w-8 h-8 flex items-center justify-center text-cream-dim
                         hover:text-cream hover:bg-white/5 transition-all"
            >
              <Plus size={12} />
            </button>
          </div>

          <span className="text-gold font-600 text-[1rem]">
            {formatPrice(product.price * qty)}
          </span>
        </div>
      </div>
    </div>
  );
}
