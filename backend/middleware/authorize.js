/**
 * Role-based authorization middleware
 * Grants access based on user role (e.g., admin-only routes)
 * 
 * @param {Array} roles - Array of allowed roles
 * @returns {Function} Express middleware function
 */
module.exports = (roles = []) => {
  return (req, res, next) => {
    // Make sure roles parameter is always an array
    if (typeof roles === 'string') {
      roles = [roles];
    }

    // Check if user exists and has a role that's included in the allowed roles
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: You do not have permission to access this resource'
      });
    }

    // User has required role, proceed to the next middleware
    next();
  };
};
