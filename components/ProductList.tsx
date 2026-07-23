"use client";

import { useEffect, useState } from "react";
import { db } from "../lib/firebase";
import { collection, getDocs, query, where } from "firebase/firestore";
import QuoteModal from "./QuoteModal";

export default function ProductList() {
  const [products, setProducts] = useState<any[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const q = query(collection(db, "products"), where("isActive", "==", true));
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  if (loading) return <div className="text-center py-10 font-bold text-slate-500">Loading live inventory...</div>;
  if (products.length === 0) return <div className="text-center py-10 font-bold text-slate-500">No products found. (Run the seeder!)</div>;

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
        {products.map((product) => (
          <div key={product.id} className="border-2 border-slate-100 p-5 rounded-xl bg-white shadow-sm flex flex-col justify-between transition-hover hover:shadow-md hover:border-slate-200">
            <div>
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{product.category}</span>
                {/* INVENTORY BADGE */}
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${product.stock > 50 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {product.stock} in stock
                </span>
              </div>
              <h3 className="font-black text-xl text-[#0f3b5f] leading-tight">{product.name}</h3>
              <p className="text-slate-500 mt-2 text-sm">{product.description}</p>
              <p className="text-[#f08a1c] font-black text-lg mt-4 mb-6">${product.price} <span className="text-sm font-normal text-slate-500">/ {product.unit}</span></p>
            </div>
            
            <button 
              onClick={() => setSelectedProduct(product)}
              className="w-full bg-slate-100 text-[#0f3b5f] font-bold py-3 rounded-md hover:bg-[#0f3b5f] hover:text-white transition-all"
            >
              Request Quote
            </button>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <QuoteModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </>
  );
}