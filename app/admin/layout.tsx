// app/admin/layout.tsx
import Link from "next/link";
import { LayoutDashboard, Package, Truck, Users, Settings, LogOut } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-[#0f3b5f] text-slate-300 flex flex-col justify-between hidden md:flex">
        <div>
          <div className="h-16 flex items-center px-6 bg-[#0a2944] border-b border-[#164b78]">
            <h1 className="text-white text-xl font-black tracking-widest">LYONA <span className="text-[#f08a1c]">SYS</span></h1>
          </div>
          <nav className="p-4 space-y-2">
            <Link href="/admin" className="flex items-center gap-3 px-3 py-2.5 bg-[#164b78] text-white rounded-lg transition-colors">
              <LayoutDashboard size={20} />
              <span className="font-medium text-sm">Dashboard</span>
            </Link>
            <Link href="/admin/inventory" className="flex items-center gap-3 px-3 py-2.5 hover:bg-[#164b78] hover:text-white rounded-lg transition-colors">
              <Package size={20} />
              <span className="font-medium text-sm">Inventory Master</span>
            </Link>
            <Link href="/admin/orders" className="flex items-center gap-3 px-3 py-2.5 hover:bg-[#164b78] hover:text-white rounded-lg transition-colors">
              <Truck size={20} />
              <span className="font-medium text-sm">Logistics & Orders</span>
            </Link>
            <Link href="/admin/customers" className="flex items-center gap-3 px-3 py-2.5 hover:bg-[#164b78] hover:text-white rounded-lg transition-colors">
              <Users size={20} />
              <span className="font-medium text-sm">B2B Clients</span>
            </Link>
          </nav>
        </div>
        <div className="p-4 border-t border-[#164b78]">
          <button className="flex items-center gap-3 px-3 py-2 w-full hover:bg-[#164b78] hover:text-white rounded-lg transition-colors text-left">
            <Settings size={20} />
            <span className="font-medium text-sm">Settings</span>
          </button>
          <button className="flex items-center gap-3 px-3 py-2 w-full hover:bg-red-500/20 hover:text-red-400 rounded-lg transition-colors text-left mt-1">
            <LogOut size={20} />
            <span className="font-medium text-sm">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shadow-sm z-10">
          <h2 className="text-lg font-bold text-slate-800">Inventory Command Center</h2>
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 bg-[#f08a1c] rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm">
              AD
            </div>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <div className="flex-1 overflow-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
}