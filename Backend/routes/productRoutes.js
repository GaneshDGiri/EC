const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload'); 

const { 
  getProducts, 
  getProductById, 
  createProduct, 
  deleteProduct,
  updateProduct
} = require('../controllers/productController');

// Base Route: /api/products
router.route('/')
  .get(getProducts)
  .post(upload.array('images', 5), createProduct);

// ID Route: /api/products/:id
router.route('/:id')
  .get(getProductById)
  .delete(deleteProduct)
  // Use PUT for updating, and pass it through the upload middleware in case of new images
  .put(upload.array('images', 5), updateProduct); 

module.exports = router;