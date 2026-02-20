// src/services/productsAPI.js
// DummyJSON — free, no auth needed, real product data + images

const BASE = 'https://dummyjson.com';

export const productsAPI = {
  // Get all products (limit up to 194)
  getAll: async ({ limit = 60, skip = 0, sortBy = 'id', order = 'asc' } = {}) => {
    const res = await fetch(
      `${BASE}/products?limit=${limit}&skip=${skip}&sortBy=${sortBy}&order=${order}`
    );
    if (!res.ok) throw new Error('Failed to fetch products');
    return res.json(); // { products, total, skip, limit }
  },

  // Get single product
  getById: async (id) => {
    const res = await fetch(`${BASE}/products/${id}`);
    if (!res.ok) throw new Error('Product not found');
    return res.json();
  },

  // Search products
  search: async (q) => {
    const res = await fetch(`${BASE}/products/search?q=${encodeURIComponent(q)}`);
    if (!res.ok) throw new Error('Search failed');
    return res.json();
  },

  // Get by category
  getByCategory: async (category) => {
    const res = await fetch(`${BASE}/products/category/${encodeURIComponent(category)}`);
    if (!res.ok) throw new Error('Failed to fetch category');
    return res.json();
  },

  // Get all categories
  getCategories: async () => {
    const res = await fetch(`${BASE}/products/categories`);
    if (!res.ok) throw new Error('Failed to fetch categories');
    return res.json(); // array of { slug, name, url }
  },
};

// Normalize DummyJSON product to our app's shape
export const normalizeProduct = (p) => ({
  id:           String(p.id),
  slug:         p.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
  name:         p.title,
  category:     p.category,
  subcategory:  p.tags?.[0] || p.category,
  price:        Math.round(p.price),
  comparePrice: p.discountPercentage > 0
    ? Math.round(p.price / (1 - p.discountPercentage / 100))
    : null,
  rating:       Math.round(p.rating * 10) / 10,
  reviewCount:  p.reviews?.length || Math.floor(Math.random() * 400 + 50),
  badge:        p.discountPercentage > 10
    ? `–${Math.round(p.discountPercentage)}%`
    : p.tags?.includes('new') ? 'New' : null,
  inStock:      p.stock > 0,
  stockCount:   p.stock,
  images:       p.images || [p.thumbnail],
  thumbnail:    p.thumbnail,
  emoji:        getCategoryEmoji(p.category),
  sizes:        getSizes(p.category),
  description:  p.description,
  specs: {
    Brand:      p.brand || '—',
    SKU:        p.sku || '—',
    Weight:     p.weight ? `${p.weight}g` : '—',
    Dimensions: p.dimensions
      ? `${p.dimensions.width} × ${p.dimensions.height} × ${p.dimensions.depth} cm`
      : '—',
    Warranty:   p.warrantyInformation || '—',
    Shipping:   p.shippingInformation || '—',
  },
  features: p.tags || [],
  care:     p.returnPolicy || 'Please refer to product description.',
  tags:     p.tags || [],
  reviews:  p.reviews || [],
});

function getCategoryEmoji(category) {
  const map = {
    'smartphones':        '📱',
    'laptops':            '💻',
    'tablets':            '📱',
    'mobile-accessories': '🔌',
    'fragrances':         '🌸',
    'skincare':           '✨',
    'beauty':             '💄',
    'mens-shirts':        '👔',
    'mens-shoes':         '👞',
    'mens-watches':       '⌚',
    'womens-dresses':     '👗',
    'womens-shoes':       '👠',
    'womens-watches':     '⌚',
    'womens-bags':        '👜',
    'womens-jewellery':   '💍',
    'sunglasses':         '🕶️',
    'furniture':          '🛋️',
    'home-decoration':    '🏺',
    'kitchen-accessories':'🍳',
    'groceries':          '🛒',
    'sports-accessories': '⚽',
    'vehicle':            '🚗',
    'motorcycle':         '🏍️',
  };
  return map[category] || '📦';
}

function getSizes(category) {
  if (['mens-shirts','womens-dresses','tops'].some(c => category?.includes(c))) {
    return ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  }
  if (['mens-shoes','womens-shoes'].some(c => category?.includes(c))) {
    return ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'];
  }
  if (category?.includes('watches')) {
    return ['One Size'];
  }
  return ['One Size'];
}
