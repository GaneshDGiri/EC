const mongoose = require('mongoose');

const addressSchema = new mongoose.Schema({
  title: { type: String, required: true }, // e.g., "Home", "Office"
  addressLine: { type: String, required: true },
  city: { type: String, required: true },
  pincode: { type: String, required: true },
  isDefault: { type: Boolean, default: false }
});

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  mobile: { type: String },
  role: { type: String, default: 'user' },
  addresses: [addressSchema] // Array of multiple addresses
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);