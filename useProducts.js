// src/hooks/useProducts.js
import { useState, useEffect, useCallback } from 'react';
import { productsAPI, normalizeProduct } from '@/services/productsAPI';

export function useProducts({ category = '', sortBy = 'featured', limit = 60 } = {}) {
  const [products,  setProducts]  = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [error,     setError]     = useState(null);
  const [total,     setTotal]     = useState(0);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      let data;

      if (category && category !== 'All') {
        data = await productsAPI.getByCategory(category);
      } else {
        // Map our sort to DummyJSON params
        const sortMap = {
          'price-asc':  { sortBy: 'price',  order: 'asc'  },
          'price-desc': { sortBy: 'price',  order: 'desc' },
          'rating':     { sortBy: 'rating', order: 'desc' },
          'featured':   { sortBy: 'id',     order: 'asc'  },
        };
        const { sortBy: sb, order } = sortMap[sortBy] || sortMap['featured'];
        data = await productsAPI.getAll({ limit, sortBy: sb, order });
      }

      const normalized = (data.products || []).map(normalizeProduct);
      setProducts(normalized);
      setTotal(data.total || normalized.length);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [category, sortBy, limit]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  return { products, loading, error, total, refetch: fetchProducts };
}

export function useProduct(id) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    productsAPI.getById(id)
      .then(p => { setProduct(normalizeProduct(p)); setLoading(false); })
      .catch(err => { setError(err.message); setLoading(false); });
  }, [id]);

  return { product, loading, error };
}

export function useSearch(query) {
  const [results,  setResults]  = useState([]);
  const [loading,  setLoading]  = useState(false);

  useEffect(() => {
    if (!query || query.trim().length < 2) { setResults([]); return; }

    setLoading(true);
    const timer = setTimeout(() => {
      productsAPI.search(query)
        .then(data => {
          setResults((data.products || []).map(normalizeProduct).slice(0, 8));
          setLoading(false);
        })
        .catch(() => { setResults([]); setLoading(false); });
    }, 300); // debounce 300ms

    return () => clearTimeout(timer);
  }, [query]);

  return { results, loading };
}

export function useCategories() {
  const [categories, setCategories] = useState([]);
  const [loading,    setLoading]    = useState(true);

  useEffect(() => {
    productsAPI.getCategories()
      .then(data => {
        // data = [{ slug, name, url }, ...]
        const cats = ['All', ...data.map(c => c.name || c.slug)];
        setCategories(cats);
        setLoading(false);
      })
      .catch(() => {
        // Fallback categories
        setCategories([
          'All', 'smartphones', 'laptops', 'fragrances',
          'skincare', 'mens-shirts', 'mens-shoes', 'mens-watches',
          'womens-dresses', 'womens-bags', 'furniture', 'groceries',
        ]);
        setLoading(false);
      });
  }, []);

  return { categories, loading };
}
