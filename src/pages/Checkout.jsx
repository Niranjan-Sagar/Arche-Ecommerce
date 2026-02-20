// src/pages/Checkout.jsx
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/utils/helpers';
import { CheckCircle, Truck, ShoppingBag, ChevronRight, MapPin } from 'lucide-react';
import clsx from 'clsx';

const STATES = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh',
  'Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka',
  'Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram',
  'Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana',
  'Tripura','Uttar Pradesh','Uttarakhand','West Bengal','Delhi',
  'Jammu & Kashmir','Ladakh','Puducherry',
];

export default function Checkout() {
  const { items, subtotal, total, shipping, discount, discountRate, coupon, clearCart } = useCart();
  const navigate = useNavigate();
  const [step,    setStep]    = useState(1); // 1=address, 2=confirm, 3=success
  const [placing, setPlacing] = useState(false);
  const [orderId, setOrderId] = useState('');

  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    line1: '', line2: '',
    city: '', state: '', zip: '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim())                          e.name  = 'Full name is required';
    if (!form.email.trim())                         e.email = 'Email is required';
    if (!form.phone.trim() || form.phone.length < 10) e.phone = 'Enter valid 10-digit phone';
    if (!form.line1.trim())                         e.line1 = 'Address line 1 is required';
    if (!form.city.trim())                          e.city  = 'City is required';
    if (!form.state)                                e.state = 'Please select your state';
    if (!form.zip.trim() || form.zip.length < 6)   e.zip   = 'Enter valid 6-digit PIN code';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleContinue = () => {
    if (validate()) setStep(2);
  };

  const handlePlaceOrder = async () => {
    setPlacing(true);
    await new Promise(r => setTimeout(r, 1800));
    const id = 'ARC' + Date.now().toString().slice(-8);
    setOrderId(id);
    clearCart();
    setStep(3);
    setPlacing(false);
  };

  // ── EMPTY CART ─────────────────────────────────────────────
  if (items.length === 0 && step !== 3) {
    return (
      <div className="min-h-screen pt-[110px] flex flex-col items-center justify-center text-center px-8">
        <ShoppingBag size={48} className="text-gold/30 mb-6" />
        <p className="font-display text-3xl mb-3">Your cart is empty</p>
        <p className="text-cream-dim text-sm mb-8">Add some products before checking out</p>
        <Link to="/shop" className="btn-gold"><span>Continue Shopping</span></Link>
      </div>
    );
  }

  // ── SUCCESS SCREEN ─────────────────────────────────────────
  if (step === 3) {
    return (
      <div className="min-h-screen pt-[110px] flex flex-col items-center justify-center text-center px-8">
        <div className="border border-border bg-ink-soft p-12 md:p-16 max-w-lg w-full">
          <CheckCircle size={56} className="text-sage mx-auto mb-6" />
          <p className="section-tag block mb-4">◆ Order Confirmed</p>
          <h1 className="font-display text-4xl mb-3">Thank you, {form.name.split(' ')[0]}!</h1>
          <p className="text-cream-dim text-sm mb-6 leading-relaxed">
            Your order <span className="text-gold font-600">#{orderId}</span> has been placed successfully.
            Pay <span className="text-gold font-600">{formatPrice(total)}</span> in cash when your order arrives.
          </p>

          {/* Delivery address summary */}
          <div className="border border-border p-5 text-left mb-8">
            <div className="flex items-center gap-2 mb-3">
              <MapPin size={14} className="text-gold" />
              <p className="text-[0.62rem] tracking-[0.25em] uppercase text-gold">Delivery Address</p>
            </div>
            <p className="text-sm text-cream mb-1">{form.name}</p>
            <p className="text-sm text-cream-dim">{form.line1}{form.line2 ? `, ${form.line2}` : ''}</p>
            <p className="text-sm text-cream-dim">{form.city}, {form.state} — {form.zip}</p>
            <p className="text-sm text-cream-dim mt-1">📞 {form.phone}</p>
          </div>

          {/* COD note */}
          <div className="flex items-center gap-3 bg-gold/10 border border-gold/30 p-4 mb-8">
            <Truck size={18} className="text-gold flex-shrink-0" />
            <p className="text-sm text-cream-dim text-left">
              Pay <strong className="text-cream">cash on delivery</strong>. Keep exact change ready. Estimated delivery: 3–5 business days.
            </p>
          </div>

          <Link to="/shop" className="btn-gold w-full flex items-center justify-center gap-2">
            <span>Continue Shopping</span>
          </Link>
        </div>
      </div>
    );
  }

  // ── MAIN CHECKOUT ──────────────────────────────────────────
  return (
    <div className="min-h-screen pt-[110px] pb-20">
      <div className="px-8 md:px-14 py-10 border-b border-border mb-10">
        <span className="section-tag block mb-3">◆ Checkout</span>
        <h1 className="font-display text-[clamp(32px,5vw,60px)] font-300">
          {step === 1 ? 'Delivery Address' : 'Confirm Order'}
        </h1>

        {/* Step indicator */}
        <div className="flex items-center gap-3 mt-4">
          {['Address', 'Confirm'].map((s, i) => (
            <div key={s} className="flex items-center gap-3">
              <div className={clsx(
                'w-6 h-6 rounded-full flex items-center justify-center text-[0.6rem] font-700 transition-all',
                step > i + 1 ? 'bg-sage text-white' :
                step === i + 1 ? 'bg-gold text-ink' : 'bg-white/10 text-cream-dim'
              )}>
                {step > i + 1 ? '✓' : i + 1}
              </div>
              <span className={clsx('text-[0.65rem] tracking-widest uppercase',
                step === i + 1 ? 'text-gold' : 'text-cream-dim')}>
                {s}
              </span>
              {i < 1 && <ChevronRight size={12} className="text-cream-dim/30" />}
            </div>
          ))}
        </div>
      </div>

      <div className="px-8 md:px-14 grid md:grid-cols-[1fr_380px] gap-12">

        {/* ── LEFT: FORM ───────────────────────────────────── */}
        <div>
          {step === 1 && (
            <div className="space-y-6">
              {/* Personal info */}
              <div>
                <p className="section-tag block mb-5">Personal Information</p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[0.62rem] tracking-widest uppercase text-cream-dim block mb-2">Full Name *</label>
                    <input name="name" value={form.name} onChange={handleChange}
                      className="field" placeholder="Rahul Sharma" />
                    {errors.name && <p className="text-rust text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="text-[0.62rem] tracking-widest uppercase text-cream-dim block mb-2">Email *</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange}
                      className="field" placeholder="rahul@email.com" />
                    {errors.email && <p className="text-rust text-xs mt-1">{errors.email}</p>}
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-[0.62rem] tracking-widest uppercase text-cream-dim block mb-2">Phone Number *</label>
                    <input name="phone" type="tel" value={form.phone} onChange={handleChange}
                      className="field" placeholder="10-digit mobile number" maxLength={10} />
                    {errors.phone && <p className="text-rust text-xs mt-1">{errors.phone}</p>}
                  </div>
                </div>
              </div>

              {/* Address */}
              <div>
                <p className="section-tag block mb-5">Delivery Address</p>
                <div className="space-y-4">
                  <div>
                    <label className="text-[0.62rem] tracking-widest uppercase text-cream-dim block mb-2">Address Line 1 *</label>
                    <input name="line1" value={form.line1} onChange={handleChange}
                      className="field" placeholder="House/Flat No., Street, Area" />
                    {errors.line1 && <p className="text-rust text-xs mt-1">{errors.line1}</p>}
                  </div>
                  <div>
                    <label className="text-[0.62rem] tracking-widest uppercase text-cream-dim block mb-2">Address Line 2 (Optional)</label>
                    <input name="line2" value={form.line2} onChange={handleChange}
                      className="field" placeholder="Landmark, Colony (optional)" />
                  </div>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-[0.62rem] tracking-widest uppercase text-cream-dim block mb-2">City *</label>
                      <input name="city" value={form.city} onChange={handleChange}
                        className="field" placeholder="Mumbai" />
                      {errors.city && <p className="text-rust text-xs mt-1">{errors.city}</p>}
                    </div>
                    <div>
                      <label className="text-[0.62rem] tracking-widest uppercase text-cream-dim block mb-2">State *</label>
                      <select name="state" value={form.state} onChange={handleChange}
                        className="field appearance-none">
                        <option value="">Select State</option>
                        {STATES.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                      {errors.state && <p className="text-rust text-xs mt-1">{errors.state}</p>}
                    </div>
                    <div>
                      <label className="text-[0.62rem] tracking-widets uppercase text-cream-dim block mb-2">PIN Code *</label>
                      <input name="zip" value={form.zip} onChange={handleChange}
                        className="field" placeholder="400001" maxLength={6} />
                      {errors.zip && <p className="text-rust text-xs mt-1">{errors.zip}</p>}
                    </div>
                  </div>
                </div>
              </div>

              {/* COD notice */}
              <div className="flex items-center gap-4 border border-gold/30 bg-gold/5 p-5">
                <Truck size={22} className="text-gold flex-shrink-0" />
                <div>
                  <p className="text-sm font-600 mb-1">Cash on Delivery</p>
                  <p className="text-cream-dim text-xs leading-relaxed">
                    Pay in cash when your order arrives at your doorstep. No online payment required.
                  </p>
                </div>
              </div>

              <button onClick={handleContinue} className="btn-gold w-full py-4 flex items-center justify-center gap-2">
                <span>Continue to Confirm</span>
                <ChevronRight size={15} />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              {/* Address summary */}
              <div className="border border-border p-6">
                <div className="flex items-center justify-between mb-4">
                  <p className="section-tag">Delivering To</p>
                  <button onClick={() => setStep(1)}
                    className="text-[0.62rem] tracking-widest uppercase text-gold hover:text-gold-lt underline">
                    Edit
                  </button>
                </div>
                <p className="font-display text-lg mb-1">{form.name}</p>
                <p className="text-cream-dim text-sm">{form.line1}{form.line2 ? `, ${form.line2}` : ''}</p>
                <p className="text-cream-dim text-sm">{form.city}, {form.state} — {form.zip}</p>
                <p className="text-cream-dim text-sm mt-2">📞 {form.phone}</p>
                <p className="text-cream-dim text-sm">✉️ {form.email}</p>
              </div>

              {/* Order items */}
              <div className="border border-border p-6">
                <p className="section-tag block mb-5">Order Items ({items.length})</p>
                <div className="space-y-4">
                  {items.map(item => (
                    <div key={item.key} className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-ink-soft border border-border flex-shrink-0 overflow-hidden flex items-center justify-center">
  {item.product.thumbnail || item.product.images?.[0] ? (
    <img src={item.product.thumbnail || item.product.images?.[0]}
      alt={item.product.name} className="w-full h-full object-cover"
      onError={(e) => { e.target.style.display = 'none'; }} />
  ) : (
    <span className="text-2xl">{item.product.emoji}</span>
  )}
</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm truncate">{item.product.name}</p>
                        {item.size !== 'One Size' && (
                          <p className="text-[0.6rem] text-cream-dim uppercase tracking-widest">{item.size}</p>
                        )}
                        <p className="text-[0.65rem] text-cream-dim">Qty: {item.qty}</p>
                      </div>
                      <p className="text-gold font-600">{formatPrice(item.product.price * item.qty)}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* COD badge */}
              <div className="flex items-center gap-4 border border-gold/30 bg-gold/5 p-5">
                <Truck size={22} className="text-gold flex-shrink-0" />
                <div>
                  <p className="text-sm font-600 mb-1">Pay on Delivery — {formatPrice(total)}</p>
                  <p className="text-cream-dim text-xs">Keep exact change ready. Estimated delivery: 3–5 business days.</p>
                </div>
              </div>

              <button
                onClick={handlePlaceOrder}
                disabled={placing}
                className="btn-gold w-full py-5 flex items-center justify-center gap-2 text-[0.75rem] tracking-[0.2em]"
              >
                {placing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-ink/30 border-t-ink rounded-full animate-spin" />
                    <span>Placing Order…</span>
                  </>
                ) : (
                  <>
                    <Truck size={16} />
                    <span>Place Order — Cash on Delivery</span>
                  </>
                )}
              </button>

              <p className="text-center text-[0.6rem] tracking-widest uppercase text-cream-dim/40">
                By placing order you agree to our Terms & Conditions
              </p>
            </div>
          )}
        </div>

        {/* ── RIGHT: ORDER SUMMARY ──────────────────────────── */}
        <div className="border border-border bg-ink-soft p-6 h-fit sticky top-[110px]">
          <p className="section-tag block mb-6">Order Summary</p>

          {/* Items */}
          <div className="space-y-3 mb-6 max-h-[280px] overflow-y-auto">
            {items.map(item => (
              <div key={item.key} className="flex items-center gap-3">
                <div className="w-12 h-12 bg-ink border border-border flex-shrink-0 overflow-hidden flex items-center justify-center">
  {item.product.thumbnail || item.product.images?.[0] ? (
    <img src={item.product.thumbnail || item.product.images?.[0]}
      alt={item.product.name} className="w-full h-full object-cover"
      onError={(e) => { e.target.style.display = 'none'; }} />
  ) : (
    <span className="text-xl">{item.product.emoji}</span>
  )}
</div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs truncate">{item.product.name}</p>
                  <p className="text-[0.6rem] text-cream-dim">× {item.qty}</p>
                </div>
                <p className="text-sm text-gold">{formatPrice(item.product.price * item.qty)}</p>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="space-y-2 border-t border-border pt-4 mb-4">
            <div className="flex justify-between text-sm text-cream-dim">
              <span>Subtotal</span><span>{formatPrice(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-sm text-sage">
                <span>Discount ({coupon})</span><span>−{formatPrice(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-sm text-cream-dim">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
            </div>
            <div className="flex justify-between pt-3 border-t border-border text-base font-600">
              <span>Total (COD)</span>
              <span className="text-gold text-lg">{formatPrice(total)}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[0.62rem] tracking-widest uppercase text-cream-dim/50">
            <Truck size={12} />
            <span>Cash on Delivery</span>
          </div>
        </div>
      </div>
    </div>
  );
}
