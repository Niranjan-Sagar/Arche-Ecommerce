// backend/models/Order.js
import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  name:      { type: String,  required: true },
  qty:       { type: Number,  required: true },
  image:     { type: String,  required: true },
  price:     { type: Number,  required: true },
  size:      { type: String,  default: 'One Size' },
  productId: { type: String,  required: true },
});

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  guestEmail: { type: String },

  items:         [orderItemSchema],
  shippingAddress: {
    name:    String,
    line1:   String,
    line2:   String,
    city:    String,
    state:   String,
    zip:     String,
    country: String,
  },

  subtotal:        { type: Number, required: true },
  shippingPrice:   { type: Number, default: 0 },
  discount:        { type: Number, default: 0 },
  couponCode:      { type: String, default: '' },
  total:           { type: Number, required: true },

  paymentMethod:   { type: String, default: 'stripe' },
  paymentIntentId: { type: String },
  paymentResult: {
    id:     String,
    status: String,
    email:  String,
  },

  isPaid:    { type: Boolean, default: false },
  paidAt:    { type: Date },
  isShipped: { type: Boolean, default: false },
  shippedAt: { type: Date },
  isDelivered:  { type: Boolean, default: false },
  deliveredAt:  { type: Date },

  status: {
    type: String,
    enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
    default: 'pending',
  },
  trackingNumber: { type: String },
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);
