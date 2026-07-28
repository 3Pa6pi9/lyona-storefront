"use client";

import { useEffect, useState } from "react";
import { db } from "../../lib/firebase";
import { collection, getDocs, doc, deleteDoc, addDoc, serverTimestamp } from "firebase/firestore";
import { Search, Plus, AlertTriangle, ArrowUpRight, PackageSearch, Trash2, Edit, Database } from "lucide-react";
import AddMaterialModal from "../../components/AddMaterialModal";

const B2B_CATALOG = [
  { name: "Dangote PPC 32.5R", sku: "CEM-D32", category: "Cement & PPC", price: 8.50, unit: "Bags (50kg)", stock: 1200, minStock: 200, description: "Standard Portland Pozzolana Cement for general purpose construction.", imageUrl: "" },
  { name: "Messebo PPC Cement", sku: "CEM-M32", category: "Cement & PPC", price: 8.25, unit: "Bags (50kg)", stock: 800, minStock: 150, description: "High-quality PPC cement, excellent for masonry and plastering.", imageUrl: "" },
  { name: "Derba OPC 42.5N", sku: "CEM-O42", category: "Cement & PPC", price: 10.00, unit: "Bags (50kg)", stock: 450, minStock: 100, description: "Ordinary Portland Cement for high-strength structural concrete.", imageUrl: "" },
  { name: "AmanZone Structural Steel 12mm", sku: "STL-A12", category: "Steel & Rebar", price: 12.50, unit: "Pieces (pcs)", stock: 350, minStock: 50, description: "High yield ribbed rebar for concrete reinforcement.", imageUrl: "" },
  { name: "AmanZone Structural Steel 16mm", sku: "STL-A16", category: "Steel & Rebar", price: 18.00, unit: "Pieces (pcs)", stock: 200, minStock: 40, description: "Heavy-duty structural rebar.", imageUrl: "" },
  { name: "Galvanized Corrugated Iron Sheet (G32)", sku: "STL-CIS", category: "Steel & Rebar", price: 22.00, unit: "Sheets", stock: 600, minStock: 100, description: "Roofing sheets, highly resistant to rust and weathering.", imageUrl: "" },
  { name: "PPR Pipe 25mm (PN16)", sku: "PPR-25M", category: "Plumbing & PPR Pipes", price: 4.50, unit: "Meters (m)", stock: 1000, minStock: 200, description: "Standard hot and cold water plumbing pipe.", imageUrl: "" },
  { name: "PPR Pipe 32mm (PN20)", sku: "PPR-32M", category: "Plumbing & PPR Pipes", price: 6.75, unit: "Meters (m)", stock: 850, minStock: 150, description: "High-pressure plumbing pipe for commercial use.", imageUrl: "" },
  { name: "SikaCeram-200 (Tile Adhesive)", sku: "CHM-SC200", category: "Construction Chemicals", price: 15.00, unit: "Bags (50kg)", stock: 120, minStock: 30, description: "High-performance, water-resistant tile adhesive.", imageUrl: "" },
  { name: "Waterproofing Bitumen Emulsion", sku: "CHM-BTM", category: "Construction Chemicals", price: 45.00, unit: "Gallons (gal)", stock: 60, minStock: 15, description: "Liquid waterproofing for foundations and roofs.", imageUrl: "" },
  { name: "Premium MDF Sheet (18mm)", sku: "WD-MDF18", category: "Wood & MDF Sheets", price: 35.00, unit: "Sheets", stock: 150, minStock: 40, description: "Medium-density fibreboard for cabinetry and furniture.", imageUrl: "" },
  { name: "Porcelain Floor Tiles 60x60", sku: "FIN-PT60", category: "Finishing & Tiles", price: 14.00, unit: "Pieces (pcs)", stock: 4000, minStock: 500, description: "Heavy traffic floor tiles, matte finish.", imageUrl: "" }
];

