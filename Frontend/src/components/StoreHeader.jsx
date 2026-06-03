import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Package, User } from 'lucide-react';
import { useSelector } from 'react-redux';

const StoreHeader = () => {
  // Get cart item count
  const cartItems = useSelector(state => state.cart.items);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  
  // Check if a customer is logged in
  const { isUserLoggedIn, userData } = useSelector(state => state.auth);

  return (
    <header className="bg-white border-b border-slate-100 sticky top-0 z-50">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="bg-blue-600 p-2.5 rounded-[14px] group-hover:scale-105 transition-transform shadow-lg shadow-blue-200">
            <Package size={24} className="text-white"/>
          </div>
          <h1 className="font-black text-2xl tracking-tight text-slate-800 italic">
            Shop<span className="text-blue-600">Sphere</span>
          </h1>
        </Link>

        {/* NAVIGATION, AUTH & CART */}
        <div className="flex items-center gap-6">
          
          {/* Admin Link (Hidden for regular customers, just a small text link) */}
          <Link to="/admin-login" className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-blue-600 transition">
            Admin
          </Link>

          {/* Customer Auth Section */}
          <div className="h-6 w-px bg-slate-200 hidden sm:block"></div>
          
          {isUserLoggedIn ? (
            <Link to="/profile" className="flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-xl font-bold text-sm hover:bg-blue-100 transition">
              <User size={18} />
              {userData?.name?.split(' ')[0] || 'Profile'}
            </Link>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/login" className="text-sm font-bold text-slate-600 hover:text-blue-600 transition">Login</Link>
              <Link to="/register" className="bg-slate-900 text-white px-4 py-2 rounded-xl font-bold text-sm hover:bg-slate-800 transition shadow-md">Sign Up</Link>
            </div>
          )}
          
          {/* Cart Icon */}
          <Link to="/cart" className="relative p-3 bg-slate-50 hover:bg-blue-50 rounded-2xl transition-colors group ml-2">
            <ShoppingCart size={24} className="text-slate-700 group-hover:text-blue-600 transition-colors" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-white shadow-sm">
                {cartCount}
              </span>
            )}
          </Link>
          
        </div>
      </div>
    </header>
  );
};

export default StoreHeader;