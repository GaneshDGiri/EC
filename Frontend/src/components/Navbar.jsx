import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ShoppingCart, Store, User } from 'lucide-react';

const Navbar = () => {
  const { totalQuantity } = useSelector(state => state.cart);
  const { isAdminLoggedIn, isUserLoggedIn, userData } = useSelector(state => state.auth);

  return (
    <nav className="bg-white/70 backdrop-blur-md border-b border-white/20 p-4 sticky top-0 z-50 shadow-sm transition-all duration-300">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center gap-2">
          <Store className="text-indigo-600" size={28} /> ShopSphere
        </Link>

        <div className="flex gap-4 md:gap-6 items-center">
          {/* Admin Logic */}
          {isAdminLoggedIn ? (
            <Link to="/admin" className="text-sm font-bold bg-indigo-100 text-indigo-700 px-4 py-2 rounded-lg border border-indigo-200">Dashboard</Link>
          ) : (
            <Link to="/admin-login" className="text-slate-600 hover:text-indigo-600 font-semibold hidden md:block text-sm">Admin</Link>
          )}

          {/* Customer Auth Logic */}
          {isUserLoggedIn ? (
            <Link to="/profile" className="flex items-center gap-2 text-indigo-600 font-bold bg-indigo-50 px-3 py-1.5 rounded-lg hover:bg-indigo-100">
              <User size={18} /> {userData?.name?.split(' ')[0]}
            </Link>
          ) : (
            <div className="flex gap-3">
              <Link to="/login" className="text-slate-600 hover:text-indigo-600 font-semibold text-sm mt-1">Login</Link>
              <Link to="/register" className="bg-slate-800 text-white text-sm px-4 py-1.5 rounded-lg hover:bg-slate-900 font-semibold">Sign Up</Link>
            </div>
          )}

          {/* Cart */}
          <Link to="/cart" className="relative cursor-pointer p-2 hover:bg-white/50 rounded-full">
            <ShoppingCart className="text-slate-700 hover:text-indigo-600" size={24} />
            {totalQuantity > 0 && (
              <span className="absolute top-0 right-0 translate-x-1 -translate-y-1 bg-pink-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white shadow-sm">
                {totalQuantity}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;