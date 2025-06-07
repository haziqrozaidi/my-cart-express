const Product = require('../models/product.model');

// Get all products
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (error) {
    res.status(500).json({ 
      message: 'Error fetching products', 
      error: error.message 
    });
  }
};

// Get a single product by ID
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    res.json(product);
  } catch (error) {
    res.status(500).json({ 
      message: 'Error fetching product', 
      error: error.message 
    });
  }
};

// Create a new product (Protected route - requires authentication)
exports.createProduct = async (req, res) => {
  try {
    const { title, description, price, stock, category, thumbnail, images } = req.body;
    
    const product = await Product.create({
      title,
      description,
      price,
      stock,
      category,
      thumbnail,
      images
    });
    
    res.status(201).json({
      message: 'Product created successfully',
      product
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Error creating product', 
      error: error.message 
    });
  }
};

// Update a product (Protected route - requires authentication)
exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, price, stock, category, thumbnail, images } = req.body;
    
    const product = await Product.findByPk(id);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    // Update product fields
    await product.update({
      title,
      description,
      price,
      stock,
      category,
      thumbnail,
      images
    });
    
    res.json({
      message: 'Product updated successfully',
      product
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Error updating product', 
      error: error.message 
    });
  }
};

// Delete a product (Protected route - requires authentication)
exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    
    const product = await Product.findByPk(id);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    await product.destroy();
    
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ 
      message: 'Error deleting product', 
      error: error.message 
    });
  }
};
