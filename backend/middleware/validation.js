const { body, validationResult } = require('express-validator');

/**
 * Validates request data based on provided rules
 * @returns {Array} Express middleware array for validation
 */
exports.validateUser = () => {
  return [
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 8 }),
    this.validate
  ];
};

/**
 * Validates comment data
 * @returns {Array} Express middleware array for validation
 */
exports.validateComment = () => {
  return [
    body('comment').trim().notEmpty().escape(),
    body('postId').isMongoId(),
    this.validate
  ];
};

/**
 * Handles validation errors
 */
exports.validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};
