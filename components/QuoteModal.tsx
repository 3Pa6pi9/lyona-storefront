"use client";

import { useState } from "react";
import { db } from "../lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function QuoteModal({ product, onClose }: { product: any, onClose: () => void }) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    
    try {
      await addDoc(collection(db, "orders"), {
        productId: product.id,
        productName: product.name,
        customerName: formData.get("name"),
        phone: formData.get("phone"),
        quantity: Number(formData.get("quantity")),
        status: "pending_quote",
        createdAt: serverTimestamp(),
      });
      setSuccess(true);
    } catch (error) {
      console.error("Error submitting quote:", error);
      alert("Something went wrong. Check your Firebase console.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 relative animate-in fade-in zoom-in duration-200">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 font-bold text-xl">✕</button>

        {success ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">✓</div>
            <h3 className="text-2xl font-black text-[#0f3b5f] mb-2">Quote Sent!</h3>
            <p className="text-slate-600 mb-6">Our logistics team will contact you shortly to confirm bulk pricing.</p>
            <button onClick={onClose} className="w-full bg-[#f08a1c] text-white px-6 py-3 rounded-md font-bold shadow-md hover:bg-[#d67814]">Done</button>
          </div>
        ) : (
          <>
            <h3 className="text-2xl font-black text-[#0f3b5f] mb-1">Request a Quote</h3>
            <p className="text-sm text-slate-500 mb-6">Material: <span className="font-bold text-[#f08a1c]">{product.name}</span></p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Company / Full Name</label>
                <input required name="name" type="text" className="w-full border-2 border-slate-200 rounded-md p-2.5 focus:outline-none focus:border-[#0f3b5f]" placeholder="Apex Builders Ltd" />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Phone Number</label>
                <input required name="phone" type="tel" className="w-full border-2 border-slate-200 rounded-md p-2.5 focus:outline-none focus:border-[#0f3b5f]" placeholder="+251..." />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Quantity Needed</label>
                <input required name="quantity" type="number" min="1" className="w-full border-2 border-slate-200 rounded-md p-2.5 focus:outline-none focus:border-[#0f3b5f]" placeholder={`How many units?`} />
                <p className="text-xs text-slate-500 mt-1">Current Stock Available: {product.stock}</p>
              </div>

              <button type="submit" disabled={loading} className="mt-4 w-full bg-[#0f3b5f] text-white font-bold py-3.5 rounded-md hover:bg-[#0a2944] transition-all disabled:opacity-50 shadow-md">
                {loading ? "Sending securely..." : "Submit Quote Request"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}