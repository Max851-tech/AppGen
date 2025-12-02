const Order = require('../models/Order');
const CartItem = require('../models/CartItem');
const Product = require('../models/Product');

exports.processPayment = async (req, res) => {
  try {
    const { sessionId, amount, items } = req.body;
    
    if (!sessionId || !amount || !items || items.length === 0) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    // Simulate payment processing (in real app, integrate Stripe here)
    const paymentId = `pay_${Date.now()}`;
    
    // Create order
    const order = await Order.create(sessionId, amount, items);
    
    // Update product stock
    for (const item of items) {
      await Product.updateStock(item.product_id, item.quantity);
    }
    
    // Clear cart
    await CartItem.clearCart(sessionId);
    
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

exports.getPaymentStatus = async (req, res) => {
  try {
    const { paymentId } = req.params;
    
    // Simulate payment status check
    res.json({
      paymentId,
      status: 'completed',
      message: 'Payment processed successfully'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
