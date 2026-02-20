// src/pages/Shop.jsx
import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import ProductCard from '@/components/shop/ProductCard';
import { PRODUCTS, CATEGORIES, SORT_OPTIONS } from '@/data/products';
import clsx from 'clsx';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'All');
  const [sortBy,         setSortBy]         = useState('featured');
  const [priceRange,     setPriceRange]     = useState([0, 4000]);
  const [filtersOpen,    setFiltersOpen]    = useState(false);
  const [inStockOnly,    setInStockOnly]    = useState(false);
  const [saleOnly,       setSaleOnly]       = useState(false);

  // Sync URL param → category
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat && CATEGORIES.includes(cat)) setActiveCategory(cat);
  }, [searchParams]);

  const setCategory = (cat) => {
    setActiveCategory(cat);
    if (cat === 'All') searchParams.delete('category');
    else searchParams.set('category', cat);
    setSearchParams(searchParams);
  };

  // Filter + sort products
  const displayed = useMemo(() => {
    let list = [...PRODUCTS];

    // Category
    if (activeCategory !== 'All')
      list = list.filter((p) => p.category === activeCategory);

    // Price
    list = list.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // In stock
    if (inStockOnly) list = list.filter((p) => p.inStock);

    // Sale
    if (saleOnly) list = list.filter((p) => p.comparePrice);

    // Sort
    switch (sortBy) {
      case 'price-asc':   list.sort((a, b) => a.price - b.price); break;
      case 'price-desc':  list.sort((a, b) => b.price - a.price); break;
      case 'rating':      list.sort((a, b) => b.rating - a.rating); break;
      case 'newest':      list.sort((a, b) => b.id.localeCompare(a.id)); break;
      case 'bestsellers': list.sort((a, b) => b.reviewCount - a.reviewCount); break;
      default: break;
    }

    return list;
  }, [activeCategory, sortBy, priceRange, inStockOnly, saleOnly]);

  const activeFilterCount = [
    inStockOnly,
    saleOnly,
    priceRange[1] < 4000 || priceRange[0] > 0,
  ].filter(Boolean).length;

  const clearFilters = () => {
    setInStockOnly(false);
    setSaleOnly(false);
    setPriceRange([0, 4000]);
  };

  return (
    <div className="min-h-screen pt-[110px]">
      {/* ── PAGE HEADER ─────────────────────────────────────── */}
      <div className="px-8 md:px-14 py-14 border-b border-border">
        <span className="section-tag block mb-4">◆ The Archive</span>
        <div className="flex items-end justify-between">
          <h1 className="font-display text-[clamp(40px,6vw,80px)] font-300">
            {activeCategory === 'All' ? 'All Pieces' : activeCategory}
          </h1>
          <p className="text-cream-dim text-sm hidden md:block">
            {displayed.length} piece{displayed.length !== 1 ? 's' : ''} found
          </p>
        </div>
      </div>

      <div className="flex">
        {/* ── SIDEBAR FILTERS (desktop) ─────────────────────── */}
        <aside className="hidden md:block w-[260px] flex-shrink-0 border-r border-border px-8 py-10">
          <div className="sticky top-[110px]">
            <div className="flex items-center justify-between mb-8">
              <span className="section-tag">Filters</span>
              {activeFilterCount > 0 && (
                <button
                  onClick={clearFilters}
                  className="text-[0.6rem] tracking-widest uppercase text-rust hover:text-cream-dim transition-colors"
                >
                  Clear all ({activeFilterCount})
                </button>
              )}
            </div>

            {/* Category */}
            <div className="mb-8">
              <p className="text-[0.62rem] tracking-[0.25em] uppercase text-cream-dim mb-4">Category</p>
              <div className="flex flex-col gap-1">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={clsx(
                      'text-left px-3 py-2 text-sm transition-all duration-200',
                      activeCategory === cat
                        ? 'bg-gold text-ink font-700'
                        : 'text-cream-dim hover:text-cream hover:bg-white/5'
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="mb-8">
              <p className="text-[0.62rem] tracking-[0.25em] uppercase text-cream-dim mb-4">
                Price Range
              </p>
              <div className="flex justify-between text-sm text-gold mb-3">
                <span>${priceRange[0]}</span>
                <span>${priceRange[1] === 4000 ? '4000+' : priceRange[1]}</span>
              </div>
              <input
                type="range"
                min={0} max={4000} step={50}
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], +e.target.value])}
                className="w-full mb-2"
              />
              <input
                type="range"
                min={0} max={4000} step={50}
                value={priceRange[0]}
                onChange={(e) => setPriceRange([+e.target.value, priceRange[1]])}
                className="w-full"
              />
            </div>

            {/* Toggles */}
            <div className="space-y-3">
              {[
                { label: 'In Stock Only', state: inStockOnly, set: setInStockOnly },
                { label: 'On Sale',       state: saleOnly,    set: setSaleOnly },
              ].map(({ label, state, set }) => (
                <label key={label} className="flex items-center gap-3 cursor-none group">
                  <div
                    onClick={() => set(!state)}
                    className={clsx(
                      'w-10 h-5 rounded-full relative transition-colors duration-300',
                      state ? 'bg-gold' : 'bg-white/15'
                    )}
                  >
                    <div className={clsx(
                      'absolute top-0.5 w-4 h-4 rounded-full bg-ink transition-transform duration-300',
                      state ? 'translate-x-5' : 'translate-x-0.5'
                    )} />
                  </div>
                  <span className="text-sm text-cream-dim group-hover:text-cream transition-colors">{label}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* ── MAIN CONTENT ──────────────────────────────────── */}
        <main className="flex-1 min-w-0">
          {/* Toolbar */}
          <div className="px-8 md:px-10 py-5 border-b border-border flex items-center gap-4">
            {/* Mobile filter toggle */}
            <button
              onClick={() => setFiltersOpen(true)}
              className="md:hidden flex items-center gap-2 border border-border px-4 py-2
                         text-[0.65rem] tracking-widest uppercase text-cream-dim
                         hover:border-gold hover:text-gold transition-all"
            >
              <SlidersHorizontal size={13} />
              Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
            </button>

            {/* Category pills (desktop) */}
            <div className="hidden md:flex gap-2 flex-wrap flex-1">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={clsx(
                    'px-4 py-1.5 text-[0.6rem] tracking-[0.2em] uppercase transition-all duration-300',
                    activeCategory === cat
                      ? 'bg-gold text-ink font-700'
                      : 'border border-border text-cream-dim hover:border-gold hover:text-gold'
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Count */}
            <p className="text-cream-dim text-xs ml-auto flex-shrink-0">
              {displayed.length} items
            </p>

            {/* Sort */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-ink-soft border border-border text-cream-dim
                           text-[0.65rem] tracking-widest uppercase px-4 py-2 pr-8 outline-none
                           cursor-none hover:border-gold transition-colors duration-300"
              >
                {SORT_OPTIONS.map(({ value, label }) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
              <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-cream-dim pointer-events-none" />
            </div>
          </div>

          {/* Grid */}
          <div className="p-px bg-border">
            {displayed.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-px bg-border">
                {displayed.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            ) : (
              <div className="bg-ink py-24 text-center">
                <p className="font-display text-3xl mb-3 text-cream-dim/50">No pieces match your filters</p>
                <button onClick={clearFilters} className="btn-ghost mt-6">Clear filters</button>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Mobile filter drawer */}
      {filtersOpen && (
        <div className="fixed inset-0 z-[950] flex md:hidden">
          <div className="absolute inset-0 bg-black/70" onClick={() => setFiltersOpen(false)} />
          <div className="relative bg-ink w-[300px] h-full overflow-y-auto p-8 ml-auto">
            <div className="flex items-center justify-between mb-8">
              <span className="section-tag">Filters</span>
              <button onClick={() => setFiltersOpen(false)}><X size={18} /></button>
            </div>
            <div className="flex flex-col gap-1 mb-8">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => { setCategory(cat); setFiltersOpen(false); }}
                  className={clsx(
                    'text-left px-3 py-2.5 text-sm',
                    activeCategory === cat ? 'bg-gold text-ink font-700' : 'text-cream-dim'
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="space-y-4">
              {[
                { label: 'In Stock Only', state: inStockOnly, set: setInStockOnly },
                { label: 'On Sale', state: saleOnly, set: setSaleOnly },
              ].map(({ label, state, set }) => (
                <label key={label} className="flex items-center gap-3">
                  <div onClick={() => set(!state)}
                    className={clsx('w-10 h-5 rounded-full relative transition-colors duration-300', state ? 'bg-gold' : 'bg-white/15')}>
                    <div className={clsx('absolute top-0.5 w-4 h-4 rounded-full bg-ink transition-transform duration-300', state ? 'translate-x-5' : 'translate-x-0.5')} />
                  </div>
                  <span className="text-sm text-cream-dim">{label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
