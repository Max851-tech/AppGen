const Order = require('../models/Order');
const CartItem = require('../models/CartItem');
const Product = require('../models/Product');

// Controller paiement / commandes
// Note : paiement simulé — remplacer par une intégration Stripe/PayPal en prod

// Traite un paiement : crée une commande, met à jour le stock, vide le panier
// Body attendu: { sessionId, amount, items }
exports.processPayment = async (req, res) => {
  try {
    const { sessionId, amount, items } = req.body;
    
    if (!sessionId || !amount || !items || items.length === 0) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    // Simulation d'un identifiant de paiement
    const paymentId = `pay_${Date.now()}`;
    
    // Crée l'ordre en base (Order.create insère order + order_items)
    const order = await Order.create(sessionId, amount, items);
    
    // Décrémente le stock pour chaque produit
    for (const item of items) {
      await Product.updateStock(item.product_id, item.quantity);
    }
    
    // Vide le panier associé à la session
    await CartItem.clearCart(sessionId);
    
    // Réponse : identifiants et statut
    res.json({
      success: true,
      orderId: order.id,
      paymentId,
      amount,
      status: 'completed'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Récupère le statut d'un paiement (simulation)
exports.getPaymentStatus = async (req, res) => {
  try {
    const { paymentId } = req.params;
    
    // Simulation : toujours 'completed' dans cette application de démonstration
    res.json({
      paymentId,
      status: 'completed',
      message: 'Payment processed successfully'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
