const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');

// Process payment
router.post('/process', paymentController.processPayment);

// Get payment status
router.get('/:paymentId', paymentController.getPaymentStatus);

module.exports = router;
