"use client"

import { useState, useEffect } from "react"
import { Search, Filter, Edit2, Trash2, LayoutGrid, List, MessageSquare, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"
import { useAuth } from "@/lib/auth-context"
import { toast } from "sonner"

export default function AdminProducts() {
  const [products, setProducts] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [search, setSearch] = useState("")
  const { token } = useAuth()

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/products")
      const data = await res.json()
      setProducts(data)
    } catch (err) {
      console.error("Failed to fetch products:", err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return
    
    try {
      const res = await fetch(`/api/products?id=${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      })
      if (res.ok) {
        setProducts(products.filter(p => p._id !== id))
        toast.success("Product deleted successfully")
      }
    } catch (err) {
      toast.error("Failed to delete product")
    }
  }

  const updateQuantity = async (id: string, newQuantity: number) => {
    try {
      const res = await fetch("/api/products", {
        method: "PUT",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify({ id, quantity: newQuantity, inStock: newQuantity > 0 }),
      })
      if (res.ok) {
        setProducts(products.map(p => p._id === id ? { ...p, quantity: newQuantity, inStock: newQuantity > 0 } : p))
        toast.success("Quantity updated")
      }
    } catch (err) {
      toast.error("Update failed")
    }
  }

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4 bg-white p-4 rounded-2xl shadow-sm border border-zinc-100">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 w-5 h-5" />
          <Input 
            placeholder="Search inventory..." 
            className="pl-12 h-12 bg-zinc-50 border-none rounded-xl font-medium"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Button variant="outline" className="h-12 px-6 rounded-xl border-zinc-200 gap-2 font-bold">
          <Filter size={18} />
          Filters
        </Button>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-3xl overflow-hidden border border-zinc-100 shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-zinc-50 border-b border-zinc-100">
              <th className="px-6 py-4 text-xs font-black text-zinc-400 uppercase tracking-widest">Product</th>
              <th className="px-6 py-4 text-xs font-black text-zinc-400 uppercase tracking-widest">Category</th>
              <th className="px-6 py-4 text-xs font-black text-zinc-400 uppercase tracking-widest">Price</th>
              <th className="px-6 py-4 text-xs font-black text-zinc-400 uppercase tracking-widest">Stock</th>
              <th className="px-6 py-4 text-xs font-black text-zinc-400 uppercase tracking-widest">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-50">
            {products
              .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
              .map((product) => (
              <tr key={product._id} className="hover:bg-zinc-50/50 transition-colors">
                <td className="px-6 py-5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-zinc-100 overflow-hidden flex-shrink-0">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="font-bold text-zinc-900">{product.name}</p>
                      <p className="text-xs text-zinc-500">ID: {product._id.slice(-6)}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className="px-3 py-1 rounded-full bg-zinc-100 text-zinc-600 text-xs font-black uppercase">
                    {product.category}
                  </span>
                </td>
                <td className="px-6 py-5 font-bold">
                  ₹{product.price.toLocaleString()}
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => updateQuantity(product._id, Math.max(0, product.quantity - 1))}
                      className="w-8 h-8 rounded-lg bg-zinc-100 flex items-center justify-center hover:bg-zinc-200 transition-colors"
                    >-</button>
                    <span className={`min-w-[2ch] text-center font-bold ${product.quantity < 5 ? "text-red-500" : "text-zinc-600"}`}>
                      {product.quantity}
                    </span>
                    <button 
                      onClick={() => updateQuantity(product._id, product.quantity + 1)}
                      className="w-8 h-8 rounded-lg bg-zinc-100 flex items-center justify-center hover:bg-zinc-200 transition-colors"
                    >+</button>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-zinc-900 rounded-xl">
                      <Edit2 size={18} />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="text-zinc-400 hover:text-red-500 rounded-xl"
                      onClick={() => handleDelete(product._id)}
                    >
                      <Trash2 size={18} />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
