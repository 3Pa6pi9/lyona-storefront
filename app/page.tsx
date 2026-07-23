import ProductList from "../components/ProductList";
import SeedDatabase from "../components/SeedDatabase";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* ... your existing Navbar and Hero section ... */}
      
      <section className="py-12 max-w-6xl mx-auto">
        <h2 className="text-3xl font-black text-[#0f3b5f] mb-8 text-center">Live Inventory Catalog</h2>
        <ProductList />
        
        {/* TEMPORARY: Remove this before showing to clients! */}
        <SeedDatabase />
      </section>
    </main>
  );
}