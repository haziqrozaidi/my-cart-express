const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');
const auth = require('../middleware/auth');

// Public routes - no authentication required
router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);

// Protected routes - authentication required
router.post('/', auth, productController.createProduct);
router.put('/:id', auth, productController.updateProduct);
router.delete('/:id', auth, productController.deleteProduct);

module.exports = router;
