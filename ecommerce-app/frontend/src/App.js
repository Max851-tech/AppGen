import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Catalog from './pages/Catalog';
import CartPage from './pages/Cart';
import { useCart } from './hooks/useCart';
import './App.css';

// Composant racine de l'application React
// - Gère la session utilisateur via localStorage (sessionId)
// - Monte le Router et fournit les routes Catalog / Cart
// - Affiche un badge avec le nombre d'articles dans le panier

function App() {
  const [sessionId, setSessionId] = useState(() => {
    let id = localStorage.getItem('sessionId');
    if (!id) {
      id = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem('sessionId', id);
    }
    return id;
  });

  const { items: cartItems, fetchCart } = useCart(sessionId);
  const cartItemCount = cartItems.length;

  const handleCheckout = () => {
    // Clear session and reset
    localStorage.removeItem('sessionId');
    setSessionId(`session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`);
    fetchCart();
  };

  return (
    <Router>
      <div className="App">
        <header className="header">
          <div className="header-container">
            <Link to="/" className="header-title">
              <h1>🛒 Ecommerce Store</h1>
            </Link>
            <nav className="nav">
              <Link to="/" className="nav-link">Catalog</Link>
              <Link to="/cart" className="nav-link cart-link">
                Cart {cartItemCount > 0 && <span className="cart-badge">{cartItemCount}</span>}
              </Link>
            </nav>
          </div>
        </header>

        <main className="main">
          <Routes>
            <Route
              path="/"
              element={
                <Catalog
                  sessionId={sessionId}
                  onCartUpdate={fetchCart}
                />
              }
            />
            <Route
              path="/cart"
              element={
                <CartPage
                  sessionId={sessionId}
                  onCheckout={handleCheckout}
                />
              }
            />
          </Routes>
        </main>

        <footer className="footer">
          <p>&copy; 2025 E-commerce App. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
