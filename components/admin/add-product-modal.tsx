"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Upload, Plus, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/lib/auth-context"
import { toast } from "sonner"

interface AddProductModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

export default function AddProductModal({ isOpen, onClose, onSuccess }: AddProductModalProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    category: "CPU",
    price: "",
    quantity: "10",
    image: "",
    description: ""
  })
  const { token } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
          quantity: Number(formData.quantity),
          inStock: Number(formData.quantity) > 0
        }),
      })

      if (!res.ok) throw new Error("Failed to add product")

      toast.success("Product added successfully")
      onSuccess()
      onClose()
      setFormData({ name: "", category: "CPU", price: "", quantity: "10", image: "", description: "" })
    } catch (err) {
      toast.error("Error adding product")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-xl bg-white rounded-[32px] shadow-2xl overflow-hidden"
          >
            <div className="p-8 border-b border-zinc-100 flex justify-between items-center bg-zinc-50/50">
              <div>
                <h2 className="text-2xl font-black tracking-tight">Add New Product</h2>
                <p className="text-zinc-500 text-sm font-medium">Create a new entry in your inventory</p>
              </div>
              <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full hover:bg-zinc-200">
                <X size={20} />
              </Button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Product Name</label>
                  <Input 
                    required
                    placeholder="e.g. RTX 4090"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="h-12 bg-zinc-50 border-none rounded-xl font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Category</label>
                  <select 
                    value={formData.category}
                    onChange={e => setFormData({...formData, category: e.target.value})}
                    className="w-full h-12 bg-zinc-50 border-none rounded-xl font-medium px-4 outline-none focus:ring-2 focus:ring-zinc-900/5 transition-all text-sm"
                  >
                    <option>CPU</option>
                    <option>GPU</option>
                    <option>RAM</option>
                    <option>SSD</option>
                    <option>Motherboard</option>
                    <option>Cooling</option>
                    <option>PSU</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Price (₹)</label>
                  <Input 
                    required
                    type="number"
                    placeholder="25000"
                    value={formData.price}
                    onChange={e => setFormData({...formData, price: e.target.value})}
                    className="h-12 bg-zinc-50 border-none rounded-xl font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Initial Stock</label>
                  <Input 
                    required
                    type="number"
                    placeholder="10"
                    value={formData.quantity}
                    onChange={e => setFormData({...formData, quantity: e.target.value})}
                    className="h-12 bg-zinc-50 border-none rounded-xl font-medium"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-zinc-400 uppercase tracking-widest">Image URL</label>
                <div className="relative">
                  <Upload className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 w-5 h-5" />
                  <Input 
                    placeholder="https://images.unsplash.com/..."
                    value={formData.image}
                    onChange={e => setFormData({...formData, image: e.target.value})}
                    className="h-12 pl-12 bg-zinc-50 border-none rounded-xl font-medium"
                  />
                </div>
              </div>

              <div className="pt-4 flex gap-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={onClose}
                  className="flex-1 h-14 rounded-2xl font-bold border-zinc-200"
                >
                  Cancel
                </Button>
                <Button 
                  disabled={isLoading}
                  className="flex-[2] h-14 bg-zinc-900 hover:bg-black text-white rounded-2xl font-bold flex gap-2 shadow-xl"
                >
                  {isLoading ? <Loader2 className="animate-spin" /> : <Plus size={20} />}
                  Add Product
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
