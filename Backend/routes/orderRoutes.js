const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Product = require('../models/Product');

// ==========================================
// ADMIN ROUTES
// ==========================================

// GET all orders for Admin Dashboard
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find()
      .sort({ createdAt: -1 })
      .populate('userId', 'name email') // Populates user details if you have a User model connected
      .populate('products.productId', 'name images price'); // Gets product details for the order
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Error fetching orders", error: error.message });
  }
});

// UPDATE order status (e.g., Pending -> Shipped -> Delivered)
router.put('/:id', async (req, res) => {
  try {
    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!updatedOrder) {
      return res.status(404).json({ message: "Order not found." });
    }
    res.status(200).json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: "Error updating order status", error: error.message });
  }
});


// ==========================================
// CUSTOMER ROUTES
// ==========================================

// GET orders for a specific user (For their "My Orders" page)
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const orders = await Order.find({ userId })
      .sort({ createdAt: -1 })
      .populate('products.productId', 'name images price'); 

    if (!orders) return res.status(404).json({ message: "No orders found for this user." });
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Server error while fetching user orders." });
  }
});

/**
 * POST /api/orders
 * Places a new order, saves payment details, AND securely updates product stock
 */
router.post('/', async (req, res) => {
  try {
    const { 
      userId, 
      products, 
      totalAmount, 
      shippingAddress, 
      paymentMethod,
      paymentDetails 
    } = req.body;

    // 1. Verify and Deduct Stock FIRST (Atomic-style check)
    for (let item of products) {
      const product = await Product.findById(item.productId);
      
      // Check if product was deleted from database while in the user's cart
      if (!product) {
        return res.status(404).json({ message: "A product in your cart no longer exists in our catalog." });
      }
      
      // Check if someone else bought the last item
      if (product.stock < item.quantity) {
        return res.status(400).json({ 
          message: `Insufficient stock! We only have ${product.stock} units left of "${product.name}". Please adjust your cart.` 
        });
      }

      // Deduct the purchased quantity from the database
      // This instantly updates the stock visible on your Admin Dashboard
      product.stock -= item.quantity;
      await product.save(); 
    }

    // 2. If all stock checks pass, create the Order
    const newOrder = new Order({
      userId,
      products,
      totalAmount,
      shippingAddress,
      paymentMethod,   // e.g., 'COD', 'UPI', 'Card', 'EMI'
      paymentDetails,  // e.g., { upiApp: 'Google Pay' } or { emiTenure: 6 }
      status: 'Pending'
    });

    const savedOrder = await newOrder.save();
    res.status(201).json(savedOrder);
    
  } catch (error) {
    console.error("Order placement error:", error);
    res.status(500).json({ message: "Order placement failed.", error: error.message });
  }
});

module.exports = router;