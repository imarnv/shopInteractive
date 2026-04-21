"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star } from "lucide-react"
import type { Product } from "@/lib/ai-recommendations"

interface ProductDetailsModalProps {
  product: Product | null
  isOpen: boolean
  onClose: () => void
}

export default function ProductDetailsModal({ product, isOpen, onClose }: ProductDetailsModalProps) {
  if (!product) return null

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < Math.floor(rating) ? "fill-accent text-accent" : "text-muted-foreground"}`}
      />
    ))
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{product.name}</DialogTitle>
          <DialogDescription>Detailed specifications and information</DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Image */}
          <div className="w-full h-80 rounded-lg overflow-hidden bg-muted">
            <img src={product.image || "/placeholder.svg"} alt={product.name} className="w-full h-full object-cover" />
          </div>

          {/* Price & Rating */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-3xl font-bold text-primary">${product.price.toLocaleString()}</p>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex gap-1">{renderStars(product.rating)}</div>
                <span className="text-sm text-muted-foreground">{product.rating}/5 Rating</span>
              </div>
            </div>
            <Button variant="outline" size="lg">
              Buy Now
            </Button>
          </div>

          {/* Description */}
          <div>
            <h3 className="font-semibold mb-2">Why This Product?</h3>
            <p className="text-muted-foreground">{product.reason}</p>
          </div>

          {/* Specs Grid */}
          <div>
            <h3 className="font-semibold mb-4">Detailed Specifications</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="border border-border rounded-lg p-4">
                <p className="text-sm text-muted-foreground font-medium mb-2">Processor</p>
                <p className="font-semibold">{product.specs.processor}</p>
              </div>
              <div className="border border-border rounded-lg p-4">
                <p className="text-sm text-muted-foreground font-medium mb-2">RAM</p>
                <p className="font-semibold">{product.specs.ram}</p>
              </div>
              <div className="border border-border rounded-lg p-4">
                <p className="text-sm text-muted-foreground font-medium mb-2">Storage</p>
                <p className="font-semibold">{product.specs.storage}</p>
              </div>
              <div className="border border-border rounded-lg p-4">
                <p className="text-sm text-muted-foreground font-medium mb-2">Display</p>
                <p className="font-semibold">{product.specs.display}</p>
              </div>
              <div className="border border-border rounded-lg p-4">
                <p className="text-sm text-muted-foreground font-medium mb-2">Budget Range</p>
                <p className="font-semibold">{product.specs.budget}</p>
              </div>
              {product.specs.gpu && (
                <div className="border border-border rounded-lg p-4">
                  <p className="text-sm text-muted-foreground font-medium mb-2">GPU</p>
                  <p className="font-semibold">{product.specs.gpu}</p>
                </div>
              )}
            </div>
          </div>

          {/* Best For */}
          {product.bestFor.length > 0 && (
            <div>
              <h3 className="font-semibold mb-3">Best For</h3>
              <div className="flex flex-wrap gap-2">
                {product.bestFor.map((use) => (
                  <Badge key={use} variant="secondary" className="px-3 py-1">
                    {use}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="pt-4 border-t border-border flex gap-3">
            <Button className="flex-1" size="lg">
              Add to Comparison
            </Button>
            <Button variant="outline" size="lg" className="flex-1 bg-transparent">
              Share
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
