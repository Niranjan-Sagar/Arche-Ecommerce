// src/context/CartContext.jsx
import { createContext, useContext, useReducer, useEffect } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { COUPON_CODES, FREE_SHIPPING_THRESHOLD } from '@/data/products';
import { formatPrice } from '@/utils/helpers';

const CartContext = createContext(null);

const SHIPPING_RATE = 99; // dollars

function cartReducer(state, action) {
  switch (action.type) {
    case 'HYDRATE':
      return action.payload;

    case 'ADD_ITEM': {
      const { product, size, qty = 1 } = action.payload;
      const key = `${product.id}__${size}`;
      const existing = state.items.find((i) => i.key === key);
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.key === key ? { ...i, qty: i.qty + qty } : i
          ),
        };
      }
      return {
        ...state,
        items: [
          ...state.items,
          { key, product, size, qty },
        ],
      };
    }

    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter((i) => i.key !== action.payload) };

    case 'UPDATE_QTY':
      return {
        ...state,
        items: state.items.map((i) =>
          i.key === action.payload.key
            ? { ...i, qty: Math.max(1, action.payload.qty) }
            : i
        ),
      };

    case 'APPLY_COUPON': {
      const code = action.payload.toUpperCase();
      const rate = COUPON_CODES[code];
      if (!rate) return { ...state, couponError: 'Invalid or expired code.' };
      return { ...state, coupon: code, discountRate: rate, couponError: null };
    }

    case 'REMOVE_COUPON':
      return { ...state, coupon: null, discountRate: 0, couponError: null };

    case 'CLEAR_COUPON_ERROR':
      return { ...state, couponError: null };

    case 'CLEAR_CART':
      return initialState;

    default:
      return state;
  }
}

const initialState = {
  items: [],
  coupon: null,
  discountRate: 0,
  couponError: null,
};

export function CartProvider({ children }) {
  const [saved, setSaved] = useLocalStorage('arche_cart', initialState);
  const [state, dispatch] = useReducer(cartReducer, saved);

  // Persist to localStorage on every change
  useEffect(() => {
    setSaved(state);
  }, [state]);

  // Derived values
  const itemCount    = state.items.reduce((s, i) => s + i.qty, 0);
  const subtotal     = state.items.reduce((s, i) => s + i.product.price * i.qty, 0);
  const discount     = Math.round(subtotal * state.discountRate);
  const shipping     = subtotal > 0 && subtotal < FREE_SHIPPING_THRESHOLD ? SHIPPING_RATE : 0;
  const total        = subtotal - discount + shipping;
  const freeShipLeft = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <CartContext.Provider
      value={{
        ...state,
        dispatch,
        itemCount,
        subtotal,
        discount,
        shipping,
        total,
        freeShipLeft,
        // Convenience action creators
        addItem:      (product, size, qty) => dispatch({ type: 'ADD_ITEM', payload: { product, size, qty } }),
        removeItem:   (key) => dispatch({ type: 'REMOVE_ITEM', payload: key }),
        updateQty:    (key, qty) => dispatch({ type: 'UPDATE_QTY', payload: { key, qty } }),
        applyCoupon:  (code) => dispatch({ type: 'APPLY_COUPON', payload: code }),
        removeCoupon: () => dispatch({ type: 'REMOVE_COUPON' }),
        clearCart:    () => dispatch({ type: 'CLEAR_CART' }),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be inside CartProvider');
  return ctx;
};
