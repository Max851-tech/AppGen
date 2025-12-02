const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// Get all products
router.get('/', productController.getAll);

// Get product by id
router.get('/:id', productController.getById);

// Create new product
router.post('/', productController.create);

module.exports = router;
