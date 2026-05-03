import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { cartApi } from '../lib/api';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { isAuth } = useAuth();
  const [cart,    setCart]    = useState(null);   // full cart object from API
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');

  const fetchCart = useCallback(async () => {
    if (!isAuth) { setCart(null); return; }
    setLoading(true);
    try {
      const res = await cartApi.get();
      setCart(res.data ?? res);
    } catch (err) {
      setError(err.message);
    } finally { setLoading(false); }
  }, [isAuth]);

  useEffect(() => { fetchCart(); }, [fetchCart]);

  const addItem = useCallback(async (productId, quantity = 1) => {
    if (!isAuth) return { ok: false, error: 'Please log in to add items' };
    try {
      const res = await cartApi.addItem(productId, quantity);
      setCart(res.data ?? res);
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  }, [isAuth]);

  const updateItem = useCallback(async (itemId, quantity) => {
    try {
      const res = await cartApi.updateItem(itemId, quantity);
      setCart(res.data ?? res);
    } catch (err) { setError(err.message); }
  }, []);

  const removeItem = useCallback(async (itemId) => {
    try {
      const res = await cartApi.removeItem(itemId);
      setCart(res.data ?? res);
    } catch (err) { setError(err.message); }
  }, []);

  const clearCart = useCallback(async () => {
    try {
      await cartApi.clear();
      setCart(prev => prev ? { ...prev, items: [], totalItems: 0, totalPrice: 0 } : null);
    } catch (err) { setError(err.message); }
  }, []);

  const itemCount = cart?.totalItems ?? 0;
  const totalPrice = cart?.totalPrice ?? 0;
  const items = cart?.items ?? [];

  return (
    <CartContext.Provider value={{
      cart, items, itemCount, totalPrice,
      loading, error, fetchCart,
      addItem, updateItem, removeItem, clearCart,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be inside CartProvider');
  return ctx;
};
