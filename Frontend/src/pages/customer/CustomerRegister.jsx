import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../../store/authSlice';

const CustomerRegister = () => {
  const [formData, setFormData] = useState({ name: '', email: '', mobile: '', password: '' });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleRegister = (e) => {
    e.preventDefault();
    // Mock registration -> Auto log them in
    dispatch(loginUser({ name: formData.name, email: formData.email, mobile: formData.mobile, address: '' }));
    navigate('/');
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh] py-8">
      <div className="bg-white/80 backdrop-blur-xl p-8 rounded-2xl shadow-xl border border-white/40 w-full max-w-md">
        <h2 className="text-3xl font-bold text-slate-800 mb-6 text-center">Create Account</h2>
        <form onSubmit={handleRegister} className="space-y-4">
          <div><label className="block text-slate-700 font-medium mb-1">Full Name</label>
          <input type="text" name="name" onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500" required /></div>
          <div><label className="block text-slate-700 font-medium mb-1">Gmail / Email</label>
          <input type="email" name="email" onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500" required /></div>
          <div><label className="block text-slate-700 font-medium mb-1">Mobile No.</label>
          <input type="tel" name="mobile" onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500" required /></div>
          <div><label className="block text-slate-700 font-medium mb-1">Password</label>
          <input type="password" name="password" onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500" required /></div>
          <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition mt-2">Register</button>
        </form>
        <p className="mt-4 text-center text-slate-600">Already have an account? <Link to="/login" className="text-indigo-600 font-bold hover:underline">Login</Link></p>
      </div>
    </div>
  );
};
export default CustomerRegister;