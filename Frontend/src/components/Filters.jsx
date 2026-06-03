import React from 'react';

const Filters = () => {
  return (
    <div className="w-64 bg-white p-5 rounded-lg shadow-sm border hidden md:block">
      <h2 className="text-lg font-bold border-b pb-3 mb-4">Filters</h2>
      
      {/* Price Range */}
      <div className="mb-8">
        <h3 className="text-xs font-black uppercase text-slate-400 mb-4 tracking-widest">Price Range</h3>
        <input type="range" className="w-full h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-blue-600" />
        <div className="flex justify-between mt-2 text-sm font-bold text-slate-600">
          <span>$0</span>
          <span>$5000+</span>
        </div>
      </div>

      {/* Categories Multi-select */}
      <div className="space-y-3">
        <h3 className="text-xs font-black uppercase text-slate-400 mb-2 tracking-widest">Availability</h3>
        <label className="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500" />
          <span className="text-sm text-slate-700">Include Out of Stock</span>
        </label>
        <label className="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500" checked />
          <span className="text-sm text-slate-700">Fast Delivery</span>
        </label>
      </div>
    </div>
  );
};

export default Filters;