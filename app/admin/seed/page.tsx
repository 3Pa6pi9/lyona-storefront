"use client";

import { useState } from "react";
import { db } from "../../../lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { Database, CheckCircle2, Loader2 } from "lucide-react";

const B2B_CATALOG = [
  { name: "Dangote PPC 32.5R", sku: "CEM-D32", category: "Cement & PPC", price: 8.50, unit: "Bags (50kg)", stock: 1200, minStock: 200, description: "Standard Portland Pozzolana Cement for general purpose construction." },
  { name: "Messebo PPC Cement", sku: "CEM-M32", category: "Cement & PPC", price: 8.25, unit: "Bags (50kg)", stock: 800, minStock: 150, description: "High-quality PPC cement, excellent for masonry and plastering." },
  { name: "Derba OPC 42.5N", sku: "CEM-O42", category: "Cement & PPC", price: 10.00, unit: "Bags (50kg)", stock: 450, minStock: 100, description: "Ordinary Portland Cement for high-strength structural concrete." },
  { name: "AmanZone Structural Steel 12mm", sku: "STL-A12", category: "Steel & Rebar", price: 12.50, unit: "Pieces (pcs)", stock: 350, minStock: 50, description: "High yield ribbed rebar for concrete reinforcement." },
  { name: "AmanZone Structural Steel 16mm", sku: "STL-A16", category: "Steel & Rebar", price: 18.00, unit: "Pieces (pcs)", stock: 200, minStock: 40, description: "Heavy-duty structural rebar." },
  { name: "Galvanized Corrugated Iron Sheet (G32)", sku: "STL-CIS", category: "Steel & Rebar", price: 22.00, unit: "Sheets", stock: 600, minStock: 100, description: "Roofing sheets, highly resistant to rust and weathering." },
  { name: "PPR Pipe 25mm (PN16)", sku: "PPR-25M", category: "Plumbing & PPR Pipes", price: 4.50, unit: "Meters (m)", stock: 1000, minStock: 200, description: "Standard hot and cold water plumbing pipe." },
  { name: "PPR Pipe 32mm (PN20)", sku: "PPR-32M", category: "Plumbing & PPR Pipes", price: 6.75, unit: "Meters (m)", stock: 850, minStock: 150, description: "High-pressure plumbing pipe for commercial use." },
  { name: "PPR Elbow 90° (25mm)", sku: "PPR-EL25", category: "Plumbing & PPR Pipes", price: 0.80, unit: "Pieces (pcs)", stock: 2500, minStock: 500, description: "Standard 90-degree connection joint." },
  { name: "SikaCeram-200 (Tile Adhesive)", sku: "CHM-SC200", category: "Construction Chemicals", price: 15.00, unit: "Bags (50kg)", stock: 120, minStock: 30, description: "High-performance, water-resistant tile adhesive." },
  { name: "SikaGrout-214", sku: "CHM-SG214", category: "Construction Chemicals", price: 28.00, unit: "Bags (50kg)", stock: 80, minStock: 20, description: "Shrinkage compensated, pouring grout." },
  { name: "Waterproofing Bitumen Emulsion", sku: "CHM-BTM", category: "Construction Chemicals", price: 45.00, unit: "Gallons (gal)", stock: 60, minStock: 15, description: "Liquid waterproofing for foundations and roofs." },
  { name: "Premium MDF Sheet (18mm)", sku: "WD-MDF18", category: "Wood & MDF Sheets", price: 35.00, unit: "Sheets", stock: 150, minStock: 40, description: "Medium-density fibreboard for cabinetry and furniture." },
  { name: "Plywood (12mm)", sku: "WD-PLY12", category: "Wood & MDF Sheets", price: 24.00, unit: "Sheets", stock: 300, minStock: 50, description: "Standard structural plywood for formwork." },
  { name: "Eucalyptus Scaffolding Poles", sku: "WD-EUC", category: "Wood & MDF Sheets", price: 3.50, unit: "Pieces (pcs)", stock: 2000, minStock: 400, description: "Round wood poles for temporary support and scaffolding." },
  { name: "Copper Wire 2.5mm (Single Core)", sku: "ELC-CW25", category: "Electrical & Wiring", price: 45.00, unit: "Meters (m)", stock: 500, minStock: 100, description: "House wiring cable, fire retardant." },
  { name: "Porcelain Floor Tiles 60x60", sku: "FIN-PT60", category: "Finishing & Tiles", price: 14.00, unit: "Pieces (pcs)", stock: 4000, minStock: 500, description: "Heavy traffic floor tiles, matte finish." },
  { name: "Gypsum Board (12.5mm)", sku: "FIN-GYP", category: "Finishing & Tiles", price: 11.50, unit: "Sheets", stock: 400, minStock: 100, description: "Standard plasterboard for ceilings and partitions." }
];

export default function SeedPage() {
  const [status, setStatus] = useState("idle");

  const runSeeder = async () => {
    if (!window.confirm("This will inject 18 materials into your live database. Proceed?")) return;
    setStatus("loading");
    
    try {
      for (const item of B2B_CATALOG) {
        await addDoc(collection(db, "products"), {
          ...item,
          createdAt: serverTimestamp(),
        });
      }
      setStatus("success");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-20 bg-white p-8 rounded-2xl shadow-lg border border-slate-200 text-center">
      <div className="bg-blue-50 w-20 h-20 mx-auto rounded-full flex items-center justify-center text-blue-600 mb-6">
        <Database size={40} />
      </div>
      <h1 className="text-3xl font-black text-slate-800 mb-2">Database Injector</h1>
      <p className="text-slate-500 mb-8">Inject the professional catalog directly into Firebase.</p>
      
      {status === "idle" && (
        <button onClick={runSeeder} className="bg-[#0f3b5f] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#0a2944] transition-colors">
          Inject B2B Catalog Now
        </button>
      )}

      {status === "loading" && (
        <div className="flex flex-col items-center gap-4 text-blue-600 font-bold">
          <Loader2 size={32} className="animate-spin" />
          Writing to Firebase...
        </div>
      )}

      {status === "success" && (
        <div className="flex flex-col items-center gap-4 text-emerald-600 font-bold">
          <CheckCircle2 size={40} />
          Database populated! You can return to the dashboard.
        </div>
      )}
    </div>
  );
}