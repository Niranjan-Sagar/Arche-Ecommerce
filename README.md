# ARCHE — Luxury Ecommerce

A production-grade, full-stack ecommerce store. Built to look and feel like real human-crafted software.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS |
| State | React Context + useReducer + localStorage |
| Routing | React Router v6 |
| Backend | Node.js, Express |
| Database | MongoDB + Mongoose |
| Payments | Stripe (PaymentIntents + Webhooks) |
| Auth | JWT (jsonwebtoken + bcrypt) |
| Animation | CSS Keyframes + custom hooks |
| Icons | Lucide React |
| Notifications | react-hot-toast |

---

## Project Structure

```
luxe/
├── src/
│   ├── components/
│   │   ├── layout/         Navbar
│   │   ├── home/           Hero
│   │   ├── shop/           ProductCard, QuickView
│   │   ├── cart/           CartDrawer, WishlistDrawer
│   │   └── common/         Cursor, SearchModal
│   ├── context/            CartContext, WishlistContext, UIContext
│   ├── hooks/              useScrollReveal, useLocalStorage
│   ├── pages/              Home, Shop, NotFound
│   ├── services/           api.js (Axios + interceptors)
│   ├── data/               products.js (mock data)
│   ├── utils/              helpers.js
│   └── styles/             globals.css, animations.css
├── backend/
│   ├── models/             Product, User, Order (Mongoose)
│   ├── routes/             products, auth, orders, payment
│   ├── middleware/         auth (JWT), errorHandler
│   └── server.js
├── .env.example
├── tailwind.config.js
└── vite.config.js
```

---

## Quick Start

### 1. Install dependencies

```bash
# Frontend
npm install

# Backend
cd backend
npm install
```

### 2. Set up environment variables

```bash
# Copy examples
cp .env.example .env
cp backend/.env.example backend/.env

# Fill in your actual values (MongoDB URI, Stripe keys, etc.)
```

### 3. Run development servers

```bash
# Terminal 1 — Frontend (http://localhost:5173)
npm run dev

# Terminal 2 — Backend (http://localhost:5000)
cd backend
npm run dev
```

---

## Features

- ✅ Product grid with category filters, price range, sort
- ✅ Quick view modal — sizes, specs, care, reviews
- ✅ Persistent cart (localStorage) with qty controls
- ✅ Coupon code system (try `ARCHE20`, `FIRST10`, `VIP30`)
- ✅ Wishlist with move-to-cart
- ✅ Live search with trending terms
- ✅ Custom CSS cursor with ring trailing
- ✅ Scroll-triggered reveal animations
- ✅ Particle canvas in hero
- ✅ Free shipping progress bar
- ✅ Stripe PaymentIntents
- ✅ Stripe webhook for order fulfillment
- ✅ JWT authentication (login/register/refresh)
- ✅ Mobile responsive + hamburger menu
- ✅ Toaster notifications (react-hot-toast)

---

## Stripe Integration

1. Create account at [stripe.com](https://stripe.com)
2. Get your test keys from the Stripe dashboard
3. Add to `.env`:
   ```
   STRIPE_SECRET_KEY=sk_test_...
   VITE_STRIPE_PUBLIC_KEY=pk_test_...
   ```
4. For webhooks locally, install Stripe CLI:
   ```bash
   stripe listen --forward-to localhost:5000/api/payment/webhook
   # Copy the webhook secret to STRIPE_WEBHOOK_SECRET
   ```
5. Test card: `4242 4242 4242 4242`, any future date, any CVC

---

## Deployment

### Frontend → Vercel
```bash
npm run build
# Push to GitHub → import in vercel.com
# Set env vars in Vercel dashboard
```

### Backend → Railway / Render
```bash
# Connect GitHub repo in railway.app
# Set environment variables in their dashboard
# Railway auto-detects Node and runs npm start
```

### Full Docker
```bash
docker-compose up -d --build
```

---

## Coupon Codes (Demo)

| Code | Discount |
|---|---|
| `ARCHE20` | 20% off |
| `FIRST10` | 10% off |
| `VIP30`   | 30% off |

---

## Design System

| Token | Value |
|---|---|
| `--ink` | `#0d0d0d` — primary background |
| `--cream` | `#f2ece0` — primary text |
| `--gold` | `#c8a951` — accent |
| `--rust` | `#b84f2e` — danger / sale |
| `--sage` | `#5d7050` — success |
| Font Display | Cormorant Garamond |
| Font Body | Syne |

---

*Built with intention. Not assembled.*
