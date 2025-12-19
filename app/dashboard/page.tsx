"use client"

import { useEffect, useState } from "react"
import { Package, ShoppingCart, DollarSign, AlertCircle } from "lucide-react"
import { mockApi } from "@/lib/mock-api"
import type { DashboardStats, Product } from "@/lib/types"
import { StatCard } from "@/components/dashboard/stat-card"
import { RevenueChart } from "@/components/dashboard/revenue-chart"
import { RecentProducts } from "@/components/dashboard/recent-products"
import { DashboardSkeleton } from "@/components/dashboard/loading-skeleton"
import { useAuth } from "@/hooks/use-auth"

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const { isLoading: authLoading } = useAuth(true)

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        setIsLoading(true)
        const [statsData, productsData] = await Promise.all([mockApi.getDashboardStats(), mockApi.getProducts(1, 10)])
        setStats(statsData)
        setProducts(productsData.products)
      } catch (err) {
        setError("Failed to load dashboard data")
        console.error(err)
      } finally {
        setIsLoading(false)
      }
    }

    if (!authLoading) {
      fetchDashboardData()
    }
  }, [authLoading])

  if (authLoading || isLoading) {
    return <DashboardSkeleton />
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-[400px]">
        <div className="text-center space-y-2">
          <AlertCircle className="h-8 w-8 text-destructive mx-auto" />
          <p className="text-sm text-muted-foreground">{error}</p>
        </div>
      </div>
    )
  }

  if (!stats) return null

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground">Welcome back! Here's your store overview.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Products"
          value={stats.totalProducts}
          description="Active inventory items"
          icon={Package}
          trend={{ value: 12.5, isPositive: true }}
        />
        <StatCard
          title="Today's Orders"
          value={stats.todayOrders}
          description="Orders received today"
          icon={ShoppingCart}
          trend={{ value: 8.2, isPositive: true }}
        />
        <StatCard
          title="Monthly Revenue"
          value={`$${stats.monthlyRevenue.toLocaleString()}`}
          description="Revenue this month"
          icon={DollarSign}
          trend={{ value: 15.3, isPositive: true }}
        />
        <StatCard
          title="Low Stock Items"
          value={stats.lowStockProducts}
          description="Products need restocking"
          icon={AlertCircle}
          trend={{ value: 3.1, isPositive: false }}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <RevenueChart />
        <RecentProducts products={products} />
      </div>
    </div>
  )
}
