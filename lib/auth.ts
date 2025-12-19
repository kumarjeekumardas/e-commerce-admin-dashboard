import type { AuthResponse } from "./types"

const TOKEN_KEY = "admin_token"
const USER_KEY = "admin_user"

export const authService = {
  setAuth(authData: AuthResponse) {
    if (typeof window !== "undefined") {
      localStorage.setItem(TOKEN_KEY, authData.token)
      localStorage.setItem(USER_KEY, JSON.stringify(authData.user))
    }
  },

  getToken(): string | null {
    if (typeof window !== "undefined") {
      return localStorage.getItem(TOKEN_KEY)
    }
    return null
  },

  getUser() {
    if (typeof window !== "undefined") {
      const user = localStorage.getItem(USER_KEY)
      return user ? JSON.parse(user) : null
    }
    return null
  },

  isAuthenticated(): boolean {
    return !!this.getToken()
  },

  logout() {
    if (typeof window !== "undefined") {
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(USER_KEY)
    }
  },
}
