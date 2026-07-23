// app/admin/page.tsx
"use client";

import { useEffect, useState } from "react";
import { db } from "../../lib/firebase";
import { collection, getDocs } from "firebase/firestore";
import { Search, Plus, AlertTriangle, ArrowUpRight, PackageSearch } from "lucide-react";

export default function AdminDashboard() {
  const [inventory, setInventory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchInventory() {
      try {
        const querySnapshot = await getDocs(collection(db, "products"));
        const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setInventory(data);
      } catch (error) {
        console.error("Error fetching inventory:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchInventory();
  }, []);

  // Quick stats calculations
  const totalItems = inventory.length;
  const lowStockItems = inventory.filter(item => item.stock < 50).length;
  const totalValue = inventory.reduce((acc, item) => acc + (item.price * item.stock), 0);

  if (loading) return <div className="flex items-center justify-center h-full text-slate-500 font-bold">Syncing Database...</div>;

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      
      {/* Top Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-start justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-500 mb-1">Active SKUs</p>
            <h3 className="text-3xl font-black text-[#0f3b5f]">{totalItems}</h3>
          </div>
          <div className="bg-blue-50 p-3 rounded-lg text-blue-600"><PackageSearch size={24} /></div>
        </div>
        
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-start justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-500 mb-1">Low Stock Alerts</p>
            <h3 className="text-3xl font-black text-red-600">{lowStockItems}</h3>
          </div>
          <div className="bg-red-50 p-3 rounded-lg text-red-600"><AlertTriangle size={24} /></div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-start justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-500 mb-1">Est. Inventory Value</p>
            <h3 className="text-3xl font-black text-emerald-600">${totalValue.toLocaleString()}</h3>
          </div>
          <div className="bg-emerald-50 p-3 rounded-lg text-emerald-600"><ArrowUpRight size={24} /></div>
        </div>
      </div>

      {/* Main Data Table Area */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        {/* Table Header / Actions */}
        <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search materials, SKUs, or categories..." 
              className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0f3b5f]/20 focus:border-[#0f3b5f] text-sm transition-all"
            />
          </div>
          <button className="w-full sm:w-auto bg-[#f08a1c] hover:bg-[#d67814] text-white px-5 py-2.5 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-sm">
            <Plus size={18} />
            Add Material
          </button>
        </div>

        {/* The Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 font-semibold">Material Name</th>
                <th className="px-6 py-4 font-semibold">Category</th>
                <th className="px-6 py-4 font-semibold">Base Price</th>
                <th className="px-6 py-4 font-semibold">Stock Level</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {inventory.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-800">{item.name}</div>
                    <div className="text-xs text-slate-400 font-mono mt-0.5">SKU: {item.id.toUpperCase()}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md text-xs font-semibold uppercase tracking-wider">
                      {item.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-700">
                    ${item.price} <span className="text-slate-400 text-xs font-normal">/{item.unit}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${item.stock > 50 ? 'bg-green-500' : 'bg-red-500'}`}></div>
                      <span className={`font-bold ${item.stock > 50 ? 'text-slate-700' : 'text-red-600'}`}>
                        {item.stock}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-[#0f3b5f] font-semibold text-sm hover:underline mr-4">Edit</button>
                    <button className="text-red-500 font-semibold text-sm hover:underline">Adjust</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {inventory.length === 0 && (
            <div className="p-12 text-center text-slate-500 font-medium">
              No inventory found. Click "Add Material" to get started.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}