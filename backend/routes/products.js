// backend/routes/products.js
import express  from 'express';
import Product  from '../models/Product.js';
import { protect, admin } from '../middleware/auth.js';
import { asyncHandler }   from '../middleware/errorHandler.js';

const router = express.Router();

// GET /api/products — get all with filters
router.get('/', asyncHandler(async (req, res) => {
  const {
    category, search, sortBy = 'createdAt',
    order = 'desc', limit = 60, skip = 0,
    minPrice, maxPrice, inStock,
  } = req.query;

  const filter = {};
  if (category && category !== 'All') filter.category = category;
  if (inStock === 'true') filter.inStock = true;
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }
  if (search) filter.$text = { $search: search };

  const sortObj = { [sortBy]: order === 'desc' ? -1 : 1 };

  const [products, total] = await Promise.all([
    Product.find(filter).sort(sortObj).limit(Number(limit)).skip(Number(skip)),
    Product.countDocuments(filter),
  ]);

  res.json({ products, total, skip: Number(skip), limit: Number(limit) });
}));

// GET /api/products/featured
router.get('/featured', asyncHandler(async (req, res) => {
  const products = await Product.find({ featured: true }).limit(8);
  res.json({ products });
}));

// GET /api/products/categories
router.get('/categories', asyncHandler(async (req, res) => {
  const categories = await Product.distinct('category');
  res.json(['All', ...categories]);
}));

// GET /api/products/search
router.get('/search', asyncHandler(async (req, res) => {
  const { q } = req.query;
  if (!q) return res.json({ products: [] });

  const products = await Product.find({
    $or: [
      { name:        { $regex: q, $options: 'i' } },
      { description: { $regex: q, $options: 'i' } },
      { category:    { $regex: q, $options: 'i' } },
      { tags:        { $in: [new RegExp(q, 'i')] } },
    ],
  }).limit(10);

  res.json({ products, total: products.length });
}));

// GET /api/products/:id
router.get('/:id', asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
}));

// POST /api/products/:id/reviews
router.post('/:id/reviews', protect, asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });

  const alreadyReviewed = product.reviews.find(
    r => r.user.toString() === req.user._id.toString()
  );
  if (alreadyReviewed)
    return res.status(400).json({ error: 'You already reviewed this product' });

  product.reviews.push({
    user:    req.user._id,
    name:    req.user.name,
    rating:  Number(rating),
    comment,
  });

  product.updateRating();
  await product.save();
  res.status(201).json({ message: 'Review added' });
}));

// POST /api/products — admin create
router.post('/', protect, admin, asyncHandler(async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json(product);
}));

// PUT /api/products/:id — admin update
router.put('/:id', protect, admin, asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
}));

// DELETE /api/products/:id — admin delete
router.delete('/:id', protect, admin, asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json({ message: 'Product deleted' });
}));

export default router;
