// src/pages/Shop.jsx
import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, ChevronDown, RefreshCw } from 'lucide-react';
import ProductCard from '@/components/shop/ProductCard';
import ProductCardSkeleton from '@/components/shop/ProductCardSkeleton';
import { useProducts, useCategories } from '@/hooks/useProducts';
import { SORT_OPTIONS } from '@/data/products';
import clsx from 'clsx';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'All');
  const [sortBy,         setSortBy]         = useState('featured');
  const [priceRange,     setPriceRange]     = useState([0, 2000]);
  const [filtersOpen,    setFiltersOpen]    = useState(false);
  const [inStockOnly,    setInStockOnly]    = useState(false);
  const [saleOnly,       setSaleOnly]       = useState(false);

  const { products, loading, error } = useProducts({ category: activeCategory, sortBy, limit: 60 });
  const { categories } = useCategories();

  const setCategory = (cat) => {
    setActiveCategory(cat);
    if (cat === 'All') searchParams.delete('category');
    else searchParams.set('category', cat);
    setSearchParams(searchParams);
  };

  const displayed = useMemo(() => {
    let list = [...products];
    if (inStockOnly) list = list.filter(p => p.inStock);
    if (saleOnly)    list = list.filter(p => p.comparePrice);
    list = list.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    return list;
  }, [products, inStockOnly, saleOnly, priceRange]);

  const clearFilters = () => { setInStockOnly(false); setSaleOnly(false); setPriceRange([0, 2000]); };
  const activeFilterCount = [inStockOnly, saleOnly, priceRange[1] < 2000 || priceRange[0] > 0].filter(Boolean).length;
  const catLabel = activeCategory === 'All' ? 'All Products' : activeCategory.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  return (
    <div className="min-h-screen pt-[110px]">
      <div className="px-8 md:px-14 py-14 border-b border-border">
        <span className="section-tag block mb-4">◆ The Archive</span>
        <div className="flex items-end justify-between">
          <h1 className="font-display text-[clamp(40px,6vw,80px)] font-300">{catLabel}</h1>
          <p className="text-cream-dim text-sm hidden md:block">{loading ? 'Loading…' : `${displayed.length} products`}</p>
        </div>
      </div>

      <div className="flex">
        <aside className="hidden md:block w-[260px] flex-shrink-0 border-r border-border px-8 py-10">
          <div className="sticky top-[110px]">
            <div className="flex items-center justify-between mb-8">
              <span className="section-tag">Filters</span>
              {activeFilterCount > 0 && (
                <button onClick={clearFilters} className="text-[0.6rem] tracking-widest uppercase text-rust hover:text-cream-dim transition-colors">
                  Clear ({activeFilterCount})
                </button>
              )}
            </div>

            <div className="mb-8">
              <p className="text-[0.62rem] tracking-[0.25em] uppercase text-cream-dim mb-4">Category</p>
              <div className="flex flex-col gap-0.5 max-h-[380px] overflow-y-auto pr-2">
                {categories.map(cat => (
                  <button key={cat} onClick={() => setCategory(cat)}
                    className={clsx('text-left px-3 py-2 text-sm transition-all duration-200 capitalize',
                      activeCategory === cat ? 'bg-gold text-ink font-700' : 'text-cream-dim hover:text-cream hover:bg-white/5')}>
                    {cat === 'All' ? 'All Products' : cat.replace(/-/g, ' ')}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <p className="text-[0.62rem] tracking-[0.25em] uppercase text-cream-dim mb-4">Price Range</p>
              <div className="flex justify-between text-sm text-gold mb-3">
                <span>${priceRange[0]}</span><span>${priceRange[1] >= 2000 ? '2000+' : priceRange[1]}</span>
              </div>
              <input type="range" min={0} max={2000} step={10} value={priceRange[1]}
                onChange={e => setPriceRange([priceRange[0], +e.target.value])} className="w-full mb-2" />
              <input type="range" min={0} max={2000} step={10} value={priceRange[0]}
                onChange={e => setPriceRange([+e.target.value, priceRange[1]])} className="w-full" />
            </div>

            <div className="space-y-3">
              {[{label:'In Stock Only',state:inStockOnly,set:setInStockOnly},{label:'On Sale',state:saleOnly,set:setSaleOnly}].map(({label,state,set}) => (
                <label key={label} className="flex items-center gap-3 cursor-none">
                  <div onClick={() => set(!state)} className={clsx('w-10 h-5 rounded-full relative transition-colors duration-300 cursor-none', state ? 'bg-gold' : 'bg-white/15')}>
                    <div className={clsx('absolute top-0.5 w-4 h-4 rounded-full bg-ink transition-transform duration-300', state ? 'translate-x-5' : 'translate-x-0.5')} />
                  </div>
                  <span className="text-sm text-cream-dim">{label}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        <main className="flex-1 min-w-0">
          <div className="px-8 md:px-10 py-5 border-b border-border flex items-center gap-4 flex-wrap">
            <button onClick={() => setFiltersOpen(true)}
              className="md:hidden flex items-center gap-2 border border-border px-4 py-2 text-[0.65rem] tracking-widest uppercase text-cream-dim hover:border-gold hover:text-gold transition-all">
              <SlidersHorizontal size={13} />Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
            </button>
            <div className="hidden md:flex gap-2 flex-wrap flex-1 overflow-hidden">
              {categories.slice(0, 7).map(cat => (
                <button key={cat} onClick={() => setCategory(cat)}
                  className={clsx('px-3 py-1.5 text-[0.58rem] tracking-[0.2em] uppercase transition-all duration-300 capitalize whitespace-nowrap',
                    activeCategory === cat ? 'bg-gold text-ink font-700' : 'border border-border text-cream-dim hover:border-gold hover:text-gold')}>
                  {cat === 'All' ? 'All' : cat.replace(/-/g, ' ')}
                </button>
              ))}
            </div>
            <p className="text-cream-dim text-xs ml-auto flex-shrink-0">{displayed.length} items</p>
            <div className="relative">
              <select value={sortBy} onChange={e => setSortBy(e.target.value)}
                className="appearance-none bg-ink-soft border border-border text-cream-dim text-[0.65rem] tracking-widest uppercase px-4 py-2 pr-8 outline-none cursor-none hover:border-gold transition-colors duration-300">
                {SORT_OPTIONS.map(({value,label}) => <option key={value} value={value}>{label}</option>)}
              </select>
              <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-cream-dim pointer-events-none" />
            </div>
          </div>

          {error && (
            <div className="flex flex-col items-center justify-center py-24 text-center px-8">
              <p className="font-display text-3xl mb-3 text-cream-dim/60">Failed to load products</p>
              <p className="text-sm text-cream-dim/40 mb-6">{error}</p>
              <button onClick={() => window.location.reload()} className="btn-ghost flex items-center gap-2">
                <RefreshCw size={14} /> Try Again
              </button>
            </div>
          )}

          {!error && (
            <div className="p-px bg-border">
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-px bg-border">
                {loading
                  ? Array.from({length:12}).map((_,i) => <ProductCardSkeleton key={i} />)
                  : displayed.length > 0
                    ? displayed.map((p,i) => <ProductCard key={p.id} product={p} index={i} />)
                    : (
                      <div className="col-span-4 bg-ink py-24 text-center">
                        <p className="font-display text-3xl mb-3 text-cream-dim/50">No products match your filters</p>
                        <button onClick={clearFilters} className="btn-ghost mt-6">Clear filters</button>
                      </div>
                    )
                }
              </div>
            </div>
          )}
        </main>
      </div>

      {filtersOpen && (
        <div className="fixed inset-0 z-[950] flex md:hidden">
          <div className="absolute inset-0 bg-black/70" onClick={() => setFiltersOpen(false)} />
          <div className="relative bg-ink w-[300px] h-full overflow-y-auto p-8 ml-auto">
            <div className="flex items-center justify-between mb-8">
              <span className="section-tag">Filters</span>
              <button onClick={() => setFiltersOpen(false)}><X size={18} /></button>
            </div>
            <div className="flex flex-col gap-0.5 mb-8 max-h-[300px] overflow-y-auto">
              {categories.map(cat => (
                <button key={cat} onClick={() => { setCategory(cat); setFiltersOpen(false); }}
                  className={clsx('text-left px-3 py-2.5 text-sm capitalize', activeCategory === cat ? 'bg-gold text-ink font-700' : 'text-cream-dim')}>
                  {cat === 'All' ? 'All Products' : cat.replace(/-/g, ' ')}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
