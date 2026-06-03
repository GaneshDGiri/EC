import React, { useState, useEffect } from 'react';
import { User, Package, MapPin, Power, Plus, Trash2, Clock, CheckCircle, XCircle } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { updateUser, logoutUser } from '../../store/authSlice';
import axios from 'axios';

const CustomerPortal = () => {
  const { userData } = useSelector(state => state.auth);
  const [activeTab, setActiveTab] = useState('orders');
  const [myOrders, setMyOrders] = useState([]);
  const dispatch = useDispatch();

  // Form States
  const [personalInfo, setPersonalInfo] = useState({
    name: userData?.name || '',
    mobile: userData?.mobile || '',
    email: userData?.email || ''
  });
  const [newAddress, setNewAddress] = useState({ title: 'Home', addressLine: '', city: '', pincode: '' });
  const [showAddressForm, setShowAddressForm] = useState(false);

  useEffect(() => {
    const fetchMyOrders = async () => {
      try {
        const { data } = await axios.get(`/api/orders/user/${userData._id}`);
        setMyOrders(data);
      } catch (err) { console.error("Error fetching orders", err); }
    };
    if (userData?._id) fetchMyOrders();
  }, [userData]);

  const savePersonalInfo = async () => {
    try {
      const { data } = await axios.put(`/api/users/profile/${userData._id}`, personalInfo);
      dispatch(updateUser(data));
      alert("Information Updated Successfully!");
    } catch (err) { alert("Failed to update profile."); }
  };

  const addAddress = async () => {
    const updatedAddresses = [...(userData.addresses || []), newAddress];
    try {
      const { data } = await axios.put(`/api/users/profile/${userData._id}`, { ...personalInfo, addresses: updatedAddresses });
      dispatch(updateUser(data));
      setNewAddress({ title: 'Home', addressLine: '', city: '', pincode: '' });
      setShowAddressForm(false);
    } catch (err) { console.error(err); }
  };

  const deleteAddress = async (index) => {
    const updatedAddresses = userData.addresses.filter((_, i) => i !== index);
    try {
      const { data } = await axios.put(`/api/users/profile/${userData._id}`, { addresses: updatedAddresses });
      dispatch(updateUser(data));
    } catch (err) { console.error(err); }
  };

  return (
    <div className="container mx-auto flex flex-col md:flex-row gap-6 py-10 px-4">
      {/* SIDEBAR */}
      <aside className="w-full md:w-80 space-y-4">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl uppercase">
            {userData?.name?.charAt(0)}
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-black uppercase">My Account</p>
            <p className="font-black text-slate-800 text-lg line-clamp-1">{userData?.name}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <button onClick={() => setActiveTab('orders')} className={`w-full flex items-center gap-4 p-4 text-sm font-bold border-b transition ${activeTab === 'orders' ? 'bg-blue-50 text-blue-600 border-r-4 border-r-blue-600' : 'text-slate-600 hover:bg-slate-50'}`}>
            <Package size={20} /> MY ORDERS
          </button>
          <button onClick={() => setActiveTab('profile')} className={`w-full flex items-center gap-4 p-4 text-sm font-bold border-b transition ${activeTab === 'profile' ? 'bg-blue-50 text-blue-600 border-r-4 border-r-blue-600' : 'text-slate-600 hover:bg-slate-50'}`}>
            <User size={20} /> PROFILE SETTINGS
          </button>
          <button onClick={() => setActiveTab('address')} className={`w-full flex items-center gap-4 p-4 text-sm font-bold border-b transition ${activeTab === 'address' ? 'bg-blue-50 text-blue-600 border-r-4 border-r-blue-600' : 'text-slate-600 hover:bg-slate-50'}`}>
            <MapPin size={20} /> MANAGE ADDRESSES
          </button>
          <button onClick={() => dispatch(logoutUser())} className="w-full flex items-center gap-4 p-4 text-sm font-bold text-red-500 hover:bg-red-50">
            <Power size={20} /> LOGOUT
          </button>
        </div>
      </aside>

      {/* CONTENT */}
      <main className="flex-1 bg-white p-8 rounded-2xl shadow-sm border border-slate-100 min-h-[60vh]">
        
        {activeTab === 'orders' && (
          <div className="animate-in fade-in duration-500">
            <h2 className="text-2xl font-black text-slate-800 mb-6 tracking-tight">Purchase History</h2>
            <div className="space-y-4">
              {myOrders.length > 0 ? myOrders.map(order => (
                <div key={order._id} className="border border-slate-100 p-5 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-4 bg-slate-50/30">
                  <div className="flex gap-4 items-center w-full">
                    <div className={`p-3 rounded-xl ${order.status === 'Delivered' ? 'bg-green-100 text-green-600' : order.status === 'Decline' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'}`}>
                      <Package size={24} />
                    </div>
                    <div>
                      <p className="font-black text-slate-800">Order #{order._id.slice(-6).toUpperCase()}</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{new Date(order.createdAt).toDateString()}</p>
                    </div>
                  </div>
                  <div className="flex flex-row md:flex-col items-center md:items-end justify-between w-full md:w-auto gap-2">
                    <p className="text-xl font-black text-blue-600">${order.totalAmount}</p>
                    <span className={`text-[10px] font-black uppercase px-2 py-1 rounded border ${
                      order.status === 'Delivered' ? 'bg-green-50 text-green-600 border-green-200' : 
                      order.status === 'Decline' ? 'bg-red-50 text-red-600 border-red-200' : 'bg-amber-50 text-amber-600 border-amber-200'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              )) : (
                <p className="text-center text-slate-400 py-20 font-bold italic">No orders found in your history.</p>
              )}
            </div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="animate-in fade-in duration-500">
            <h2 className="text-2xl font-black text-slate-800 mb-6 tracking-tight">Profile Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Full Name</label>
                <input type="text" value={personalInfo.name} onChange={e => setPersonalInfo({...personalInfo, name: e.target.value})} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-slate-700" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Phone Number</label>
                <input type="text" value={personalInfo.mobile} onChange={e => setPersonalInfo({...personalInfo, mobile: e.target.value})} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-slate-700" />
              </div>
              <div className="space-y-1 md:col-span-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Email (Account ID)</label>
                <input 
                  type="email" 
                  value={personalInfo.email} 
                  disabled={true} // Fixed the readOnly warning
                  className="w-full p-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-400 cursor-not-allowed font-medium" 
                />
              </div>
            </div>
            <button onClick={savePersonalInfo} className="bg-blue-600 text-white px-10 py-3 rounded-xl font-black shadow-lg shadow-blue-200 hover:bg-blue-700 transition active:scale-95">Update Profile</button>
          </div>
        )}

        {activeTab === 'address' && (
          <div className="animate-in fade-in duration-500">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-black text-slate-800 tracking-tight">Delivery Addresses</h2>
              <button onClick={() => setShowAddressForm(!showAddressForm)} className="bg-blue-50 text-blue-600 px-4 py-2 rounded-lg font-bold text-xs flex items-center gap-2">
                {showAddressForm ? <XCircle size={16}/> : <Plus size={16}/>} {showAddressForm ? 'Cancel' : 'Add New'}
              </button>
            </div>

            {showAddressForm && (
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 mb-8 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Address Label</label>
                    <select value={newAddress.title} onChange={e => setNewAddress({...newAddress, title: e.target.value})} className="w-full p-3 mt-1 rounded-xl border border-slate-200 font-bold text-slate-700">
                      <option value="Home">Home</option>
                      <option value="Office">Office</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Full Address</label>
                    <input type="text" placeholder="Street, Building, Flat No." onChange={e => setNewAddress({...newAddress, addressLine: e.target.value})} className="w-full p-3 mt-1 rounded-xl border border-slate-200" />
                  </div>
                  <input type="text" placeholder="City" onChange={e => setNewAddress({...newAddress, city: e.target.value})} className="p-3 rounded-xl border border-slate-200" />
                  <input type="text" placeholder="Pincode" onChange={e => setNewAddress({...newAddress, pincode: e.target.value})} className="p-3 rounded-xl border border-slate-200" />
                </div>
                <button onClick={addAddress} className="bg-blue-600 text-white w-full py-3 rounded-xl font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 transition">Save Address</button>
              </div>
            )}

            <div className="space-y-4">
              {userData?.addresses?.map((addr, index) => (
                <div key={index} className="p-5 border border-slate-100 rounded-2xl flex justify-between items-start bg-slate-50/50">
                  <div>
                    <span className="text-[8px] font-black uppercase bg-slate-200 text-slate-600 px-2 py-0.5 rounded mb-2 inline-block tracking-widest">{addr.title}</span>
                    <p className="font-bold text-slate-800">{addr.addressLine}</p>
                    <p className="text-xs text-slate-500 font-medium">{addr.city}, {addr.pincode}</p>
                  </div>
                  <button onClick={() => deleteAddress(index)} className="text-red-400 hover:text-red-600 p-2"><Trash2 size={18}/></button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default CustomerPortal;