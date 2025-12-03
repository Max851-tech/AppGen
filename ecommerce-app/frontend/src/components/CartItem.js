import React from 'react';
import './CartItem.css';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  // Composant représentant une ligne du panier
  // Props:
  // - item: objet { product_id, name, description, price, quantity, image_url }
  // - onUpdateQuantity(productId, qty): met à jour la quantité
  // - onRemove(productId): supprime l'item
  return (
    <div className="cart-item">
      <img src={item.image_url} alt={item.name} className="cart-item-image" />
      <div className="cart-item-info">
        <h4 className="cart-item-name">{item.name}</h4>
        <p className="cart-item-description">{item.description}</p>
        <span className="cart-item-price">${item.price.toFixed(2)}</span>
      </div>
      <div className="cart-item-actions">
        <input
          type="number"
          min="1"
          value={item.quantity}
          onChange={(e) => onUpdateQuantity(item.product_id, Math.max(1, parseInt(e.target.value) || 1))}
          className="quantity-input"
        />
        <button onClick={() => onRemove(item.product_id)} className="remove-btn">
          Remove
        </button>
      </div>
      <div className="cart-item-total">
        ${(item.price * item.quantity).toFixed(2)}
      </div>
    </div>
  );
};

export default CartItem;
