"use client";

import { useState } from "react";
import { db, storage } from "../lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { X, Building2, Scale, Tag, FileText, PackagePlus, UploadCloud, Image as ImageIcon } from "lucide-react";
import Image from "next/image";

const CATEGORIES = [
  "Cement & PPC",
  "Plumbing & PPR Pipes",
  "Construction Chemicals",
  "Steel & Rebar",
  "Wood & MDF Sheets",
  "Electrical & Wiring",
  "Finishing & Tiles",
  "Hardware & Fasteners"
];

const METRICS = [
  "Bags (50kg)",
  "Meters (m)",
  "Liters (L)",
  "Tons (t)",
  "Pieces (pcs)",
  "Sheets",
  "Gallons (gal)",
  "Kilograms (kg)"
];

export default function AddMaterialModal({ onClose, onSuccess }: { onClose: () => void, onSuccess: () => void }) {
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: "",
    sku: "",
    category: CATEGORIES[0],
    price: "",
    unit: METRICS[0],
    stock: "",
    minStock: "10",
    description: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      let imageUrl = "";

      // 1. Upload Image to Firebase Storage first (if one was selected)
      if (imageFile) {
        const fileRef = ref(storage, `products/${Date.now()}_${imageFile.name}`);
        const uploadResult = await uploadBytes(fileRef, imageFile);
        imageUrl = await getDownloadURL(uploadResult.ref);
      }

      // 2. Save Document to Firestore
      await addDoc(collection(db, "products"), {
        name: formData.name,
        sku: formData.sku.toUpperCase(),
        category: formData.category,
        price: parseFloat(formData.price),
        unit: formData.unit,
        stock: parseInt(formData.stock),
        minStock: parseInt(formData.minStock),
        description: formData.description,
        imageUrl: imageUrl, // Save the image link here
        createdAt: serverTimestamp(),
      });
      
      onSuccess(); 
      onClose();   
    } catch (error) {
      console.error("Error adding material: ", error);
      alert("Failed to save to database. Check console.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh]">
        
        <div className="px-8 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="bg-[#0f3b5f] p-2 rounded-lg text-white">
              <PackagePlus size={20} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800">New Material Entry</h2>
              <p className="text-xs text-slate-500 font-medium mt-0.5">Add construction supplies to the master catalog</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 overflow-y-auto flex-1">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Image Upload Column */}
            <div className="col-span-1 space-y-4">
              <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
                <ImageIcon size={16} className="text-[#0f3b5f]" /> Product Image
              </label>
              
              <div className="relative border-2 border-dashed border-slate-300 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors flex flex-col items-center justify-center h-48 overflow-hidden group">
                {previewUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center p-4">
                    <UploadCloud size={32} className="mx-auto text-slate-400 mb-2 group-hover:text-[#f08a1c] transition-colors" />
                    <p className="text-xs text-slate-500 font-medium">Click to upload image</p>
                    <p className="text-[10px] text-slate-400 mt-1">PNG, JPG up to 5MB</p>
                  </div>
                )}
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleImageSelect} 
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              </div>
            </div>

            {/* Form Fields Column */}
            <div className="col-span-1 md:col-span-2 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-2">
                    <Tag size={16} className="text-[#f08a1c]" /> Material Name
                  </label>
                  <input required type="text" name="name" value={formData.name} onChange={handleChange} placeholder="e.g. Dangote PPC 32.5R" className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-[#0f3b5f]/20 focus:border-[#0f3b5f] outline-none transition-all" />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">SKU / Code</label>
                  <input required type="text" name="sku" value={formData.sku} onChange={handleChange} placeholder="CEM-001" className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-[#0f3b5f]/20 focus:border-[#0f3b5f] outline-none transition-all uppercase" />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Base Price ($)</label>
                  <input required type="number" step="0.01" min="0" name="price" value={formData.price} onChange={handleChange} placeholder="0.00" className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-[#0f3b5f]/20 focus:border-[#0f3b5f] outline-none transition-all" />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-2">
                    <Building2 size={16} className="text-[#0f3b5f]" /> Category
                  </label>
                  <select name="category" value={formData.category} onChange={handleChange} className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-[#0f3b5f]/20 focus:border-[#0f3b5f] outline-none transition-all bg-white">
                    {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-2">
                    <Scale size={16} className="text-[#0f3b5f]" /> Unit
                  </label>
                  <select name="unit" value={formData.unit} onChange={handleChange} className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-[#0f3b5f]/20 focus:border-[#0f3b5f] outline-none transition-all bg-white">
                    {METRICS.map(metric => <option key={metric} value={metric}>{metric}</option>)}
                  </select>
                </div>

                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <label className="block text-xs font-bold text-slate-700 mb-1">Initial Stock</label>
                  <input required type="number" min="0" name="stock" value={formData.stock} onChange={handleChange} className="w-full border border-slate-300 rounded-lg p-2 focus:ring-2 focus:ring-[#0f3b5f]/20 focus:border-[#0f3b5f] outline-none transition-all text-sm" />
                </div>
                
                <div className="bg-red-50 p-3 rounded-xl border border-red-100">
                  <label className="block text-xs font-bold text-red-700 mb-1">Low Stock Alert At</label>
                  <input required type="number" min="0" name="minStock" value={formData.minStock} onChange={handleChange} className="w-full border border-red-200 rounded-lg p-2 focus:ring-2 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all text-sm" />
                </div>
              </div>

              <div className="mt-4">
                <label className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-2">
                  <FileText size={16} className="text-[#f08a1c]" /> Specifications / Description
                </label>
                <textarea required name="description" value={formData.description} onChange={handleChange} rows={3} placeholder="Technical details, brand, dimensions..." className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-[#0f3b5f]/20 focus:border-[#0f3b5f] outline-none transition-all resize-none"></textarea>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 flex gap-4">
            <button type="button" onClick={onClose} className="flex-1 bg-white border-2 border-slate-200 text-slate-700 font-bold py-3.5 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="flex-[2] bg-[#f08a1c] text-white font-bold py-3.5 rounded-xl hover:bg-[#d67814] shadow-lg shadow-[#f08a1c]/20 transition-all disabled:opacity-70 disabled:cursor-not-allowed">
              {loading ? "Uploading & Saving..." : "Add to Master Inventory"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}