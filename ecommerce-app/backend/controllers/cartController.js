const CartItem = require('../models/CartItem');
const Product = require('../models/Product');

// Controller panier : actions exposées aux routes pour gérer le panier

// Récupère le contenu du panier pour une session donnée et calcule le total
exports.getCart = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const items = await CartItem.getBySessionId(sessionId);
    
    let total = 0;
    items.forEach(item => {
      total += item.price * item.quantity;
    });
    
    res.json({ items, total });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Ajoute un article au panier (ou incrémente la quantité si déjà présent)
// Body attendu: { productId, quantity }
exports.addToCart = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const { productId, quantity } = req.body;
    
    // Validation des données
    if (!productId || !quantity || quantity <= 0) {
      return res.status(400).json({ error: 'Invalid product or quantity' });
    }
    
    const product = await Product.getById(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    // Vérifie le stock avant d'ajouter
    if (product.stock < quantity) {
      return res.status(400).json({ error: 'Insufficient stock' });
    }
    
    const item = await CartItem.addItem(sessionId, productId, quantity, product.price);
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Supprime un article du panier (par productId)
exports.removeFromCart = async (req, res) => {
  try {
    const { sessionId, productId } = req.params;
    const result = await CartItem.removeItem(sessionId, productId);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Met à jour la quantité d'un article (remplace la quantité ou supprime si 0)
// Body: { quantity }
exports.updateCartItem = async (req, res) => {
  try {
    const { sessionId, productId } = req.params;
    const { quantity } = req.body;
    
    if (quantity !== undefined && quantity < 0) {
      return res.status(400).json({ error: 'Invalid quantity' });
    }
    
    const result = await CartItem.updateQuantity(sessionId, productId, quantity);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Vider complètement le panier pour une session
exports.clearCart = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const result = await CartItem.clearCart(sessionId);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
