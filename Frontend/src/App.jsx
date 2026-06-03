import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// --- STOREFRONT & CUSTOMER PAGES ---
// Make sure these match your exact folder structure (e.g., if they are in src/pages/)
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Chekout';
import CustomerLogin from './pages/customer/CustomerLogin'; 
import CustomerRegister from './pages/customer/CustomerRegister'; 
import CustomerProfile from './pages/customer/CustomerProfile'; 

// --- ADMIN PAGES ---
// Based on your previous message, these are in the src/admin/ folder
import AdminDashboard from './admin/AdminDashboard';
import AdminLogin from './pages/admin/AdminLogin'; 

const App = () => {
  return (
    <Router>
      <div className="font-sans text-slate-900 antialiased selection:bg-blue-200 selection:text-blue-900">
        <Routes>
          
          {/* 1. PUBLIC STOREFRONT ROUTES */}
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          
          {/* 2. CUSTOMER ROUTES */}
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/login" element={<CustomerLogin />} />
          <Route path="/register" element={<CustomerRegister />} />
          <Route path="/profile" element={<CustomerProfile />} />

          {/* 3. ADMIN ROUTES (This fixes your 404 error!) */}
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />

          {/* 4. 404 FALLBACK ROUTE */}
          <Route path="*" element={
            <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
              <h1 className="text-6xl font-black text-blue-600 mb-4">404</h1>
              <p className="text-xl font-bold text-slate-800 mb-8">Page Not Found</p>
              <a href="/" className="bg-slate-900 text-white px-8 py-4 rounded-full font-black uppercase tracking-widest hover:bg-blue-600 transition shadow-xl shadow-slate-200">
                Go Back Home
              </a>
            </div>
          } />

        </Routes>
      </div>
    </Router>
  );
};

export default App;