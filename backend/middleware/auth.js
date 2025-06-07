const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

module.exports = async (req, res, next) => {
  // Get token from the Authorization header
  const authHeader = req.headers['authorization'];
  
  // Check if authorization header exists
  if (!authHeader) {
    return res.status(403).json({ message: 'Access token missing' });
  }
  
  try {
    // Format should be "Bearer [token]"
    const token = authHeader.split(' ')[1];
    
    if (!token) {
      return res.status(403).json({ message: 'Token format invalid' });
    }
    
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Find the user by id
    const user = await User.findByPk(decoded.id);
    
    // If no user found with the ID in the token
    if (!user) {
      return res.status(404).json({ message: 'User associated with token not found' });
    }
    
    // Add user info to request object
    req.user = {
      id: user.id,
      email: user.email,
      username: user.username,
      role: user.role
    };
    
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Token expired' });
    }
    
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ message: 'Invalid token' });
    }
    
    res.status(500).json({ message: 'Authentication error', error: error.message });
  }
};
