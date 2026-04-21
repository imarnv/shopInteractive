"use client"

import { useState } from "react"
import type { Product } from "@/lib/products"
import { useCart } from "@/lib/cart-context"
import { Button } from "@/components/ui/button"
import { ShoppingCart } from "lucide-react"

interface ChatProductCardProps {
    product: Product
}

export function ChatProductCard({ product }: ChatProductCardProps) {
    const { addToCart } = useCart()
    const [isHovered, setIsHovered] = useState(false)

    const handleAddToCart = () => {
        addToCart(product, 1)
    }

    return (
        <div
            className="relative group flex flex-col sm:flex-row w-full bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden transition-all duration-300 hover:border-zinc-700 hover:bg-zinc-800/50"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Hover Glow Effect */}
            <div className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
                <div className="absolute -inset-1 blur-xl bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-cyan-500/10 opacity-70" />
            </div>

            {/* Image Section - Slightly larger for better view */}
            <div className="relative w-full sm:w-40 h-48 sm:h-auto flex-shrink-0 bg-black">
                <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                />
            </div>

            {/* Content Section */}
            <div className="flex-1 p-5 flex flex-col justify-between relative z-10 space-y-3">
                <div>
                    {/* Header */}
                    <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-zinc-100 text-base md:text-lg line-clamp-1">{product.name}</h4>
                        <span className="text-cyan-400 font-bold text-base whitespace-nowrap ml-4">
                            ₹{product.price.toLocaleString()}
                        </span>
                    </div>

                    {/* Specs - Expanded List */}
                    <div className="grid grid-cols-2 gap-2 mb-2">
                        {Object.entries(product.specs).slice(0, 4).map(([key, value]) => (
                            <div key={key} className="flex flex-col">
                                <span className="text-[10px] text-zinc-500 uppercase font-semibold tracking-wider">{key.replace(/_/g, " ")}</span>
                                <span className="text-xs sm:text-sm text-zinc-300 font-medium truncate">{value}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Action */}
                <div className="mt-auto pt-2 border-t border-zinc-800/50">
                    <Button
                        onClick={handleAddToCart}
                        disabled={!product.inStock}
                        size="sm"
                        className={`w-full h-9 text-xs font-semibold rounded-lg transition-all ${product.inStock
                            ? "bg-gradient-to-r from-zinc-100 to-zinc-300 hover:from-white hover:to-zinc-200 text-black shadow-lg hover:shadow-cyan-500/10 hover:scale-[1.01]"
                            : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                            }`}
                    >
                        {product.inStock ? (
                            <>
                                <ShoppingCart className="w-3.5 h-3.5 mr-2" />
                                Add to Cart
                            </>
                        ) : (
                            "Out of Stock"
                        )}
                    </Button>
                </div>
            </div>
        </div>
    )
}
