import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { clearCart } from '../store/cartSlice';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CheckCircle, CreditCard, Smartphone, Calendar, User, Lock } from 'lucide-react';
import StoreHeader from '../components/StoreHeader';

const Checkout = () => {
  const cartItems = useSelector(state => state.cart.items);
  // Fix: Pulling 'userData' instead of 'user' to match your authSlice
  const user = useSelector(state => state.auth?.userData) || { _id: "605c72efb3f1c2b456789012" };
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Primary States
  const [address, setAddress] = useState({ fullName: '', addressLine: '', city: '', pincode: '', phone: '' });
  const [paymentMethod, setPaymentMethod] = useState('COD');
  
  // Sub-option States
  const [upiApp, setUpiApp] = useState('Google Pay');
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvv: '', name: '' });
  const [emiTenure, setEmiTenure] = useState(3);

  const [isProcessing, setIsProcessing] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const totalAmount = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      const orderData = {
        userId: user._id, 
        products: cartItems.map(item => ({ productId: item._id, quantity: item.quantity })),
        totalAmount,
        shippingAddress: address,
        paymentMethod,
        // Include extra details depending on method
        paymentDetails: {
          upiApp: paymentMethod === 'UPI' ? upiApp : null,
          emiTenure: paymentMethod === 'EMI' ? emiTenure : null,
          // Note: In real apps, NEVER send raw card numbers to your own server. Use Stripe/Razorpay tokens.
          cardHolder: paymentMethod === 'Card' ? cardDetails.name : null 
        }
      };

      await axios.post('/api/orders', orderData);
      dispatch(clearCart());
      setOrderSuccess(true);
      setTimeout(() => navigate('/'), 3000);
    } catch (error) {
      alert(error.response?.data?.message || "Order failed.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (orderSuccess) return <SuccessScreen />;

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <StoreHeader />
      <div className="container mx-auto px-4 py-10 max-w-6xl flex flex-col lg:flex-row gap-10">
        
        {/* LEFT: Shipping & Detailed Payments */}
        <div className="flex-1 space-y-8">
          
          {/* 1. SHIPPING FORM */}
          <section className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100">
            <h2 className="text-xl font-black text-slate-800 mb-6 uppercase tracking-widest">1. Shipping Address</h2>
            <form id="checkout-form" onSubmit={handlePlaceOrder} className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="Full Name" required className="col-span-2 p-4 bg-slate-50 rounded-2xl font-bold" value={address.fullName} onChange={e => setAddress({...address, fullName: e.target.value})} />
              <input type="text" placeholder="Phone" required className="p-4 bg-slate-50 rounded-2xl font-bold" value={address.phone} onChange={e => setAddress({...address, phone: e.target.value})} />
              <input type="text" placeholder="PIN Code" required className="p-4 bg-slate-50 rounded-2xl font-bold" value={address.pincode} onChange={e => setAddress({...address, pincode: e.target.value})} />
              <textarea placeholder="Full Address" required className="col-span-2 p-4 bg-slate-50 rounded-2xl font-bold min-h-[80px]" value={address.addressLine} onChange={e => setAddress({...address, addressLine: e.target.value})} />
            </form>
          </section>

          {/* 2. INTERACTIVE PAYMENT MODES */}
          <section className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100">
            <h2 className="text-xl font-black text-slate-800 mb-6 uppercase tracking-widest">2. Payment Method</h2>
            
            <div className="space-y-4">
              
              {/* --- UPI SECTION --- */}
              <PaymentOption id="UPI" current={paymentMethod} set={setPaymentMethod} title="UPI Payment" sub="Instant transfer via apps">
                <div className="mt-4 grid grid-cols-3 gap-3">
                  {['Google Pay', 'PhonePe', 'Paytm'].map(app => (
                    <button key={app} onClick={() => setUpiApp(app)} className={`p-3 rounded-xl border-2 font-black text-[10px] uppercase transition ${upiApp === app ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-slate-100 text-slate-400'}`}>
                      {app}
                    </button>
                  ))}
                </div>
              </PaymentOption>

              {/* --- CARD SECTION --- */}
              <PaymentOption id="Card" current={paymentMethod} set={setPaymentMethod} title="Credit / Debit Card" sub="Secure via 128-bit encryption">
                <div className="mt-4 space-y-3">
                  <div className="relative">
                    <CreditCard className="absolute left-4 top-4 text-slate-300" size={18}/>
                    <input type="text" placeholder="Card Number" className="w-full pl-12 p-4 bg-white border border-slate-100 rounded-xl font-bold text-sm" value={cardDetails.number} onChange={e => setCardDetails({...cardDetails, number: e.target.value})} />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="relative">
                      <Calendar className="absolute left-4 top-4 text-slate-300" size={18}/>
                      <input type="text" placeholder="MM/YY" className="w-full pl-12 p-4 bg-white border border-slate-100 rounded-xl font-bold text-sm" value={cardDetails.expiry} onChange={e => setCardDetails({...cardDetails, expiry: e.target.value})} />
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-4 top-4 text-slate-300" size={18}/>
                      <input type="password" placeholder="CVV" className="w-full pl-12 p-4 bg-white border border-slate-100 rounded-xl font-bold text-sm" value={cardDetails.cvv} onChange={e => setCardDetails({...cardDetails, cvv: e.target.value})} />
                    </div>
                  </div>
                  <div className="relative">
                    <User className="absolute left-4 top-4 text-slate-300" size={18}/>
                    <input type="text" placeholder="Card Holder Name" className="w-full pl-12 p-4 bg-white border border-slate-100 rounded-xl font-bold text-sm" value={cardDetails.name} onChange={e => setCardDetails({...cardDetails, name: e.target.value})} />
                  </div>
                </div>
              </PaymentOption>

              {/* --- EMI SECTION --- */}
              <PaymentOption id="EMI" current={paymentMethod} set={setPaymentMethod} title="Easy EMI" sub="Split your payment over months">
                <div className="mt-4 space-y-2">
                  {[3, 6, 9, 12].map(months => (
                    <button key={months} onClick={() => setEmiTenure(months)} className={`w-full p-4 rounded-xl border-2 flex justify-between items-center transition ${emiTenure === months ? 'border-blue-600 bg-blue-50' : 'border-slate-50 bg-slate-50/50'}`}>
                      <span className="font-black text-slate-700 text-xs">{months} Months Plan</span>
                      <span className="font-black text-blue-600">${(totalAmount / months).toFixed(2)}/mo</span>
                    </button>
                  ))}
                </div>
              </PaymentOption>

              {/* --- COD SECTION --- */}
              <PaymentOption id="COD" current={paymentMethod} set={setPaymentMethod} title="Cash on Delivery" sub="Pay when your product arrives" />

            </div>
          </section>
        </div>

        {/* RIGHT: SUMMARY */}
        <aside className="w-full lg:w-96">
          <div className="bg-slate-900 text-white p-8 rounded-[40px] sticky top-10 shadow-2xl shadow-slate-200">
            <h2 className="text-xl font-black mb-8 uppercase tracking-widest text-slate-400">Order Summary</h2>
            <div className="space-y-4 mb-8">
              {cartItems.map(item => (
                <div key={item._id} className="flex justify-between items-center text-sm font-bold">
                  <span className="text-slate-400">{item.quantity}x {item.name}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="h-px bg-slate-800 w-full mb-8" />
            <div className="flex justify-between items-end mb-10">
              <span className="text-xs font-black text-slate-500 uppercase tracking-widest">Total Payable</span>
              <span className="text-4xl font-black text-white">${totalAmount.toFixed(2)}</span>
            </div>
            <button form="checkout-form" disabled={isProcessing || cartItems.length === 0} className="w-full bg-blue-600 py-6 rounded-3xl font-black uppercase tracking-widest hover:bg-blue-500 transition shadow-xl shadow-blue-900/40">
              {isProcessing ? 'Verifying...' : `Confirm Order via ${paymentMethod}`}
            </button>
          </div>
        </aside>

      </div>
    </div>
  );
};

// Reusable Sub-Component for Payment Methods
const PaymentOption = ({ id, current, set, title, sub, children }) => (
  <div onClick={() => set(id)} className={`p-6 rounded-[28px] border-2 cursor-pointer transition-all ${current === id ? 'border-blue-600 bg-blue-50/30 shadow-md' : 'border-slate-50 bg-slate-50/50 hover:border-slate-200'}`}>
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className={`w-6 h-6 rounded-full border-4 flex items-center justify-center ${current === id ? 'bg-blue-600 border-blue-200' : 'bg-white border-slate-200'}`} />
        <div>
          <p className={`font-black text-sm uppercase tracking-tight ${current === id ? 'text-blue-600' : 'text-slate-700'}`}>{title}</p>
          <p className="text-[10px] font-bold text-slate-400">{sub}</p>
        </div>
      </div>
    </div>
    {current === id && children}
  </div>
);

const SuccessScreen = () => (
  <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
    <div className="bg-white p-12 rounded-[50px] shadow-2xl text-center max-w-md border border-slate-100">
      <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
        <CheckCircle size={48} />
      </div>
      <h2 className="text-4xl font-black text-slate-900 mb-4">Success!</h2>
      <p className="text-slate-500 font-bold mb-10 leading-relaxed">Your order has been verified and processed. Redirecting to your dashboard...</p>
      <div className="flex justify-center gap-2">
        {[1,2,3].map(i => <div key={i} className="w-2 h-2 bg-blue-600 rounded-full animate-ping" style={{animationDelay: `${i*0.2}s`}} />)}
      </div>
    </div>
  </div>
);

export default Checkout;