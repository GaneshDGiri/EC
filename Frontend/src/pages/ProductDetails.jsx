import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, ShieldCheck, Truck, Star } from 'lucide-react';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  
  // Base URL for local device storage images 
  const BACKEND_URL = "http://localhost:5000";

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`/api/products/${id}`);
        setProduct(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching product:", error);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return (
    <div className="h-screen flex items-center justify-center bg-white">
      <div className="animate-pulse flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-slate-400 font-black uppercase tracking-widest text-xs">Loading Experience...</p>
      </div>
    </div>
  );

  if (!product) return <div className="p-20 text-center font-bold text-slate-400">Product not found.</div>;

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Navigation Header */}
      <div className="container mx-auto px-6 pt-10">
        <button 
          onClick={() => window.history.back()} 
          className="group flex items-center gap-2 text-slate-400 hover:text-blue-600 transition-all font-black text-[10px] uppercase tracking-[0.2em]"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> 
          Back to Shop
        </button>
      </div>

      <div className="container mx-auto px-6 py-12 flex flex-col lg:flex-row gap-16">
        
        {/* LEFT: Image Showcase  */}
        <div className="w-full lg:w-1/2">
          <div className="relative bg-slate-50 rounded-[40px] p-12 border border-slate-100 flex items-center justify-center shadow-2xl shadow-slate-200/50 overflow-hidden group">
            {/* Soft decorative glow */}
            <div className="absolute -top-24 -left-24 w-80 h-80 bg-blue-100 rounded-full blur-[100px] opacity-40 group-hover:opacity-60 transition-opacity" />
            
            <img 
              src={product.images[0]?.startsWith('/uploads') ? `${BACKEND_URL}${product.images[0]}` : product.images[0]} 
              alt={product.name} 
              className="relative z-10 max-h-[500px] w-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-700"
              onError={(e) => { e.target.src = "https://via.placeholder.com/500?text=Image+Unavailable"; }}
            />
          </div>
        </div>

        {/* RIGHT: Product Information  */}
        <div className="w-full lg:w-1/2 space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest">
                {product.category}
              </span>
              <div className="flex items-center gap-1 text-yellow-500">
                <Star size={14} fill="currentColor" />
                <span className="text-xs font-black text-slate-800">4.8</span>
              </div>
            </div>

            <h1 className="text-5xl font-black text-slate-900 leading-[1.1] tracking-tight">
              {product.name}
            </h1>
            
            <div className="flex items-end gap-4">
              <span className="text-4xl font-black text-blue-600">${product.price}</span>
              <span className="text-slate-300 line-through font-bold mb-1">${(product.price * 1.2).toFixed(0)}</span>
            </div>
          </div>

          <div className="h-px bg-slate-100 w-full" />

          {/* Dynamic Description Box  */}
          <div className="space-y-3">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Details & Materials</h3>
            <p className="text-slate-600 leading-relaxed font-medium text-lg">
              {product.details}
            </p>
          </div>

          {/* Dynamic Warranty & Shipping Badges  */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-4 p-5 rounded-3xl border border-slate-50 bg-slate-50/50">
              <div className="bg-white p-3 rounded-2xl text-blue-600 shadow-sm"><Truck size={20} /></div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase">Shipping</p>
                <p className="text-xs font-black text-slate-800">Express Delivery</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-5 rounded-3xl border border-slate-50 bg-slate-50/50">
              <div className="bg-white p-3 rounded-2xl text-green-600 shadow-sm"><ShieldCheck size={20} /></div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase">Protection</p>
                <p className="text-xs font-black text-slate-800">
                  {product.warranty || "Standard Protection"} 
                </p>
              </div>
            </div>
          </div>

          {/* Purchase Actions  */}
          <div className="pt-6 flex flex-col sm:flex-row items-center gap-4">
            <button 
              onClick={() => dispatch(addToCart({ ...product, image: product.images[0] }))}
              disabled={product.stock === 0}
              className="w-full sm:flex-1 flex items-center justify-center gap-3 bg-slate-900 text-white py-5 rounded-[24px] font-black text-sm uppercase tracking-widest hover:bg-blue-600 transition-all shadow-xl shadow-slate-200 active:scale-95 disabled:bg-slate-200"
            >
              <ShoppingCart size={18} strokeWidth={3} />
              Add to Basket
            </button>
            
            <div className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-5 rounded-[24px] border-2 border-slate-100 font-black text-slate-400 text-[10px] uppercase tracking-widest">
              <div className={`w-2 h-2 rounded-full ${product.stock > 0 ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
              {product.stock} Items left
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section  */}
      <div className="container mx-auto px-6 mt-20 border-t border-slate-50 pt-20">
        <h2 className="text-3xl font-black text-slate-900 mb-12">Verified Reviews</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {product.reviews?.length > 0 ? product.reviews.map((rev, i) => (
            <div key={i} className="bg-white border border-slate-100 p-8 rounded-[32px] shadow-sm hover:shadow-md transition">
              <div className="flex justify-between items-center mb-4">
                <p className="font-black text-slate-800 text-xs uppercase tracking-widest">{rev.user}</p>
                <div className="flex text-yellow-400"><Star size={12} fill="currentColor" /></div>
              </div>
              <p className="text-slate-500 font-medium leading-relaxed italic">"{rev.comment}"</p>
            </div>
          )) : (
            <div className="col-span-full py-20 bg-slate-50 rounded-[40px] border-2 border-dashed border-slate-200 text-center">
              <p className="text-slate-400 font-bold italic uppercase tracking-widest text-[10px]">Be the first to share your experience</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;