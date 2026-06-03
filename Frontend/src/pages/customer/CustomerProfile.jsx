import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateUser, logoutUser } from '../../store/authSlice';
import { useNavigate } from 'react-router-dom';

const CustomerProfile = () => {
  const { userData } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  // Local state for editing form
  const [formData, setFormData] = useState({
    name: userData?.name || '',
    email: userData?.email || '',
    mobile: userData?.mobile || '',
    address: userData?.address || ''
  });
  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSave = () => {
    dispatch(updateUser(formData));
    setIsEditing(false);
  };

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate('/');
  };

  if (!userData) return <div className="text-center mt-20 text-2xl">Please log in to view profile.</div>;

  return (
    <div className="max-w-3xl mx-auto py-10">
      <div className="bg-white/80 backdrop-blur-xl p-8 rounded-2xl shadow-xl border border-white/40">
        <div className="flex justify-between items-center mb-8 border-b pb-4">
          <h1 className="text-3xl font-bold text-slate-800">My Profile</h1>
          <button onClick={handleLogout} className="bg-red-100 text-red-600 px-4 py-2 rounded-lg font-bold hover:bg-red-200">Logout</button>
        </div>

        <div className="space-y-6">
          {['name', 'email', 'mobile', 'address'].map(field => (
            <div key={field}>
              <label className="block text-slate-500 font-medium mb-1 capitalize">{field}</label>
              {isEditing ? (
                <input type="text" name={field} value={formData[field]} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white" />
              ) : (
                <p className="text-lg font-semibold text-slate-800 bg-slate-50 p-3 rounded-lg border border-slate-100">{userData[field] || 'Not provided'}</p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8">
          {isEditing ? (
            <div className="flex gap-4">
              <button onClick={handleSave} className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-indigo-700">Save Changes</button>
              <button onClick={() => setIsEditing(false)} className="bg-slate-200 text-slate-700 px-6 py-2 rounded-lg font-bold hover:bg-slate-300">Cancel</button>
            </div>
          ) : (
            <button onClick={() => setIsEditing(true)} className="bg-slate-800 text-white px-6 py-2 rounded-lg font-bold hover:bg-slate-900">Edit Profile</button>
          )}
        </div>
      </div>
    </div>
  );
};
export default CustomerProfile;