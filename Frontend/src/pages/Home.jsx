import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react'; 
import StoreHeader from '../components/StoreHeader';

// 1. Define your 5 Categories with Images (You can change names to match your DB)
const CATEGORIES = [
  { name: 'All', image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=200&q=80' },
  { name: 'Mobiles', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=200&q=80' },
  { name: 'Laptops', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=200&q=80' },
  { name: 'Washing Machine', image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=200&q=80' },
  { name: 'Audio', image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=200&q=80' },
  { name: 'Home', image: '../public/home.png' },
  { name: 'appliances', image: '../public/appliances.png' },

];

const Home = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  
  // States for all 3 filters
  const [priceRange, setPriceRange] = useState(100000); 
  const [searchQuery, setSearchQuery] = useState(''); 
  const [selectedCategory, setSelectedCategory] = useState('All'); // NEW: Track selected category

  const dispatch = useDispatch();
  const BACKEND_URL = "http://localhost:5000";

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('/api/products');
        setProducts(data);
        setFilteredProducts(data);
      } catch (error) { 
        console.error("Error fetching products:", error); 
      }
    };
    fetchProducts();
  }, []);

  // 2. Unified Filter Function (Search + Price + Category)
  const applyFilters = (query, maxPrice, category) => {
    const filtered = products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(query.toLowerCase());
      const matchesPrice = p.price <= maxPrice;
      const matchesCategory = category === 'All' ? true : p.category.toLowerCase() === category.toLowerCase();
      
      return matchesSearch && matchesPrice && matchesCategory;
    });
    setFilteredProducts(filtered);
  };

  // Handlers to trigger instant filtering
  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    applyFilters(query, priceRange, selectedCategory); 
  };

  const handlePriceFilter = () => {
    applyFilters(searchQuery, priceRange, selectedCategory);
  };

  const handleCategoryClick = (categoryName) => {
    setSelectedCategory(categoryName);
    applyFilters(searchQuery, priceRange, categoryName);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <StoreHeader />
      
      <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
        
        {/* LEFT: PRICE FILTER SIDEBAR */}
        <aside className="w-full md:w-64 bg-white p-6 rounded-[32px] shadow-sm border border-slate-100 h-fit sticky top-8">
          <h2 className="font-black text-slate-800 mb-6 uppercase text-sm tracking-widest">Filters</h2>
          
          <div className="mb-8">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
              Max Price: <span className="text-blue-600 text-sm font-black">${priceRange}</span>
            </label>
            <input 
              type="range" min="0" max="100000" step="100" value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600 mt-2" 
            />
          </div>
          
          <button 
            onClick={handlePriceFilter} 
            className="w-full bg-blue-600 text-white py-4 rounded-[20px] font-black uppercase text-xs tracking-widest hover:bg-blue-700 transition shadow-xl shadow-blue-200"
          >
            Apply Filter
          </button>
        </aside>

        {/* RIGHT: MAIN CONTENT */}
        <div className="flex-1 w-full overflow-hidden">
          
          {/* 3. VISUAL CATEGORY STRIP */}
          <div className="mb-10">
            <h2 className="font-black text-slate-800 mb-4 uppercase text-xs tracking-widest">Shop by Category</h2>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {CATEGORIES.map((cat, index) => (
                <button 
                  key={index}
                  onClick={() => handleCategoryClick(cat.name)}
                  className="flex flex-col items-center gap-3 min-w-[100px] group"
                >
                  <div className={`w-20 h-20 rounded-[24px] overflow-hidden border-4 transition-all duration-300 shadow-sm ${selectedCategory === cat.name ? 'border-blue-600 scale-105 shadow-blue-200 shadow-xl' : 'border-white hover:border-blue-200'}`}>
                    <img 
                      src={cat.image} 
                      alt={cat.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <span className={`text-[10px] font-black uppercase tracking-widest transition-colors ${selectedCategory === cat.name ? 'text-blue-600' : 'text-slate-500 group-hover:text-blue-600'}`}>
                    {cat.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* SEARCH BAR */}
          <div className="mb-8 relative">
            <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
              <Search size={20} className="text-slate-400" />
            </div>
            <input 
              type="text" 
              placeholder={`Search in ${selectedCategory}...`} 
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full pl-14 pr-6 py-5 bg-white border border-slate-100 rounded-[32px] shadow-sm font-bold text-slate-700 outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all placeholder:font-medium placeholder:text-slate-400"
            />
          </div>

          {/* PRODUCT GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <div key={product._id} className="bg-white rounded-[32px] p-5 border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between">
                
                <Link to={`/product/${product._id}`}>
                  <div className="w-full h-56 mb-6 overflow-hidden rounded-[24px] flex items-center justify-center bg-slate-50 relative p-4">
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-blue-600 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest shadow-sm">
                      {product.category}
                    </span>
                    <img 
                      src={product.images && product.images[0]?.startsWith('/uploads') ? `${BACKEND_URL}${product.images[0]}` : product.images[0]} 
                      alt={product.name} 
                      className="h-full object-contain group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => { e.target.src = "https://via.placeholder.com/300?text=No+Image"; }}
                    />
                  </div>
                  <h3 className="font-black text-slate-800 line-clamp-2 leading-tight mb-2 h-10">{product.name}</h3>
                  <p className="text-2xl font-black text-blue-600 mb-6">${product.price}</p>
                </Link>

                <button 
                  onClick={() => dispatch(addToCart({ ...product, image: product.images[0] }))}
                  className="w-full bg-slate-900 text-white py-4 rounded-[20px] font-black text-[10px] tracking-widest uppercase hover:bg-blue-600 transition-colors shadow-lg shadow-slate-200"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
          
          {/* EMPTY STATE */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-24 bg-white rounded-[40px] border-2 border-dashed border-slate-200 mt-6">
              <p className="text-slate-400 font-black text-lg">No products found.</p>
              <p className="text-slate-400 font-medium mt-2">Try adjusting your search or category.</p>
              <button 
                onClick={() => { setSearchQuery(''); setPriceRange(100000); handleCategoryClick('All'); }}
                className="mt-6 bg-blue-50 text-blue-600 px-6 py-3 rounded-full font-bold text-sm hover:bg-blue-100 transition"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}; 

export default Home;