import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../../store/authSlice';

const CustomerLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Mock successful login (Normally you'd await an axios call here)
    const mockUser = { name: 'John Doe', email, mobile: '1234567890', address: '123 Main St' };
    dispatch(loginUser(mockUser));
    navigate('/');
  };

  return (
    <div className="flex items-center justify-center min-h-[70vh]">
      <div className="bg-white/80 backdrop-blur-xl p-8 rounded-2xl shadow-xl border border-white/40 w-full max-w-md">
        <h2 className="text-3xl font-bold text-slate-800 mb-6 text-center">Welcome Back</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-slate-700 font-medium mb-1">Email (Gmail)</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500" required />
          </div>
          <div>
            <label className="block text-slate-700 font-medium mb-1">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500" required />
          </div>
          <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition">Login</button>
        </form>
        <p className="mt-4 text-center text-slate-600">Don't have an account? <Link to="/register" className="text-indigo-600 font-bold hover:underline">Register here</Link></p>
      </div>
    </div>
  );
};
export default CustomerLogin;