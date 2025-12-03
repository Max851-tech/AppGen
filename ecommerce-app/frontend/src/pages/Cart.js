import React from 'react';
import { useCart } from '../hooks/useCart';
import { usePayment } from '../hooks/usePayment';
import CartItem from '../components/CartItem';
import './Cart.css';

const CartPage = ({ sessionId, onCheckout }) => {
  const { items, total, loading, removeFromCart, updateQuantity, clearCart } = useCart(sessionId);
  const { processPayment, loading: paymentLoading, success, error, orderId } = usePayment();

  const handleCheckout = async () => {
    if (items.length === 0) return;

    const cartItems = items.map(item => ({
      product_id: item.product_id,
      quantity: item.quantity,
      price: item.price
    }));

    const result = await processPayment(sessionId, total, cartItems);
    if (result) {
      onCheckout();
    }
  };

  if (success) {
    return (
      <div className="cart-page">
        <div className="success-message">
          <h2>Payment Successful!</h2>
          <p>Order ID: {orderId}</p>
          <p>Thank you for your purchase.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      {items.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty</p>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {items.map((item) => (
              <CartItem
                key={item.product_id}
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeFromCart}
              />
            ))}
          </div>

          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="summary-row total-row">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>

            {error && <div className="error-message">{error}</div>}

            <button
              onClick={handleCheckout}
              disabled={paymentLoading || items.length === 0}
              className="checkout-btn"
            >
              {paymentLoading ? 'Processing...' : 'Proceed to Payment'}
            </button>

            <button
              onClick={clearCart}
              disabled={paymentLoading}
              className="clear-cart-btn"
            >
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;

// Page Cart : affiche les items du panier, permet modification de quantités et paiement
// Utilise `useCart` pour les opérations CRUD sur le panier et `usePayment` pour traiter le paiement
