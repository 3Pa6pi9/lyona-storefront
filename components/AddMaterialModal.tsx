"use client";

import { useState } from "react";
import { db } from "../lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { X } from "lucide-react";

export default function AddMaterialModal({ onClose, onSuccess }: { onClose: () => void, onSuccess: () => void }) {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    
    try {
      // Backend: Push directly to Firestore 'products' collection
      await addDoc(collection(db, "products"), {
        name: formData.get("name"),
        category: formData.get("category"),
        price: Number(formData.get("price")),
        stock: Number(formData.get("stock")),
        unit: formData.get("unit"),
        description: formData.get("description"),
        isActive: true,
        createdAt: serverTimestamp(),
      });
      
      onSuccess(); // Triggers the dashboard to refresh the table
      onClose();   // Closes the modal
    } catch (error) {
      console.error("Error adding material:", error);
      alert("Failed to add material to database.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-700">
          <X size={24} />
        </button>

        <h3 className="text-2xl font-black text-[#0f3b5f] mb-6">Add New Material</h3>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-bold text-slate-700 mb-1">Material Name</label>
              <input required name="name" type="text" className="w-full border-2 border-slate-200 rounded-md p-2.5 focus:outline-none focus:border-[#0f3b5f]" placeholder="e.g. Portland Cement" />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Category</label>
              <select required name="category" className="w-full border-2 border-slate-200 rounded-md p-2.5 focus:outline-none focus:border-[#0f3b5f]">
                <option value="Steel">Steel</option>
                <option value="Binders">Binders / Cement</option>
                <option value="Wood">Wood / MDF</option>
                <option value="Finishing">Finishing</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Unit Type</label>
              <select required name="unit" className="w-full border-2 border-slate-200 rounded-md p-2.5 focus:outline-none focus:border-[#0f3b5f]">
                <option value="piece">Piece</option>
                <option value="bag">Bag</option>
                <option value="sheet">Sheet</option>
                <option value="ton">Ton</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Base Price ($)</label>
              <input required name="price" type="number" step="0.01" min="0" className="w-full border-2 border-slate-200 rounded-md p-2.5 focus:outline-none focus:border-[#0f3b5f]" placeholder="0.00" />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Initial Stock</label>
              <input required name="stock" type="number" min="0" className="w-full border-2 border-slate-200 rounded-md p-2.5 focus:outline-none focus:border-[#0f3b5f]" placeholder="0" />
            </div>
          </div>

          <div className="col-span-2">
            <label className="block text-sm font-bold text-slate-700 mb-1">Short Description</label>
            <textarea required name="description" rows={2} className="w-full border-2 border-slate-200 rounded-md p-2.5 focus:outline-none focus:border-[#0f3b5f]" placeholder="Technical specs or details..." />
          </div>

          <div className="flex gap-3 mt-4">
            <button type="button" onClick={onClose} className="flex-1 bg-slate-100 text-slate-600 font-bold py-3 rounded-md hover:bg-slate-200 transition-all">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="flex-2 bg-[#0f3b5f] text-white font-bold py-3 px-8 rounded-md hover:bg-[#0a2944] transition-all disabled:opacity-50">
              {loading ? "Saving to Database..." : "Add to Inventory"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}