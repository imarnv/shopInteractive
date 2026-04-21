"use client"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, ShoppingCart } from "lucide-react"
import type { Product } from "@/lib/products"
import { useState } from "react"
import { useCart } from "@/lib/cart-context"
import { useTheme } from "@/components/theme-provider"

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const [quantity] = useState(1)
  const { addToCart } = useCart()
  const { theme } = useTheme()
  const isLight = theme === "light"

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < Math.floor(rating)
          ? "fill-pink-500 text-pink-500"
          : isLight ? "text-zinc-300" : "text-zinc-700"}`}
      />
    ))
  }

  const handleAddToCart = () => {
    addToCart(product, quantity)
  }

  return (
    <Card className={`group relative overflow-hidden rounded-2xl transition-all duration-500 hover:shadow-2xl h-full flex flex-col ${isLight
      ? "bg-white border text-zinc-900 border-zinc-200 hover:border-zinc-400 hover:shadow-zinc-300/50"
      : "bg-black/40 backdrop-blur-md border border-zinc-800/50 hover:border-pink-500/30 hover:shadow-pink-500/10"
      }`}>
      {/* Image Container */}
      <div className={`relative h-56 overflow-hidden ${isLight ? "bg-zinc-50" : "bg-gradient-to-b from-zinc-900 to-black"
        }`}>
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        {/* Subtle overlay gradient */}
        <div className={`absolute inset-0 bg-gradient-to-t opacity-40 ${isLight ? "from-white/10 to-transparent" : "from-black via-transparent to-transparent"
          }`} />

        {/* Out of Stock Overlay */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center">
            <span className="text-2xl font-bold text-zinc-500 tracking-wider">OUT OF STOCK</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 md:p-6 space-y-4 flex-1 flex flex-col">
        {/* Category Badge - Pill style */}
        <Badge
          variant="secondary"
          className={`w-fit rounded-full text-xs font-medium backdrop-blur-sm ${isLight
            ? "bg-zinc-100 text-zinc-600 border border-zinc-200"
            : "bg-zinc-900/70 border-zinc-700 text-zinc-300"
            }`}
        >
          {product.category}
        </Badge>

        {/* Title */}
        <h3 className={`font-bold text-lg md:text-xl line-clamp-2 transition-colors duration-300 ${isLight
          ? "text-zinc-900 group-hover:text-black"
          : "text-white group-hover:text-pink-400"
          }`}>
          {product.name}
        </h3>

        {/* Price */}
        <p className={`text-2xl md:text-3xl font-extrabold ${isLight
          ? "text-zinc-900"
          : "bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 bg-clip-text text-transparent"
          }`}>
          ₹{product.price.toLocaleString()}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex gap-0.5">{renderStars(product.rating)}</div>
          <span className={`text-sm font-medium ml-1 ${isLight ? "text-zinc-500" : "text-zinc-400"}`}>{product.rating.toFixed(1)}</span>
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-2 gap-3 mt-auto pt-2">
          {Object.entries(product.specs).map(([key, value]) => (
            <div
              key={key}
              className={`rounded-xl px-4 py-3 backdrop-blur-sm transition-all ${isLight
                ? "bg-zinc-50 border border-zinc-200 group-hover:border-zinc-300"
                : "bg-zinc-900/50 border border-zinc-800/70 group-hover:border-pink-500/20"
                }`}
            >
              <p className="text-xs text-zinc-500 uppercase tracking-wider font-medium">
                {key.replace(/_/g, " ")}
              </p>
              <p className={`text-sm font-bold mt-1 truncate ${isLight ? "text-zinc-800" : "text-white"}`}>
                {value}
              </p>
            </div>
          ))}
        </div>

        {/* Add to Cart Button */}
        <Button
          onClick={handleAddToCart}
          disabled={!product.inStock}
          className={`w-full mt-4 rounded-full font-bold text-lg py-6 transition-all duration-300 ${product.inStock
            ? isLight
              ? "bg-black hover:bg-zinc-800 text-white shadow-lg hover:shadow-xl hover:scale-105"
              : "bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white shadow-lg shadow-pink-600/30 hover:shadow-pink-500/40 hover:scale-105"
            : "bg-zinc-800/50 text-zinc-600 cursor-not-allowed"
            }`}
        >
          <ShoppingCart className="w-5 h-5 mr-2" />
          {product.inStock ? "Add to Cart" : "Unavailable"}
        </Button>
      </div>

      {/* Optional subtle corner glow on hover (Dark mode only) */}
      {!isLight && (
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700">
          <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl" />
        </div>
      )}
    </Card>
  )
}