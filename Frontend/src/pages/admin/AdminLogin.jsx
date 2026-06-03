import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginAdmin } from '../../store/authSlice';

const AdminLogin = () => {
  // Changed from email to adminId
  const [adminId, setAdminId] = useState(''); 
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Exactly as you requested: ID = Gani, Password = Gani@3010
    if (adminId === 'Gani' && password === 'Gani@3010') {
      dispatch(loginAdmin());
      navigate('/admin'); // Redirect to dashboard on success
    } else {
      setError('Invalid Admin Credentials. Access Denied.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh] bg-slate-50">
      <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100 w-full max-w-md">
        <h2 className="text-3xl font-black text-slate-800 mb-2 text-center">Admin Portal</h2>
        <p className="text-slate-400 font-bold text-center mb-8 text-xs uppercase tracking-widest">
          Restricted Access
        </p>
        
        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 text-center text-sm font-bold border border-red-100">
            {error}
          </div>
        )}
        
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-[10px] text-slate-400 font-black uppercase tracking-widest mb-2">Admin ID</label>
            <input 
              type="text" // CRITICAL: This must be "text", not "email" so "Gani" works!
              value={adminId}
              onChange={(e) => setAdminId(e.target.value)}
              className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 font-bold text-slate-700"
              placeholder="Enter Admin ID"
              required
            />
          </div>
          <div>
            <label className="block text-[10px] text-slate-400 font-black uppercase tracking-widest mb-2">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 font-bold text-slate-700"
              placeholder="Enter Password"
              required
            />
          </div>
          <button 
            type="submit" 
            className="w-full bg-indigo-600 text-white font-black uppercase tracking-widest py-4 rounded-2xl hover:bg-indigo-700 transition shadow-lg shadow-indigo-200 mt-2"
          >
            Authorize Access
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;