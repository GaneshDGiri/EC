const Product = require('../models/Product');

// GET ALL PRODUCTS
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Error fetching products", error: error.message });
  }
};

// GET SINGLE PRODUCT
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Error fetching product", error: error.message });
  }
};

// CREATE NEW PRODUCT
exports.createProduct = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "Please upload at least one product image" });
    }

    const imageUrls = req.files.map(file => `/uploads/${file.filename}`);
    const { name, price, category, details, stock, warranty } = req.body;

    const product = new Product({
      name, price, category, details, stock,
      warranty: warranty || "No Warranty Provided",
      images: imageUrls 
    });

    const savedProduct = await product.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(400).json({ message: "Creation failed", error: error.message });
  }
};

// UPDATE EXISTING PRODUCT
exports.updateProduct = async (req, res) => {
  try {
    const { name, price, category, details, stock, warranty } = req.body;
    
    // Fields to update
    let updateData = { name, price, category, details, stock, warranty };

    // If new images were uploaded, replace the old ones
    if (req.files && req.files.length > 0) {
      updateData.images = req.files.map(file => `/uploads/${file.filename}`);
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedProduct) return res.status(404).json({ message: "Product not found" });
    res.json(updatedProduct);
  } catch (error) {
    res.status(400).json({ message: "Update failed", error: error.message });
  }
};

// DELETE PRODUCT
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Delete operation failed", error: error.message });
  }
};