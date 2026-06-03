import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity } from '../store/cartSlice';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowRight, ArrowLeft } from 'lucide-react';
import StoreHeader from '../components/StoreHeader';

const Cart = () => {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const BACKEND_URL = "http://localhost:5000";

  const totalAmount = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50">
        <StoreHeader />
        <div className="flex flex-col items-center justify-center py-32">
          <h2 className="text-3xl font-black text-slate-800 mb-4">Your Cart is Empty</h2>
          <p className="text-slate-400 font-bold mb-8">Looks like you haven't added anything yet.</p>
          <Link to="/" className="bg-blue-600 text-white px-8 py-4 rounded-full font-black uppercase tracking-widest hover:bg-blue-700 transition">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <StoreHeader />
      <div className="container mx-auto px-4 py-10 flex flex-col lg:flex-row gap-10">
        
        {/* LEFT: CART ITEMS */}
        <div className="flex-1 space-y-6">
          <div className="flex items-center gap-4 mb-6">
            <Link to="/" className="text-slate-400 hover:text-blue-600 transition"><ArrowLeft size={24}/></Link>
            <h1 className="text-3xl font-black text-slate-800">Review Basket</h1>
          </div>

          {cartItems.map(item => (
            <div key={item._id} className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-100 flex items-center gap-6">
              <div className="w-24 h-24 bg-slate-50 rounded-2xl p-2 flex-shrink-0">
                <img 
                  src={item.image?.startsWith('/uploads') ? `${BACKEND_URL}${item.image}` : item.image} 
                  alt={item.name} className="w-full h-full object-contain"
                />
              </div>
              
              <div className="flex-1">
                <h3 className="font-black text-slate-800 text-lg leading-tight mb-1">{item.name}</h3>
                <p className="text-blue-600 font-black">${item.price}</p>
              </div>

              <div className="flex items-center gap-4 bg-slate-50 rounded-2xl p-2">
                <button onClick={() => dispatch(updateQuantity({ id: item._id, amount: -1 }))} className="w-8 h-8 flex items-center justify-center bg-white rounded-xl font-black shadow-sm hover:text-blue-600">-</button>
                <span className="font-black text-slate-800 w-4 text-center">{item.quantity}</span>
                <button onClick={() => dispatch(updateQuantity({ id: item._id, amount: 1 }))} className="w-8 h-8 flex items-center justify-center bg-white rounded-xl font-black shadow-sm hover:text-blue-600">+</button>
              </div>

              <button onClick={() => dispatch(removeFromCart(item._id))} className="text-red-300 hover:text-red-500 bg-red-50 p-3 rounded-2xl transition">
                <Trash2 size={20} />
              </button>
            </div>
          ))}
        </div>

        {/* RIGHT: ORDER SUMMARY */}
        <div className="w-full lg:w-96">
          <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 sticky top-10">
            <h2 className="text-xl font-black text-slate-800 mb-6 uppercase tracking-widest">Summary</h2>
            <div className="space-y-4 mb-6 text-slate-500 font-bold">
              <div className="flex justify-between"><span>Subtotal</span><span>${totalAmount.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span className="text-green-500">Free</span></div>
            </div>
            <div className="h-px bg-slate-100 w-full mb-6" />
            <div className="flex justify-between items-end mb-8">
              <span className="text-sm font-black text-slate-400 uppercase tracking-widest">Total</span>
              <span className="text-4xl font-black text-slate-900">${totalAmount.toFixed(2)}</span>
            </div>
            <button 
              onClick={() => navigate('/checkout')} 
              className="w-full bg-blue-600 text-white py-5 rounded-[24px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-blue-700 transition shadow-xl shadow-blue-200"
            >
              Secure Checkout <ArrowRight size={20}/>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;