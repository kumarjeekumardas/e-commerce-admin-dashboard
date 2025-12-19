import type { Product, ProductsResponse, DashboardStats, AuthResponse } from "./types"

// Mock delay to simulate API latency
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// Mock Products Data
const mockProducts: Product[] = [
  {
    id: "prod_001",
    name: "Wireless Headphones",
    price: 199.99,
    stock: 25,
    category: "Electronics",
    description: "Noise cancelling wireless headphones with premium sound quality",
    image: "/wireless-headphones.png",
    createdAt: "2024-01-15T10:30:00Z",
  },
  {
    id: "prod_002",
    name: "Smart Watch",
    price: 299.99,
    stock: 15,
    category: "Electronics",
    description: "Feature-rich smartwatch with health tracking",
    image: "/smartwatch-lifestyle.png",
    createdAt: "2024-01-16T14:20:00Z",
  },
  {
    id: "prod_003",
    name: "Laptop Stand",
    price: 49.99,
    stock: 50,
    category: "Accessories",
    description: "Ergonomic aluminum laptop stand",
    image: "/laptop-stand.png",
    createdAt: "2024-01-17T09:15:00Z",
  },
  {
    id: "prod_004",
    name: "Mechanical Keyboard",
    price: 129.99,
    stock: 8,
    category: "Electronics",
    description: "RGB mechanical keyboard with premium switches",
    image: "/mechanical-keyboard.png",
    createdAt: "2024-01-18T11:45:00Z",
  },
  {
    id: "prod_005",
    name: "USB-C Hub",
    price: 79.99,
    stock: 30,
    category: "Accessories",
    description: "7-in-1 USB-C hub with multiple ports",
    image: "/usb-hub.png",
    createdAt: "2024-01-19T16:00:00Z",
  },
  {
    id: "prod_006",
    name: "Webcam HD",
    price: 89.99,
    stock: 20,
    category: "Electronics",
    description: "1080p HD webcam with auto-focus",
    image: "/classic-webcam.png",
    createdAt: "2024-01-20T13:30:00Z",
  },
  {
    id: "prod_007",
    name: "Phone Case",
    price: 24.99,
    stock: 5,
    category: "Accessories",
    description: "Protective phone case with premium finish",
    image: "/colorful-phone-case-display.png",
    createdAt: "2024-01-21T10:10:00Z",
  },
  {
    id: "prod_008",
    name: "Portable SSD",
    price: 149.99,
    stock: 12,
    category: "Storage",
    description: "1TB portable SSD with fast transfer speeds",
    image: "/portable-ssd.jpg",
    createdAt: "2024-01-22T15:20:00Z",
  },
]

export const mockApi = {
  // Authentication
  async login(email: string, password: string): Promise<AuthResponse> {
    await delay(800)

    // Simple mock validation
    if (email === "admin@example.com" && password === "admin123") {
      return {
        token: "mock_jwt_token_" + Date.now(),
        user: {
          id: "user_001",
          email: "admin@example.com",
          name: "Admin User",
        },
      }
    }

    throw new Error("Invalid credentials")
  },

  // Dashboard Stats
  async getDashboardStats(): Promise<DashboardStats> {
    await delay(600)

    return {
      totalProducts: mockProducts.length,
      todayOrders: 24,
      monthlyRevenue: 12540.75,
      lowStockProducts: mockProducts.filter((p) => p.stock < 10).length,
    }
  },

  // Products
  async getProducts(page = 1, limit = 10, search?: string): Promise<ProductsResponse> {
    await delay(500)

    let filteredProducts = [...mockProducts]

    if (search) {
      const searchLower = search.toLowerCase()
      filteredProducts = filteredProducts.filter(
        (p) => p.name.toLowerCase().includes(searchLower) || p.category.toLowerCase().includes(searchLower),
      )
    }

    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex)

    return {
      products: paginatedProducts,
      total: filteredProducts.length,
      page,
      limit,
    }
  },

  async getProductById(id: string): Promise<Product> {
    await delay(400)

    const product = mockProducts.find((p) => p.id === id)
    if (!product) {
      throw new Error("Product not found")
    }

    return product
  },

  async createProduct(product: Omit<Product, "id" | "createdAt">): Promise<Product> {
    await delay(700)

    const newProduct: Product = {
      ...product,
      id: `prod_${String(mockProducts.length + 1).padStart(3, "0")}`,
      createdAt: new Date().toISOString(),
    }

    mockProducts.push(newProduct)
    return newProduct
  },

  async updateProduct(id: string, updates: Partial<Product>): Promise<Product> {
    await delay(700)

    const index = mockProducts.findIndex((p) => p.id === id)
    if (index === -1) {
      throw new Error("Product not found")
    }

    mockProducts[index] = { ...mockProducts[index], ...updates }
    return mockProducts[index]
  },

  async deleteProduct(id: string): Promise<void> {
    await delay(500)

    const index = mockProducts.findIndex((p) => p.id === id)
    if (index === -1) {
      throw new Error("Product not found")
    }

    mockProducts.splice(index, 1)
  },
}
