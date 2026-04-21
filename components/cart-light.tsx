"use client"

import { useRouter } from "next/navigation"
import { useCart } from "@/lib/cart-context"
import Header from "@/components/header"
import FooterLight from "@/components/footer-light"
import { Button } from "@/components/ui/button"
import { Trash2, ArrowLeft, Eye, Headphones, Minus, Plus, CreditCard } from "lucide-react"
import Link from "next/link"

export default function CartLight() {
    const { items, removeFromCart, updateQuantity, clearCart, total } = useCart()
    const router = useRouter()

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-white text-zinc-900 flex flex-col font-sans selection:bg-zinc-200">
                <Header />

                <div className="container mx-auto px-4 py-20 flex-1 flex flex-col items-center justify-center relative overflow-hidden">
                    {/* Background grid */}
                    <div className="absolute inset-0 pointer-events-none opacity-[0.4] bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:40px_40px]" />

                    <div className="relative z-10 flex flex-col items-center gap-6 animate-in fade-in zoom-in duration-700">
                        {/* Creative 'Eyes with Headphones' Composition */}
                        <div className="relative w-40 h-40 flex items-center justify-center opacity-80 hover:scale-105 transition-all duration-700">
                            {/* Headphones */}
                            <Headphones size={160} strokeWidth={1} className="text-zinc-400 absolute inset-0" />

                            {/* Eyes (positioned to look like a face wearing headphones) */}
                            <div className="flex gap-8 mt-4">
                                <Eye size={32} strokeWidth={1.5} className="text-zinc-600 animate-pulse" />
                                <Eye size={32} strokeWidth={1.5} className="text-zinc-600 animate-pulse delay-75" />
                            </div>
                        </div>

                        <div className="text-center space-y-2">
                            <h2 className="text-4xl md:text-5xl font-black text-zinc-900 tracking-tighter uppercase select-none">
                                Cart Empty
                            </h2>
                            <p className="text-zinc-500 font-mono text-sm tracking-widest">
                                Start configuring your workstation.
                            </p>
                        </div>

                        <Link href="/">
                            <Button className="mt-8 bg-black text-white hover:bg-zinc-800 rounded-full px-8 py-6 font-bold tracking-wide transition-transform hover:scale-105 shadow-xl">
                                Start Building
                            </Button>
                        </Link>
                    </div>
                </div>
                <FooterLight />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-white text-zinc-900 flex flex-col font-sans selection:bg-zinc-200">
            <Header />

            <div className="container mx-auto px-4 py-24 flex-1 relative z-10"> {/* Increased top padding for spacing */}
                <div className="flex items-center justify-between mb-12 border-b border-zinc-200 pb-6">
                    <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-black">
                        Cart
                        <span className="text-zinc-400 ml-4 text-2xl font-medium align-middle">({items.length} Items)</span>
                    </h1>

                    <Link href="/" className="group flex items-center gap-2 text-zinc-500 hover:text-black transition-colors">
                        <div className="w-8 h-8 rounded-full border border-zinc-200 flex items-center justify-center group-hover:border-black transition-colors">
                            <ArrowLeft className="w-4 h-4" />
                        </div>
                        <span className="text-sm font-bold uppercase tracking-wider">Continue Shopping</span>
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Cart Items List */}
                    <div className="lg:col-span-2 space-y-6">
                        {items.map((item) => (
                            <div
                                key={item.product.id}
                                className="group relative bg-zinc-50 border border-zinc-200 rounded-2xl p-6 flex gap-6 overflow-hidden transition-all hover:border-zinc-400 hover:shadow-lg hover:bg-white"
                            >

                                {/* Product Image */}
                                <div className="relative w-32 h-32 bg-white rounded-xl flex items-center justify-center shrink-0 border border-zinc-100">
                                    <img
                                        src={item.product.image || "/placeholder.svg"}
                                        alt={item.product.name}
                                        className="w-24 h-24 object-contain group-hover:scale-110 transition-transform duration-500"
                                    />
                                </div>

                                {/* Details */}
                                <div className="flex-1 flex flex-col justify-between relative z-10">
                                    <div>
                                        <div className="flex justify-between items-start">
                                            <h3 className="font-bold text-xl text-zinc-900 group-hover:text-black transition-colors line-clamp-1">{item.product.name}</h3>
                                            <p className="font-mono text-zinc-600 font-bold text-lg">₹{(item.product.price * item.quantity).toLocaleString()}</p>
                                        </div>
                                        <p className="text-sm text-zinc-500 font-medium uppercase tracking-wider mt-1">{item.product.category}</p>
                                    </div>

                                    <div className="flex items-center justify-between mt-4">
                                        {/* Quantity Control */}
                                        <div className="flex items-center gap-4 bg-white rounded-full p-1 border border-zinc-200 shadow-sm">
                                            <button
                                                onClick={() => updateQuantity(item.product.id, Math.max(0, item.quantity - 1))}
                                                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-zinc-100 transition-colors text-zinc-400 hover:text-black"
                                            >
                                                <Minus size={14} />
                                            </button>
                                            <span className="w-4 text-center font-mono font-bold text-sm text-zinc-700">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-zinc-100 transition-colors text-zinc-400 hover:text-black"
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>

                                        {/* Remove Button */}
                                        <button
                                            onClick={() => removeFromCart(item.product.id)}
                                            className="text-zinc-400 hover:text-red-600 transition-colors flex items-center gap-2 text-xs font-bold uppercase tracking-wider group/trash"
                                        >
                                            <span className="opacity-0 group-hover/trash:opacity-100 transition-opacity -translate-x-2 group-hover/trash:translate-x-0">Remove</span>
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Order Summary */}
                    <div className="relative">
                        <div className="sticky top-24">
                            <div className="bg-zinc-50 border border-zinc-200 rounded-3xl p-8 shadow-sm">
                                <h2 className="text-2xl font-black mb-8 uppercase tracking-tight flex items-center gap-2 text-zinc-900">
                                    Summary
                                    <div className="h-px flex-1 bg-zinc-200 ml-4"></div>
                                </h2>

                                <div className="space-y-4 mb-8 text-sm">
                                    <div className="flex justify-between text-zinc-500">
                                        <span>Subtotal</span>
                                        <span className="font-mono text-zinc-900 font-bold">₹{total.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-zinc-500">
                                        <span>Shipping</span>
                                        <span className="text-emerald-600 font-bold">Free</span>
                                    </div>
                                    <div className="flex justify-between text-zinc-500">
                                        <span>Taxes</span>
                                        <span className="font-mono text-zinc-900 font-bold">₹{(total * 0.1).toLocaleString()}</span>
                                    </div>
                                </div>

                                <div className="border-t border-zinc-200 pt-6 mb-8">
                                    <div className="flex justify-between items-end">
                                        <span className="text-zinc-500 font-bold text-sm uppercase tracking-widest">Total</span>
                                        <span className="text-3xl font-black font-mono text-zinc-900">
                                            ₹{(total * 1.1).toLocaleString()}
                                        </span>
                                    </div>
                                </div>

                                <Button className="w-full h-14 bg-black text-white hover:bg-zinc-800 rounded-xl font-bold text-lg tracking-wide transition-transform hover:scale-[1.02] flex items-center justify-center gap-3 shadow-lg">
                                    <CreditCard size={20} />
                                    Checkout Now
                                </Button>

                                <p className="text-center text-xs text-zinc-400 mt-4 font-medium flex items-center justify-center gap-1">
                                    Secure Encrypted Transaction
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <FooterLight />
        </div>
    )
}
