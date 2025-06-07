const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const { validateProduct } = require('../middleware/inputValidation');

// Public routes
router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);

// Protected routes - Any authenticated user
router.post('/', auth, validateProduct, productController.createProduct);

// Protected routes - Admin only
router.put('/:id', auth, authorize(['admin']), validateProduct, productController.updateProduct);
router.delete('/:id', auth, authorize(['admin']), productController.deleteProduct);

module.exports = router;
