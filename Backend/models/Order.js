const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  products: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
      quantity: { type: Number, required: true }
    }
  ],
  totalAmount: { type: Number, required: true },
  shippingAddress: {
    fullName: String,
    addressLine: String,
    city: String,
    pincode: String,
    phone: String
  },
  paymentMethod: { 
    type: String, 
    required: true,
    enum: ['COD', 'UPI', 'Card', 'EMI'] // Must match exactly what React sends
  },
  // NEW: Added this to accept the extra payment info from the new checkout page
  paymentDetails: {
    upiApp: { type: String, default: null },
    emiTenure: { type: Number, default: null },
    cardHolder: { type: String, default: null }
  },
  status: { type: String, default: 'Pending' }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);