export default function AdminDashboard() {
  const [inventory, setInventory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const [isInjecting, setIsInjecting] = useState(false);

  async function fetchInventory() {
    setLoading(true);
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

  useEffect(() => {
    fetchInventory();
  }, []);

  async function handleDelete(id: string, name: string) {
    if (!window.confirm(`Are you sure you want to permanently delete ${name}?`)) return;
    setIsDeleting(id);
    try {
      await deleteDoc(doc(db, "products", id));
      setInventory(inventory.filter(item => item.id !== id));
    } catch (error) {
      console.error("Error deleting document: ", error);
      alert("Failed to delete material.");
    } finally {
      setIsDeleting(null);
    }
  }

  // The Magic Injection Function
  async function handleInjectCatalog() {
    if (!window.confirm("This will inject the B2B catalog directly into your Firebase database. Proceed?")) return;
    setIsInjecting(true);
    try {
      for (const item of B2B_CATALOG) {
        await addDoc(collection(db, "products"), {
          ...item,
          createdAt: serverTimestamp(),
        });
      }
      await fetchInventory(); // Refresh the table automatically
      alert("Database successfully populated! The table is now up to date.");
    } catch (error) {
      console.error("Injection failed:", error);
      alert("Injection failed. Check your Firebase rules and config.");
    } finally {
      setIsInjecting(false);
    }
  }

  const totalItems = inventory.length;
  const lowStockItems = inventory.filter(item => item.stock < 50).length;
  const totalValue = inventory.reduce((acc, item) => acc + (item.price * item.stock), 0);

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      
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

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        
        <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search materials..." 
              className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0f3b5f]/20 focus:border-[#0f3b5f] text-sm" 
            />
          </div>
          <div className="flex gap-3 w-full sm:w-auto">
            {/* The New Injection Button */}
            <button 
              onClick={handleInjectCatalog} 
              disabled={isInjecting}
              className="w-full sm:w-auto bg-blue-100 hover:bg-blue-200 text-blue-800 px-5 py-2.5 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
            >
              <Database size={18} />
              {isInjecting ? "Injecting Data..." : "Auto-Fill Database"}
            </button>
            <button 
              onClick={() => setIsModalOpen(true)} 
              className="w-full sm:w-auto bg-[#f08a1c] hover:bg-[#d67814] text-white px-5 py-2.5 rounded-lg font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors"
            >
              <Plus size={18} />
              Add Material
            </button>
          </div>
        </div>

        <div className="overflow-x-auto min-h-[300px]">
          {loading ? (
            <div className="flex items-center justify-center h-48 text-slate-500 font-bold">Syncing with database...</div>
          ) : (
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
                  <tr key={item.id} className={`hover:bg-slate-50/50 transition-colors ${isDeleting === item.id ? 'opacity-50' : ''}`}>
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-800">{item.name}</div>
                      <div className="text-xs text-slate-400 font-mono mt-0.5">ID: {item.id.slice(0, 8)}...</div>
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
                        <span className={`font-bold ${item.stock > 50 ? 'text-slate-700' : 'text-red-600'}`}>{item.stock}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-[#0f3b5f] font-semibold text-sm hover:text-[#f08a1c] transition-colors mr-4 inline-flex items-center gap-1">
                        <Edit size={14} /> Edit
                      </button>
                      <button 
                        onClick={() => handleDelete(item.id, item.name)}
                        disabled={isDeleting === item.id}
                        className="text-red-500 font-semibold text-sm hover:text-red-700 transition-colors inline-flex items-center gap-1 disabled:cursor-not-allowed"
                      >
                        <Trash2 size={14} /> {isDeleting === item.id ? '...' : 'Delete'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {!loading && inventory.length === 0 && (
            <div className="p-12 text-center text-slate-500 font-medium">No inventory found. Click "Auto-Fill Database" to populate.</div>
          )}
        </div>
      </div>

      {isModalOpen && (
        <AddMaterialModal 
          onClose={() => setIsModalOpen(false)} 
          onSuccess={fetchInventory} 
        />
      )}
    </div>
  );
}