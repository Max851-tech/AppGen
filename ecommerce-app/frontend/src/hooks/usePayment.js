import { useState, useCallback } from 'react';
import { paymentService } from '../api';

export const usePayment = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [orderId, setOrderId] = useState(null);

  const processPayment = useCallback(async (sessionId, amount, items) => {
    try {
      setLoading(true);
      setError(null);
      const response = await paymentService.process(sessionId, amount, items);
      
      if (response.data.success) {
        setSuccess(true);
        setOrderId(response.data.orderId);
        return response.data;
      } else {
        throw new Error('Payment processing failed');
      }
    } catch (err) {
      setError(err.message);
      setSuccess(false);
    } finally {
      setLoading(false);
    }
  }, []);

  const resetPaymentStatus = useCallback(() => {
    setSuccess(false);
    setError(null);
    setOrderId(null);
  }, []);

  return {
    loading,
    error,
    success,
    orderId,
    processPayment,
    resetPaymentStatus
  };
};

// Hook `usePayment` : gère l'appel à l'API de paiement simulé
// - processPayment(sessionId, amount, items) : envoie la requête et stocke orderId/success
// - resetPaymentStatus() : réinitialise l'état
