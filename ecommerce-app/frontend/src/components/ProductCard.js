import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product, onAddToCart }) => {
  const [quantity, setQuantity] = React.useState(1);

  const handleAddToCart = () => {
    onAddToCart(product.id, quantity);
    setQuantity(1);
  };

  // Emoji mapping for products
  const emojiMap = {
    'Laptop': '💻',
    'Phone': '📱',
    'Tablet': '📱',
    'Headphones': '🎧',
    'Camera': '📷',
    'Watch': '⌚',
    'Speaker': '🔊',
    'Monitor': '🖥️',
    'Keyboard': '⌨️',
    'Mouse': '🖱️'
  };

  const emoji = Object.keys(emojiMap).find(key => product.name.includes(key)) ? 
    emojiMap[Object.keys(emojiMap).find(key => product.name.includes(key))] : '📦';

  return (
    <div className="product-card">
      {product.image_url ? (
        <img src={product.image_url} alt={product.name} className="product-image" />
      ) : (
        <div className="product-emoji">{emoji}</div>
      )}
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-meta">
          <div className="product-footer">
            <span className="product-price">${product.price.toFixed(2)}</span>
            <span className={`product-stock ${product.stock > 5 ? 'in-stock' : product.stock > 0 ? 'low-stock' : 'out-stock'}`}>
              {product.stock > 0 ? `Stock: ${product.stock}` : 'Out of Stock'}
            </span>
          </div>
        </div>
        <div className="product-actions">
          <input
            type="number"
            min="1"
            max={product.stock}
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
            className="quantity-input"
            disabled={product.stock === 0}
          />
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="add-to-cart-btn"
          >
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
