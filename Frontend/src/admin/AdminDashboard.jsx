import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { LayoutGrid, Package, ShoppingCart, Users, Plus, Trash2, X, Edit, LogOut } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { logoutAdmin } from '../store/authSlice'; 
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  // 1. PULL ADMIN STATUS FROM REDUX
  const { isAdminLoggedIn } = useSelector(state => state.auth);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Navigation State
  const [activeTab, setActiveTab] = useState('overview');
  
  // Data States
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  
  // Form States for Products
  const [showAddForm, setShowAddForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const [newProduct, setNewProduct] = useState({ name: '', price: '', category: '', details: '', stock: '', warranty: '' });
  const [selectedFiles, setSelectedFiles] = useState([]);

  const BACKEND_URL = "http://localhost:5000";

  // 2. THE SECURITY LOCK
  // If the admin is NOT logged in, immediately kick them back to the login page
  useEffect(() => {
    if (!isAdminLoggedIn) {
      navigate('/admin-login');
    }
  }, [isAdminLoggedIn, navigate]);

  // Initial Data Fetch (Only runs if they are actually logged in)
  useEffect(() => {
    if (isAdminLoggedIn) {
      fetchProducts();
      fetchOrders();
      fetchCustomers();
    }
  }, [isAdminLoggedIn]);

  const fetchProducts = async () => {
    try { const { data } = await axios.get('/api/products'); setProducts(data); } catch (err) { console.error(err); }
  };
  const fetchOrders = async () => {
    try { const { data } = await axios.get('/api/orders'); setOrders(data); } catch (err) { console.error(err); }
  };
  const fetchCustomers = async () => {
    try { const { data } = await axios.get('/api/users'); setCustomers(data); } catch (err) { console.error(err); }
  };

  // --- PRODUCT MANAGEMENT ---
  const handleEditClick = (product) => {
    setIsEditing(true); setEditId(product._id);
    setNewProduct({ name: product.name, price: product.price, category: product.category, details: product.details, stock: product.stock, warranty: product.warranty || '' });
    setShowAddForm(true);
  };

  const closeForm = () => {
    setShowAddForm(false); setIsEditing(false); setEditId(null); setSelectedFiles([]);
    setNewProduct({ name: '', price: '', category: '', details: '', stock: '', warranty: '' });
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(newProduct).forEach(key => data.append(key, newProduct[key]));
    selectedFiles.forEach(file => data.append('images', file));

    try {
      if (isEditing) await axios.put(`/api/products/${editId}`, data);
      else await axios.post('/api/products', data);
      closeForm(); fetchProducts();
    } catch (err) { alert("Error saving product"); }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm("Delete this product?")) {
      await axios.delete(`/api/products/${id}`); fetchProducts();
    }
  };

  // --- ORDER MANAGEMENT ---
  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      await axios.put(`/api/orders/${orderId}`, { status: newStatus });
      fetchOrders(); // Refresh table
    } catch (err) { alert("Failed to update status"); }
  };

  // --- AUTH ---
  // 3. SECURE LOGOUT
  const handleLogout = () => {
    dispatch(logoutAdmin()); // Clears only the admin session
    navigate('/admin-login'); // Sends you directly to the Admin Portal
  };

  // Analytics Math
  const totalRevenue = orders.reduce((acc, order) => acc + order.totalAmount, 0);

  return (
    <div className="flex min-h-screen bg-slate-50">
      
      {/* SIDEBAR */}
      <aside className="w-64 bg-[#1a1c2e] text-white p-6 flex flex-col h-screen sticky top-0">
        <div className="flex items-center gap-3 mb-10">
          <div className="bg-blue-600 p-2 rounded-xl"><Package size={24}/></div>
          <h1 className="font-black text-xl italic">ShopSphere <span className="text-blue-500 text-xs">CMS</span></h1>
        </div>
        
        <nav className="space-y-2 flex-1">
           <button onClick={() => setActiveTab('overview')} className={`w-full flex items-center gap-4 p-4 rounded-2xl font-bold text-sm transition ${activeTab === 'overview' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'text-slate-400 hover:bg-white/5'}`}><LayoutGrid size={20}/> Overview</button>
           <button onClick={() => setActiveTab('products')} className={`w-full flex items-center gap-4 p-4 rounded-2xl font-bold text-sm transition ${activeTab === 'products' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'text-slate-400 hover:bg-white/5'}`}><Package size={20}/> Products</button>
           <button onClick={() => setActiveTab('orders')} className={`w-full flex items-center gap-4 p-4 rounded-2xl font-bold text-sm transition ${activeTab === 'orders' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'text-slate-400 hover:bg-white/5'}`}><ShoppingCart size={20}/> Orders</button>
           <button onClick={() => setActiveTab('customers')} className={`w-full flex items-center gap-4 p-4 rounded-2xl font-bold text-sm transition ${activeTab === 'customers' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'text-slate-400 hover:bg-white/5'}`}><Users size={20}/> Customers</button>
        </nav>

        {/* LOGOUT BUTTON */}
        <button onClick={handleLogout} className="w-full flex items-center gap-4 p-4 text-red-400 hover:bg-red-500/10 rounded-2xl font-bold text-sm transition mt-auto">
          <LogOut size={20}/> Logout
        </button>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 p-10 overflow-y-auto">
        
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="animate-in fade-in duration-500">
            <h2 className="text-3xl font-black text-slate-800 mb-10">Dashboard Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <p className="text-xs font-black uppercase text-slate-400 mb-2">Total Revenue</p>
                <p className="text-4xl font-black text-blue-600">${totalRevenue.toFixed(2)}</p>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <p className="text-xs font-black uppercase text-slate-400 mb-2">Total Orders</p>
                <p className="text-4xl font-black text-slate-800">{orders.length}</p>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <p className="text-xs font-black uppercase text-slate-400 mb-2">Total Products</p>
                <p className="text-4xl font-black text-slate-800">{products.length}</p>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <p className="text-xs font-black uppercase text-slate-400 mb-2">Registered Customers</p>
                <p className="text-4xl font-black text-slate-800">{customers.length}</p>
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS TAB */}
        {activeTab === 'products' && (
          <div className="animate-in fade-in duration-500">
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-3xl font-black text-slate-800">Manage Products</h2>
              {!showAddForm && (
                <button onClick={() => setShowAddForm(true)} className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-black flex items-center gap-2 shadow-xl shadow-blue-200">
                  <Plus size={20}/> New Product
                </button>
              )}
            </div>

            {/* Product Form */}
            {showAddForm && (
              <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 mb-10">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-xl font-black text-slate-800">{isEditing ? "Edit Product" : "New Product"}</h3>
                  <button onClick={closeForm} className="bg-slate-100 p-2 rounded-full text-slate-400 hover:text-red-500"><X size={20}/></button>
                </div>
                <form onSubmit={handleProductSubmit} className="grid grid-cols-2 gap-6">
                  <input type="text" placeholder="Title" className="w-full p-4 bg-slate-50 rounded-2xl font-bold" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} required />
                  <input type="text" placeholder="Category" className="w-full p-4 bg-slate-50 rounded-2xl font-bold" value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})} required />
                  <input type="number" placeholder="Price" className="w-full p-4 bg-slate-50 rounded-2xl font-bold" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} required />
                  <input type="number" placeholder="Stock" className="w-full p-4 bg-slate-50 rounded-2xl font-bold" value={newProduct.stock} onChange={e => setNewProduct({...newProduct, stock: e.target.value})} required />
                  <input type="text" placeholder="Warranty (e.g. 1 Year)" className="col-span-2 w-full p-4 bg-slate-50 rounded-2xl font-bold" value={newProduct.warranty} onChange={e => setNewProduct({...newProduct, warranty: e.target.value})} />
                  <textarea placeholder="Details..." className="col-span-2 w-full p-4 bg-slate-50 rounded-2xl font-bold min-h-[100px]" value={newProduct.details} onChange={e => setNewProduct({...newProduct, details: e.target.value})} required />
                  <div className="col-span-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase">{isEditing ? "Upload New Images (Optional)" : "Product Images"}</label>
                    <input type="file" multiple onChange={e => setSelectedFiles([...e.target.files])} className="w-full p-4 mt-1 bg-blue-50 border-2 border-dashed border-blue-200 rounded-2xl font-black text-blue-600" />
                  </div>
                  <button type="submit" className="col-span-2 bg-blue-600 text-white py-5 rounded-[24px] font-black">{isEditing ? "Save Changes" : "Upload Product"}</button>
                </form>
              </div>
            )}

            {/* Product Table */}
            <div className="bg-white rounded-[32px] border border-slate-100 overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-slate-50 border-b border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  <tr><th className="p-6">Product</th><th className="p-6">Price</th><th className="p-6">Stock</th><th className="p-6 text-right">Action</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {products.map(p => (
                    <tr key={p._id} className="hover:bg-slate-50/50">
                      <td className="p-6 flex items-center gap-4">
                        <img src={p.images[0]?.startsWith('/uploads') ? `${BACKEND_URL}${p.images[0]}` : p.images[0]} className="w-12 h-12 rounded-xl object-contain border" alt={p.name}/>
                        <span className="font-bold text-slate-800">{p.name}</span>
                      </td>
                      <td className="p-6 font-black text-blue-600">${p.price}</td>
                      <td className="p-6 text-slate-500 font-bold">{p.stock}</td>
                      <td className="p-6 text-right space-x-2">
                        <button onClick={() => handleEditClick(p)} className="text-blue-400 p-2 bg-blue-50 rounded-lg"><Edit size={18}/></button>
                        <button onClick={() => handleDeleteProduct(p._id)} className="text-red-400 p-2 bg-red-50 rounded-lg"><Trash2 size={18}/></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ORDERS TAB */}
        {activeTab === 'orders' && (
          <div className="animate-in fade-in duration-500">
            <h2 className="text-3xl font-black text-slate-800 mb-10">Manage Orders</h2>
            <div className="bg-white rounded-[32px] border border-slate-100 overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-slate-50 border-b border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  <tr><th className="p-6">Order ID</th><th className="p-6">Customer</th><th className="p-6">Total</th><th className="p-6">Status</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {orders.map(order => (
                    <tr key={order._id} className="hover:bg-slate-50/50">
                      <td className="p-6 font-bold text-slate-500">#{order._id.slice(-6).toUpperCase()}</td>
                      <td className="p-6 font-bold text-slate-800">{order.userId?.name || 'Unknown'}</td>
                      <td className="p-6 font-black text-blue-600">${order.totalAmount}</td>
                      <td className="p-6">
                        <select 
                          value={order.status} 
                          onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                          className={`font-black text-xs uppercase p-2 rounded-lg border outline-none cursor-pointer ${
                            order.status === 'Delivered' ? 'bg-green-50 text-green-600 border-green-200' : 
                            order.status === 'Decline' ? 'bg-red-50 text-red-600 border-red-200' : 'bg-amber-50 text-amber-600 border-amber-200'
                          }`}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Decline">Decline</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CUSTOMERS TAB */}
        {activeTab === 'customers' && (
          <div className="animate-in fade-in duration-500">
            <h2 className="text-3xl font-black text-slate-800 mb-10">Customer Directory</h2>
            <div className="bg-white rounded-[32px] border border-slate-100 overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-slate-50 border-b border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  <tr><th className="p-6">Name</th><th className="p-6">Email</th><th className="p-6">Joined Date</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {customers.map(customer => (
                    <tr key={customer._id} className="hover:bg-slate-50/50">
                      <td className="p-6 font-bold text-slate-800">{customer.name}</td>
                      <td className="p-6 font-medium text-slate-500">{customer.email}</td>
                      <td className="p-6 font-bold text-slate-400">{new Date(customer.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </main>
    </div>
  );
};

export default AdminDashboard;
//.. (Keep the rest of your return / UI code exactly as is)