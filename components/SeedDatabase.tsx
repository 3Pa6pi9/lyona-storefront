"use client";

import { db } from "../lib/firebase";
import { collection, doc, setDoc } from "firebase/firestore";
import { useState } from "react";

const dummyData = [
  { id: "st-100", name: "Structural I-Beam (6m)", category: "Steel", price: 120, stock: 450, unit: "piece", description: "High-grade carbon steel for heavy load bearing.", isActive: true },
  { id: "cem-50", name: "Portland Cement (50kg)", category: "Binders", price: 12.50, stock: 1200, unit: "bag", description: "Standard Type I Portland cement for general construction.", isActive: true },
  { id: "mdf-18", name: "MDF Board (18mm)", category: "Wood", price: 45, stock: 15, unit: "sheet", description: "Smooth finish medium-density fibreboard. 2440x1220mm.", isActive: true },
  { id: "reb-12", name: "Deformed Rebar (12mm)", category: "Steel", price: 8.75, stock: 850, unit: "piece", description: "Ribbed steel reinforcement bar for concrete.", isActive: true }
];

export default function SeedDatabase() {
  const [loading, setLoading] = useState(false);

  async function handleSeed() {
    setLoading(true);
    try {
      for (const product of dummyData) {
        await setDoc(doc(collection(db, "products"), product.id), product);
      }
      alert("Database seeded successfully! Refresh the page.");
    } catch (error) {
      console.error(error);
      alert("Failed to seed. Check console.");
    }
    setLoading(false);
  }

  return (
    <div className="text-center p-8 bg-red-50 border border-red-200 mt-10 rounded-lg max-w-lg mx-auto">
      <h3 className="font-bold text-red-700 mb-2">Developer Tools</h3>
      <p className="text-sm text-red-600 mb-4">Clicking this will populate Firebase with dummy inventory data for the prototype.</p>
      <button onClick={handleSeed} disabled={loading} className="bg-red-600 text-white px-4 py-2 rounded font-bold hover:bg-red-700">
        {loading ? "Seeding..." : "Inject Dummy Data"}
      </button>
    </div>
  );
}