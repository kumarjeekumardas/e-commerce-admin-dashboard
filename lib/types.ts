export interface Product {
  id: string
  name: string
  price: number
  stock: number
  category: string
  description: string
  image: string
  createdAt: string
}

export interface ProductsResponse {
  products: Product[]
  total: number
  page: number
  limit: number
}

export interface DashboardStats {
  totalProducts: number
  todayOrders: number
  monthlyRevenue: number
  lowStockProducts: number
}

export interface AuthResponse {
  token: string
  user: {
    id: string
    email: string
    name: string
  }
}

export interface LoginCredentials {
  email: string
  password: string
}
