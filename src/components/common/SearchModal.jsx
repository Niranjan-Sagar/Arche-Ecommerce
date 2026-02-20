// src/components/common/SearchModal.jsx
import { useState, useEffect, useRef } from 'react';
import { X, Search, ArrowRight, TrendingUp } from 'lucide-react';
import { useUI } from '@/context/UIContext';
import { useCart } from '@/context/CartContext';
import { PRODUCTS } from '@/data/products';
import { formatPrice, debounce } from '@/utils/helpers';
import clsx from 'clsx';

const TRENDING = ['Cashmere', 'Watches', 'Leather Bag', 'Oud Fragrance', 'Sneakers', 'Gold Ring'];

export default function SearchModal() {
  const { searchOpen, closeSearch, openQuick } = useUI();
  const { addItem } = useCart();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const inputRef = useRef(null);

  // Focus on open
  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
      setResults([]);
    }
  }, [searchOpen]);

  // Search logic
  useEffect(() => {
    if (!query.trim()) { setResults([]); return; }
    const q = query.toLowerCase();
    const found = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags?.some((t) => t.toLowerCase().includes(q)) ||
        p.description.toLowerCase().includes(q)
    ).slice(0, 6);
    setResults(found);
  }, [query]);

  if (!searchOpen) return null;

  return (
    <div className="fixed inset-0 z-[980] bg-ink/96 backdrop-blur-xl flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-8 md:px-16 py-6 border-b border-border flex-shrink-0">
        <span className="section-tag">Search</span>
        <button
          onClick={closeSearch}
          className="w-9 h-9 border border-border flex items-center justify-center
                     text-cream hover:bg-rust hover:border-rust transition-all duration-300"
        >
          <X size={16} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-8 md:px-16 py-10">
        {/* Search input */}
        <div className="flex items-end gap-4 border-b border-gold/40 pb-4 mb-12 max-w-3xl mx-auto">
          <Search size={24} className="text-gold mb-1 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            className="flex-1 bg-transparent font-display text-[2.5rem] md:text-[3.5rem]
                       text-cream outline-none placeholder-cream-dim/20"
            placeholder="Search pieces…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Results */}
          {results.length > 0 && (
            <div>
              <p className="section-tag mb-5">{results.length} result{results.length !== 1 ? 's' : ''}</p>
              <div className="space-y-px">
                {results.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => { openQuick(p); closeSearch(); }}
                    className="flex items-center gap-5 p-4 bg-ink-soft/50 border border-border/30
                               hover:border-gold/40 hover:bg-gold/5 cursor-none transition-all duration-300 group"
                  >
                    <div className="w-14 h-14 bg-ink-soft border border-border flex-shrink-0
                                    flex items-center justify-center text-3xl">
                      {p.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-display text-lg leading-none mb-1">{p.name}</p>
                      <p className="text-[0.6rem] tracking-[0.25em] uppercase text-cream-dim">
                        {p.category} · ★ {p.rating}
                      </p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-gold font-600 text-base">{formatPrice(p.price)}</p>
                      <ArrowRight size={14} className="text-cream-dim ml-auto mt-1 group-hover:text-gold
                                                        group-hover:translate-x-1 transition-all duration-300" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* No results */}
          {query.length > 0 && results.length === 0 && (
            <div className="text-center py-16">
              <p className="font-display text-3xl mb-3 text-cream-dim/50">No results for "{query}"</p>
              <p className="text-sm text-cream-dim/40">Try a different search term or browse our categories</p>
            </div>
          )}

          {/* Trending (when no query) */}
          {!query && (
            <div>
              <div className="flex items-center gap-2 mb-5">
                <TrendingUp size={14} className="text-gold" />
                <p className="section-tag">Trending Searches</p>
              </div>
              <div className="flex flex-wrap gap-3">
                {TRENDING.map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="px-5 py-2.5 border border-border text-cream-dim text-sm
                               hover:border-gold hover:text-gold transition-all duration-300"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
