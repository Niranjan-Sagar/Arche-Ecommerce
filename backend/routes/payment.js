// backend/routes/payment.js
import express         from 'express';
import Stripe          from 'stripe';
import Order           from '../models/Order.js';
import { protect }     from '../middleware/auth.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = express.Router();
const getStripe = () => new Stripe(process.env.STRIPE_SECRET_KEY);
// POST /api/payment/create-intent
router.post('/create-intent', protect, asyncHandler(async (req, res) => {
  const { amount, currency = 'usd', orderId } = req.body;

  if (!amount || amount <= 0) {
    return res.status(400).json({ error: 'Invalid amount' });
  }

  const paymentIntent = await getStripe().paymentIntents.create({
    amount: Math.round(amount * 100), // Convert to cents
    currency,
    metadata: {
      userId:  req.user._id.toString(),
      orderId: orderId || '',
    },
    automatic_payment_methods: { enabled: true },
  });

  res.json({
    clientSecret: paymentIntent.client_secret,
    paymentIntentId: paymentIntent.id,
  });
}));

// POST /api/payment/validate-coupon
router.post('/validate-coupon', asyncHandler(async (req, res) => {
  const { code } = req.body;
  const VALID_COUPONS = {
    ARCHE20:  { discount: 0.20, type: 'percentage', description: '20% off' },
    FIRST10:  { discount: 0.10, type: 'percentage', description: '10% off your first order' },
    VIP30:    { discount: 0.30, type: 'percentage', description: '30% off — VIP exclusive' },
    SHIP0:    { discount: 0,    type: 'shipping',   description: 'Free shipping' },
  };

  const coupon = VALID_COUPONS[code?.toUpperCase()];
  if (!coupon) return res.status(404).json({ valid: false, error: 'Invalid or expired code' });

  res.json({ valid: true, code: code.toUpperCase(), ...coupon });
}));

// POST /api/payment/webhook — called by Stripe after payment completes
router.post('/webhook', asyncHandler(async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = getStripe().webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error('Webhook signature failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  switch (event.type) {
    case 'payment_intent.succeeded': {
      const pi = event.data.object;
      // Mark order as paid
      if (pi.metadata.orderId) {
        await Order.findByIdAndUpdate(pi.metadata.orderId, {
          isPaid: true,
          paidAt: new Date(),
          paymentResult: {
            id: pi.id,
            status: pi.status,
            email: pi.receipt_email,
          },
        });
        console.log(`✅ Order ${pi.metadata.orderId} marked as paid`);
        // TODO: send confirmation email via SendGrid
      }
      break;
    }
    case 'payment_intent.payment_failed': {
      const pi = event.data.object;
      console.log(`❌ Payment failed for intent ${pi.id}`);
      break;
    }
  }

  res.json({ received: true });
}));

export default router;
