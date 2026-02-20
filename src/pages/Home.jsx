// src/pages/Home.jsx
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Hero from '@/components/home/Hero';
import ProductCard from '@/components/shop/ProductCard';
import { useWishlist } from '@/context/WishlistContext';
import { useUI } from '@/context/UIContext';
import { PRODUCTS, CATEGORIES } from '@/data/products';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { formatPrice } from '@/utils/helpers';

// ─── MARQUEE ──────────────────────────────────────────────────
function Marquee() {
  const items = [
    'Free Worldwide Shipping Over ₹600',
    'Swiss Craftsmanship',
    'Italian Leather Goods',
    'Certified Sustainable',
    '30-Day Returns',
    'Lifetime Repairs on Select Pieces',
    'Handmade in Europe',
  ];
  return (
    <div id="marquee" className="border-y border-border py-4 overflow-hidden bg-gold/3">
      <div className="flex whitespace-nowrap anim-marquee">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="px-14 text-[0.6rem] tracking-[0.35em] uppercase text-cream-dim">
            {t}
            <span className="text-gold mx-4">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── CATEGORY GRID ────────────────────────────────────────────
const CAT_DATA = [
  { name: 'Watches',     image: '/watch.avif',   count: 24, span: 'col-span-2 row-span-2', bg: 'rgba(200,169,81,0.07)' },
  { name: 'Apparel',     image: '/blazer.webp',  count: 48, span: '',                       bg: 'rgba(107,124,92,0.07)' },
  { name: 'Fragrance',   image: '/perfume.webp',  count: 18, span: '',                       bg: 'rgba(13,10,26,0.5)' },
  { name: 'Accessories', image: '/cuff.webp',    count: 36, span: '',                       bg: 'rgba(184,79,46,0.07)' },
  { name: 'Jewellery',   image: '/ring.webp',    count: 29, span: '',                       bg: 'rgba(200,169,81,0.05)' },
];
function CategoryGrid() {
  const ref = useScrollReveal();
  return (
    <section className="px-8 md:px-14 py-24" ref={ref}>
      <div className="mb-12">
        <span className="section-tag block mb-4">◆ Browse By Category</span>
        <h2 className="font-display text-[clamp(32px,4vw,52px)] font-300">
          Shop by <em className="italic text-gold">world</em>
        </h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-auto md:grid-rows-2 gap-px bg-border" style={{ height: 'clamp(400px,55vw,640px)' }}>
        {CAT_DATA.map((cat, i) => (
          <Link
            key={cat.name}
            to={`/shop?category=${cat.name}`}
            className={`${cat.span} relative overflow-hidden group flex flex-col justify-end p-6 md:p-8`}
            style={{ background: cat.bg }}
          >
            <img
  src={cat.image}
  alt={cat.name}
  className="absolute inset-0 w-full h-full object-cover opacity-40
             group-hover:opacity-60 group-hover:scale-105
             transition-all duration-700"
/>
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
            <div className="relative z-10">
              <p className="font-display text-xl md:text-2xl mb-1">{cat.name}</p>
              <p className="text-[0.58rem] tracking-[0.3em] uppercase text-cream-dim">
                {cat.count} Pieces
              </p>
            </div>
            <div className="absolute bottom-5 right-5 md:bottom-8 md:right-8 w-8 h-8 border border-border
                            flex items-center justify-center text-cream-dim
                            group-hover:bg-gold group-hover:border-gold group-hover:text-ink
                            transition-all duration-300 z-10 text-sm">
              →
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

// ─── FEATURED PRODUCTS ────────────────────────────────────────
function FeaturedProducts() {
  const ref = useScrollReveal();
  const featured = PRODUCTS.filter((p) => p.badge || p.tags?.includes('bestseller')).slice(0, 4);
  return (
    <section className="px-8 md:px-14 py-20" ref={ref}>
      <div className="flex items-end justify-between mb-12">
        <div>
          <span className="section-tag block mb-4">◆ Curated Selection</span>
          <h2 className="font-display text-[clamp(32px,4vw,52px)] font-300">
            This season's <em className="italic text-gold">essentials</em>
          </h2>
        </div>
        <Link
          to="/shop"
          className="hidden md:flex items-center gap-3 text-[0.65rem] tracking-[0.25em]
                     uppercase text-gold hover:text-gold-lt transition-colors duration-300 group"
        >
          View All
          <span className="w-8 h-8 border border-gold flex items-center justify-center
                           group-hover:bg-gold group-hover:text-ink transition-all duration-300">
            →
          </span>
        </Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border">
        {featured.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </section>
  );
}

// ─── EDITORIAL STRIP ──────────────────────────────────────────
function Editorial() {
  const ref = useScrollReveal();
  return (
    <section className="px-8 md:px-14 py-24 reveal" ref={ref}>
      <div className="grid md:grid-cols-2 gap-px border border-border">
        {/* Left text */}
        <div className="bg-ink-soft p-12 md:p-16 flex flex-col justify-between">
          <div>
            <span className="section-tag block mb-8">◆ The ARCHE Philosophy</span>
            <h2 className="font-display text-[clamp(36px,4vw,60px)] font-300 leading-[1.05] mb-8">
              We don't sell<br/>
              <em className="italic text-gold">products.</em><br/>
              We offer<br/>
              permanence.
            </h2>
            <p className="text-cream-dim text-[0.95rem] leading-relaxed max-w-[420px] font-300">
              Every atelier in our network has made a commitment: to craft things that will be repaired, not replaced.
              To use materials that improve with age, not degrade with it.
              To put the object's relationship with time at the centre of every design decision.
            </p>
          </div>
          <Link to="/about" className="btn-ghost self-start mt-10">
            Read Our Manifesto
          </Link>
        </div>

        {/* Right visual */}
        <div className="bg-gold/5 flex items-center justify-center min-h-[400px] relative overflow-hidden">
          <div className="anim-float text-[160px] opacity-60"
            style={{ filter: 'drop-shadow(0 40px 80px rgba(200,169,81,0.3))' }}>
            ⌚
          </div>
          <div className="absolute bottom-8 right-8 border border-border bg-ink/70 backdrop-blur-md px-6 py-4">
            <p className="text-[0.58rem] tracking-[0.3em] uppercase text-gold mb-1">Just dropped</p>
            <p className="font-display text-lg">Obsidian Chronograph II</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── FEATURES STRIP ───────────────────────────────────────────
function FeaturesStrip() {
  const ref = useScrollReveal();
  const feats = [
    { emoji: '🚚', title: 'Global Shipping', body: 'Complimentary on orders over ₹600. DHL Express, fully tracked.' },
    { emoji: '🔄', title: '30-Day Returns', body: 'Free returns, no questions. Condition only we ask is unworn.' },
    { emoji: '🛡️', title: 'Authenticated', body: 'Every item ships with our Certificate of Authenticity.' },
    { emoji: '🔧', title: 'Lifetime Repairs', body: 'Our atelier partners repair, not replace. Forever.' },
  ];
  return (
    <section className="px-8 md:px-14 py-8 mb-16 reveal" ref={ref}>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border border border-border">
        {feats.map(({ emoji, title, body }) => (
          <div key={title} className="bg-ink p-8 text-center hover:bg-gold/5 transition-colors duration-400">
            <div className="text-4xl mb-4">{emoji}</div>
            <p className="font-display text-lg mb-2">{title}</p>
            <p className="text-[0.78rem] text-cream-dim leading-relaxed">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── NEWSLETTER ───────────────────────────────────────────────
function Newsletter() {
  const ref = useScrollReveal();
  const [email, setEmail] = ['' , () => {}]; // simplified; in real app use useState

  return (
    <section className="px-8 md:px-14 pb-24 reveal" ref={ref}>
      <div className="border border-border bg-gradient-to-br from-gold/5 to-rust/3 p-12 md:p-20
                      grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="section-tag block mb-5">◆ Inner Circle</span>
          <h2 className="font-display text-[clamp(32px,4vw,52px)] font-300 leading-[1.05] mb-4">
            Join those who<br/>
            <em className="italic text-gold">choose wisely.</em>
          </h2>
          <p className="text-cream-dim text-[0.95rem] leading-relaxed font-300">
            Early access. Private sales. Rare drops.
            Curated, never cluttered.
          </p>
        </div>
        <div>
          <form
            onSubmit={(e) => { e.preventDefault(); alert('Welcome to the Inner Circle ✦'); }}
            className="flex flex-col gap-3"
          >
            <input
              type="email"
              className="field py-4"
              placeholder="Your email address"
              required
            />
            <button type="submit" className="btn-gold py-4 w-full">
              <span>Subscribe — It's Free</span>
            </button>
          </form>
          <p className="text-[0.6rem] tracking-[0.1em] text-cream-dim/40 mt-3">
            By subscribing you agree to our Privacy Policy. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────
function Footer() {
  const cols = [
    { title: 'Shop',    links: ['New Arrivals','Best Sellers','Watches','Apparel','Accessories','Sale'] },
    { title: 'Help',    links: ['My Account','Track Order','Returns','Shipping Info','Size Guide','FAQ'] },
    { title: 'Company', links: ['About Us','Sustainability','Press','Careers','Privacy Policy','Terms'] },
  ];
  return (
    <footer className="border-t border-border px-8 md:px-14 pt-16 pb-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <span className="font-display text-3xl tracking-[0.35em] text-gold block mb-5">ARCHE</span>
          <p className="text-cream-dim text-sm leading-relaxed max-w-[260px] mb-6">
            Objects at the intersection of craft and permanence. Selected because they were worth making.
          </p>
          <div className="flex gap-3">
            {['IG', 'PIN', 'X'].map((s) => (
              <a key={s} href="#"
                className="w-9 h-9 border border-border flex items-center justify-center
                           text-[0.58rem] tracking-widest text-cream-dim
                           hover:bg-gold hover:border-gold hover:text-ink transition-all duration-300">
                {s}
              </a>
            ))}
          </div>
        </div>

        {cols.map(({ title, links }) => (
          <div key={title}>
            <p className="section-tag block mb-5">{title}</p>
            <ul className="space-y-3">
              {links.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-cream-dim hover:text-gold transition-colors duration-300">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-border/40 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[0.6rem] tracking-[0.15em] text-cream-dim/30">
          © 2025 ARCHE. All rights reserved. Crafted with intention.
        </p>
        <div className="flex gap-2">
          {['VISA', 'MC', 'AMEX', 'PAYPAL', 'APPLE PAY', 'STRIPE'].map((p) => (
            <span key={p} className="px-2 py-1 border border-white/8 text-[0.5rem]
                                      tracking-widest text-cream-dim/30 font-mono">
              {p}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}

// ─── PAGE ─────────────────────────────────────────────────────
export default function Home() {
  useEffect(() => {
    // Scroll reveal observer — re-initialize for new page elements
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <Hero />
      <Marquee />
      <CategoryGrid />
      <FeaturedProducts />
      <Editorial />
      <FeaturesStrip />
      <Newsletter />
      <Footer />
    </>
  );
}
