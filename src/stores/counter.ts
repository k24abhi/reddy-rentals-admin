import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { AdminUser } from '@/types'
import { apiService } from '@/services/api'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<AdminUser | null>(null)
  const token = ref<string | null>(localStorage.getItem('admin_token'))
  const isAuthenticated = ref(!!token.value)

  async function login(email: string, password: string) {
    try {
      const response = await apiService.login(email, password)
      if (response.success) {
        token.value = response.data.token
        user.value = response.data.user
        isAuthenticated.value = true
        localStorage.setItem('admin_token', response.data.token)
        return { success: true }
      }
      return { success: false, error: response.error }
    } catch (error) {
      return { success: false, error: 'Login failed' }
    }
  }

  function logout() {
    token.value = null
    user.value = null
    isAuthenticated.value = false
    apiService.logout()
  }

  return { 
    user, 
    token, 
    isAuthenticated, 
    login, 
    logout 
  }
})
