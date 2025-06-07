const escapeHtml = require('escape-html');

/**
 * Sanitizes user input to prevent XSS attacks
 * @param {string} input - The user input to sanitize
 * @returns {string} - Sanitized input safe for rendering
 */
exports.sanitizeInput = (input) => {
  return escapeHtml(input);
};

/**
 * Middleware to sanitize request body fields
 * @param {Array} fields - Array of field names to sanitize
 */
exports.sanitizeBody = (fields) => {
  return (req, res, next) => {
    fields.forEach(field => {
      if (req.body[field] && typeof req.body[field] === 'string') {
        req.body[field] = escapeHtml(req.body[field]);
      }
    });
    next();
  };
};
