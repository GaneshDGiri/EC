const mongoose = require('mongoose'); // <-- This is the missing line!

const reviewSchema = new mongoose.Schema({
  user: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true }
}, { timestamps: true });

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  images: [{ type: String, required: true }], 
  details: { type: String, required: true },  
  stock: { type: Number, required: true, default: 0 },
  warranty: { type: String, default: "No Warranty" }, // Your new warranty field
  reviews: [reviewSchema] 
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);