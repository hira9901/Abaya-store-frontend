import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { shippingFor } from '../utils.js';

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('maison-cart')) || [];
    } catch {
      return [];
    }
  });
  const [toast, setToast] = useState('');

  useEffect(() => {
    localStorage.setItem('maison-cart', JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const add = useCallback((item) => {
    const key = `${item.productId}-${item.size}-${item.color?.name}`;
    setItems((prev) => {
      const found = prev.find((i) => i.key === key);
      if (found) return prev.map((i) => (i.key === key ? { ...i, qty: Math.min(10, i.qty + item.qty) } : i));
      return [...prev, { ...item, key }];
    });
    setToast(`${item.name} added to your bag`);
  }, []);

  const remove = (key) => setItems((p) => p.filter((i) => i.key !== key));
  const setQty = (key, qty) =>
    setItems((p) => p.map((i) => (i.key === key ? { ...i, qty: Math.max(1, Math.min(10, qty)) } : i)));
  const clear = () => setItems([]);

  const count = items.reduce((s, i) => s + i.qty, 0);
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = shippingFor(subtotal);

  return (
    <CartContext.Provider value={{ items, add, remove, setQty, clear, count, subtotal, shipping, total: subtotal + shipping }}>
      {children}
      <div className={`toast ${toast ? 'show' : ''}`}>{toast}</div>
    </CartContext.Provider>
  );
}
