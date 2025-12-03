import { useState, useCallback, useEffect } from 'react';
import { cartService } from '../api';

export const useCart = (sessionId) => {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCart = useCallback(async () => {
    if (!sessionId) return;
    
    try {
      setLoading(true);
      const response = await cartService.getCart(sessionId);
      setItems(response.data.items);
      setTotal(response.data.total);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [sessionId]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = useCallback(async (productId, quantity = 1) => {
    try {
      setLoading(true);
      await cartService.addToCart(sessionId, productId, quantity);
      await fetchCart();
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [sessionId, fetchCart]);

  const removeFromCart = useCallback(async (productId) => {
    try {
      setLoading(true);
      await cartService.removeFromCart(sessionId, productId);
      await fetchCart();
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [sessionId, fetchCart]);

  const updateQuantity = useCallback(async (productId, quantity) => {
    try {
      setLoading(true);
      await cartService.updateQuantity(sessionId, productId, quantity);
      await fetchCart();
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [sessionId, fetchCart]);

  const clearCart = useCallback(async () => {
    try {
      setLoading(true);
      await cartService.clearCart(sessionId);
      await fetchCart();
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [sessionId, fetchCart]);

  return {
    items,
    total,
    loading,
    error,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    fetchCart
  };
};

// Hook `useCart` : encapsule la logique du panier côté client
// - fetchCart(): récupère le panier depuis le backend
// - addToCart/removeFromCart/updateQuantity/clearCart: actions côté client qui appellent l'API
// Retourne également `total` et `loading`/`error` pour l'UI
