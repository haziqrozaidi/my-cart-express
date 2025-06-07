// Updated createProduct function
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
      images,
      userId: req.user.id // Associate product with authenticated user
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
