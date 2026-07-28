"use client";

import { useEffect, useState } from "react";
import { db } from "../lib/firebase";
import { collection, getDocs } from "firebase/firestore";
import { Search, ShoppingCart, Package, HardHat, ArrowRight, Menu } from "lucide-react";
import Link from "next/link";

const CATEGORIES = [
  "All Materials",
  "Cement & PPC",
  "Steel & Rebar",
  "Plumbing & PPR Pipes",
  "Construction Chemicals",
  "Wood & MDF Sheets",
  "Finishing & Tiles"
];

export default function Storefront() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Materials");

  useEffect(() => {
    async function fetchProducts() {
      try {
        const querySnapshot = await getDocs(collection(db, "products"));
        const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  // Filter logic
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "All Materials" || product.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      
      {/* Storefront Navigation */}
      <nav className="bg-[#0f3b5f] text-white sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <HardHat size={32} className="text-[#f08a1c]" />
              <h1 className="text-2xl font-black tracking-widest">LYONA <span className="text-[#f08a1c]">B2B</span></h1>
            </div>

            {/* Search Bar (Desktop) */}
            <div className="hidden md:block flex-1 max-w-2xl mx-12">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Search for materials, SKUs, or categories..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-300 focus:outline-none focus:bg-white focus:text-slate-900 focus:placeholder-slate-500 transition-all"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-6">
              <button className="relative p-2 hover:bg-white/10 rounded-full transition-colors">
                <ShoppingCart size={24} />
                <span className="absolute top-0 right-0 bg-[#f08a1c] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#0f3b5f]">0</span>
              </button>
              <Link href="/admin" className="hidden md:flex items-center gap-2 text-sm font-bold bg-white text-[#0f3b5f] px-5 py-2.5 rounded-lg hover:bg-slate-100 transition-colors">
                Admin Portal <ArrowRight size={16} />
              </Link>
              <button className="md:hidden p-2"><Menu size={24} /></button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Search */}
      <div className="md:hidden p-4 bg-[#0f3b5f] border-t border-white/10">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search materials..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white/10 border border-white/20 rounded-lg text-white placeholder-slate-300 focus:outline-none focus:bg-white focus:text-slate-900"
          />
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Page Header */}
        <div className="mb-10">
          <h2 className="text-3xl font-black text-slate-800 mb-4">Master Material Catalog</h2>
          
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(category => (
              <button 
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                  activeCategory === category 
                    ? "bg-[#f08a1c] text-white shadow-md shadow-[#f08a1c]/20" 
                    : "bg-white border border-slate-200 text-slate-600 hover:border-[#0f3b5f] hover:text-[#0f3b5f]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center h-64 text-[#0f3b5f] gap-4">
            <Package size={48} className="animate-bounce opacity-50" />
            <p className="font-bold text-lg">Loading B2B Catalog...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:border-[#0f3b5f]/30 transition-all group flex flex-col">
                
                {/* Image Area */}
                <div className="h-48 bg-slate-100 relative flex items-center justify-center overflow-hidden border-b border-slate-100">
                  {product.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="text-slate-300 group-hover:text-[#f08a1c] transition-colors duration-300">
                      <Package size={64} />
                    </div>
                  )}
                  {product.stock < product.minStock && (
                    <span className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-black uppercase px-2.5 py-1 rounded-md shadow-sm tracking-wider">
                      Low Stock
                    </span>
                  )}
                </div>

                {/* Content Area */}
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 bg-slate-100 px-2 py-1 rounded">
                      {product.sku}
                    </span>
                    <span className="text-xs font-bold text-[#0f3b5f] bg-blue-50 px-2 py-1 rounded">
                      {product.category}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-bold text-slate-800 mb-1 leading-tight">{product.name}</h3>
                  <p className="text-sm text-slate-500 mb-4 line-clamp-2">{product.description}</p>
                  
                  <div className="mt-auto">
                    <div className="flex items-end gap-1 mb-4">
                      <span className="text-2xl font-black text-[#0f3b5f]">${product.price.toFixed(2)}</span>
                      <span className="text-sm font-medium text-slate-400 mb-1">/ {product.unit}</span>
                    </div>
                    
                    <button className="w-full bg-white border-2 border-[#0f3b5f] text-[#0f3b5f] hover:bg-[#0f3b5f] hover:text-white font-bold py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2">
                      <ShoppingCart size={18} />
                      Add to Order
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && filteredProducts.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200">
            <Package className="mx-auto text-slate-300 mb-4" size={64} />
            <h3 className="text-xl font-bold text-slate-700 mb-2">No materials found</h3>
            <p className="text-slate-500">Try adjusting your search or category filters.</p>
          </div>
        )}

      </main>
    </div>
  );
}