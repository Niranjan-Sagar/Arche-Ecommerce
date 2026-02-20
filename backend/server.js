// backend/server.js
import dotenv        from 'dotenv';
dotenv.config();
import express       from 'express';
import cors          from 'cors';
import helmet        from 'helmet';
import morgan        from 'morgan';
import mongoose      from 'mongoose';

import productsRouter  from './routes/products.js';
import authRouter      from './routes/auth.js';
import ordersRouter    from './routes/orders.js';
import paymentRouter   from './routes/payment.js';
import { errorHandler } from './middleware/errorHandler.js';



const app = express();

// ─── MIDDLEWARE ───────────────────────────────────────────────
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173', credentials: true }));
app.use(helmet());
app.use(morgan('dev'));

// Stripe webhook needs raw body BEFORE express.json()
app.use('/api/payment/webhook', express.raw({ type: 'application/json' }));
app.use(express.json({ limit: '10mb' }));

// ─── ROUTES ───────────────────────────────────────────────────
app.use('/api/products', productsRouter);
app.use('/api/auth',     authRouter);
app.use('/api/orders',   ordersRouter);
app.use('/api/payment',  paymentRouter);

app.get('/api/health', (_, res) => res.json({ status: 'ok', timestamp: new Date() }));

// ─── ERROR HANDLER ────────────────────────────────────────────
app.use(errorHandler);

// ─── DATABASE ─────────────────────────────────────────────────
const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      dbName: 'arche',
    });
    console.log('✅ MongoDB connected');

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`🚀 API server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('❌ Failed to connect to MongoDB:', err.message);
    process.exit(1);
  }
};

startServer();
