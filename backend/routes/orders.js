// backend/routes/orders.js
import express from 'express';
import Order   from '../models/Order.js';
import { protect, admin } from '../middleware/auth.js';
import { asyncHandler }   from '../middleware/errorHandler.js';

const router = express.Router();

// POST /api/orders — create order
router.post('/', asyncHandler(async (req, res) => {
  const {
    items, shippingAddress, subtotal,
    shippingPrice, discount, couponCode, total,
    paymentIntentId, guestEmail,
  } = req.body;

  if (!items?.length)
    return res.status(400).json({ error: 'No order items' });

  const order = await Order.create({
    user:            req.user?._id || null,
    guestEmail:      guestEmail || null,
    items,
    shippingAddress,
    subtotal,
    shippingPrice,
    discount,
    couponCode,
    total,
    paymentIntentId,
  });

  res.status(201).json(order);
}));

// GET /api/orders/me — logged in user's orders
router.get('/me', protect, asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
}));

// GET /api/orders/:id — single order
router.get('/:id', asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email');
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json(order);
}));

// PUT /api/orders/:id/pay — mark as paid
router.put('/:id/pay', protect, asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found' });

  order.isPaid  = true;
  order.paidAt  = Date.now();
  order.status  = 'processing';
  order.paymentResult = {
    id:     req.body.id,
    status: req.body.status,
    email:  req.body.payer?.email_address,
  };

  const updated = await order.save();
  res.json(updated);
}));

// GET /api/orders — admin: all orders
router.get('/', protect, admin, asyncHandler(async (req, res) => {
  const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
  res.json(orders);
}));

// PUT /api/orders/:id/ship — admin: mark shipped
router.put('/:id/ship', protect, admin, asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found' });

  order.isShipped    = true;
  order.shippedAt    = Date.now();
  order.status       = 'shipped';
  order.trackingNumber = req.body.trackingNumber || '';

  const updated = await order.save();
  res.json(updated);
}));

export default router;
