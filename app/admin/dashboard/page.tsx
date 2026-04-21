"use client"

import { useState, useEffect } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { LayoutDashboard, Package, BarChart3, Settings, LogOut, Plus, Search, Filter, Edit2, Trash2, MoreVertical, LayoutGrid, List } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { useAuth } from "@/lib/auth-context"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import AdminProducts from "@/components/admin/admin-products"
import AdminEarnings from "@/components/admin/admin-earnings"
import AddProductModal from "@/components/admin/add-product-modal"

export default function AdminDashboard() {
  const { user, logout } = useAuth()
  const [activeTab, setActiveTab] = useState("products")
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  return (
    <div className="min-h-screen bg-zinc-50 flex font-sans text-zinc-900">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-zinc-200 flex flex-col fixed h-full z-20">
        <div className="p-6 border-b border-zinc-100 italic">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center">
              <LayoutDashboard className="w-5 h-5 text-white" />
            </div>
            <span className="font-black text-xl tracking-tighter">MC Admin</span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <SidebarItem 
            icon={<Package size={20} />} 
            label="Inventory" 
            active={activeTab === "products"} 
            onClick={() => setActiveTab("products")}
          />
          <SidebarItem 
            icon={<BarChart3 size={20} />} 
            label="Earnings" 
            active={activeTab === "earnings"} 
            onClick={() => setActiveTab("earnings")}
          />
          <SidebarItem 
            icon={<Settings size={20} />} 
            label="Settings" 
            active={activeTab === "settings"} 
            onClick={() => setActiveTab("settings")}
          />
        </nav>

        <div className="p-4 border-t border-zinc-100">
          <div className="p-4 bg-zinc-50 rounded-2xl mb-4">
            <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1">Logged as</p>
            <p className="text-sm font-bold truncate">{user?.email}</p>
          </div>
          <Button 
            variant="ghost" 
            className="w-full justify-start gap-3 text-red-500 hover:text-red-600 hover:bg-red-50 rounded-xl font-bold"
            onClick={logout}
          >
            <LogOut size={20} />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-black tracking-tight capitalize">{activeTab}</h1>
            <p className="text-zinc-500 font-medium mt-1">Manage your store operations and data</p>
          </div>
          <div className="flex items-center gap-4">
            <Button 
              onClick={() => setIsAddModalOpen(true)}
              className="bg-zinc-900 hover:bg-black text-white rounded-xl px-6 font-bold shadow-xl flex gap-2"
            >
              <Plus size={20} />
              Add Product
            </Button>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === "products" && <AdminProducts key={refreshKey} />}
            {activeTab === "earnings" && <AdminEarnings />}
            {activeTab === "settings" && (
              <Card className="p-10 border-none shadow-sm rounded-[32px] flex flex-col items-center justify-center text-center">
                <Settings size={48} className="text-zinc-200 mb-4" />
                <h3 className="text-xl font-bold">System Settings</h3>
                <p className="text-zinc-500 mt-2">Manage API keys, environment variables, and account info.</p>
              </Card>
            )}
          </motion.div>
        </AnimatePresence>

        <AddProductModal 
          isOpen={isAddModalOpen} 
          onClose={() => setIsAddModalOpen(false)} 
          onSuccess={() => setRefreshKey(prev => prev + 1)}
        />
      </main>
    </div>
  )
}

function SidebarItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${
        active 
          ? "bg-zinc-900 text-white shadow-lg" 
          : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
      }`}
    >
      {icon}
      <span>{label}</span>
      {active && (
        <motion.div layoutId="active-pill" className="ml-auto w-1.5 h-1.5 bg-white rounded-full" />
      )}
    </button>
  )
}
