// backend/models/Product.js
import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  user:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name:    { type: String, required: true },
  rating:  { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true, maxlength: 1000 },
}, { timestamps: true });

const productSchema = new mongoose.Schema({
  name:          { type: String, required: true, trim: true },
  slug:          { type: String, required: true, unique: true },
  category:      { type: String, required: true },
  subcategory:   { type: String },
  price:         { type: Number, required: true, min: 0 },
  comparePrice:  { type: Number, default: null },
  description:   { type: String, required: true },
  specs:         { type: Map, of: String },
  features:      [String],
  care:          String,
  images:        [String],
  badge:         String,
  tags:          [String],
  sizes:         { type: [String], default: ['One Size'] },
  inStock:       { type: Boolean, default: true },
  stockCount:    { type: Number, default: 100 },
  featured:      { type: Boolean, default: false },
  reviews:       [reviewSchema],
  // Computed
  rating:        { type: Number, default: 0 },
  reviewCount:   { type: Number, default: 0 },
}, { timestamps: true });

// Auto-update rating on review save
productSchema.methods.updateRating = function () {
  if (this.reviews.length === 0) { this.rating = 0; this.reviewCount = 0; return; }
  const sum = this.reviews.reduce((s, r) => s + r.rating, 0);
  this.rating = +(sum / this.reviews.length).toFixed(1);
  this.reviewCount = this.reviews.length;
};

// Indexes
productSchema.index({ slug: 1 });
productSchema.index({ category: 1 });
productSchema.index({ price: 1 });
productSchema.index({ name: 'text', description: 'text', tags: 'text' });

export default mongoose.model('Product', productSchema);
