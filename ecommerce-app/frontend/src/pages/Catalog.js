import React from 'react';
import { useProducts } from '../hooks/useProducts';
import { useCart } from '../hooks/useCart';
import ProductCard from '../components/ProductCard';
import './Catalog.css';

// Page Catalog : affiche la liste des produits et permet d'ajouter au panier
const Catalog = ({ sessionId, onCartUpdate }) => {
  const { products, loading, error } = useProducts();
  const { addToCart } = useCart(sessionId);

  // Wrapper pour ajouter un produit puis notifier le parent (mise à jour badge)
  const handleAddToCart = async (productId, quantity) => {
    try {
      await addToCart(productId, quantity);
      onCartUpdate();
    } catch (err) {
      console.error('Error adding to cart:', err);
    }
  };

  // États de chargement / erreur / vide
  if (loading) {
    return (
      <div className="catalog-loading">
        <div className="spinner"></div>
        <p>Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="catalog-error">
        <p>⚠️ Error loading products: {error}</p>
        <p className="error-hint">Make sure the backend server is running on port 5000</p>
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="catalog-empty">
        <p>📦 No products available</p>
      </div>
    );
  }

  return (
    <div className="catalog">
      <div className="catalog-header">
        <h1>🛍️ Product Catalog</h1>
        <p className="catalog-subtitle">{products.length} products available</p>
      </div>
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>
    </div>
  );
};

export default Catalog;
