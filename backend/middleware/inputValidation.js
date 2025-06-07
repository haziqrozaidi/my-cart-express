const { check, validationResult } = require('express-validator');

/**
 * Validate order creation inputs
 */
exports.validateOrder = [
  check('productId').isInt().withMessage('Invalid product ID'),
  check('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

/**
 * Validate product creation inputs
 */
exports.validateProduct = [
  check('name').trim().notEmpty().withMessage('Product name is required'),
  check('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];
