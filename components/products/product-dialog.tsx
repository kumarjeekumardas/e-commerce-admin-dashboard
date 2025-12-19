"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import type { Product } from "@/lib/types"

interface ProductDialogProps {
  product: Product | null
  open: boolean
  onClose: () => void
}

export function ProductDialog({ product, open, onClose }: ProductDialogProps) {
  if (!product) return null

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Product Details</DialogTitle>
          <DialogDescription>View complete information about this product</DialogDescription>
        </DialogHeader>
        <div className="space-y-6">
          <div className="aspect-video relative rounded-lg overflow-hidden bg-muted">
            <img src={product.image || "/placeholder.svg"} alt={product.name} className="object-cover w-full h-full" />
          </div>
          <div className="grid gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Product Name</p>
              <p className="text-lg font-semibold">{product.name}</p>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Price</p>
                <p className="text-lg font-semibold">${product.price.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Stock</p>
                <p className="text-lg font-semibold">{product.stock} units</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Category</p>
                <p className="text-lg font-semibold">{product.category}</p>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Description</p>
              <p className="text-sm leading-relaxed mt-1">{product.description}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Product ID</p>
              <p className="font-mono text-sm">{product.id}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Created At</p>
              <p className="text-sm">{new Date(product.createdAt).toLocaleString()}</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
