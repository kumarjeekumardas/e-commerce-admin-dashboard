"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import type { Product } from "@/lib/types"

interface RecentProductsProps {
  products: Product[]
}

export function RecentProducts({ products }: RecentProductsProps) {
  const recentProducts = products.slice(0, 5)

  return (
    <Card className="col-span-full lg:col-span-1">
      <CardHeader>
        <CardTitle>Recent Products</CardTitle>
        <CardDescription>Latest products added to inventory</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentProducts.map((product) => (
            <div key={product.id} className="flex items-center gap-4">
              <Avatar className="h-10 w-10">
                <AvatarImage src={product.image || "/placeholder.svg"} alt={product.name} />
                <AvatarFallback>{product.name[0]}</AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-none">{product.name}</p>
                <p className="text-sm text-muted-foreground">{product.category}</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <Badge variant={product.stock < 10 ? "destructive" : "secondary"} className="text-xs">
                  Stock: {product.stock}
                </Badge>
                <span className="text-sm font-medium">${product.price}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
