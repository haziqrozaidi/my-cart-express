const User = require('./user.model');
const Product = require('./product.model');

// A user can have many products
User.hasMany(Product, {
  foreignKey: 'userId',
  as: 'products'
});

// A product belongs to one user
Product.belongsTo(User, {
  foreignKey: 'userId',
  as: 'owner'
});

module.exports = { User, Product };
