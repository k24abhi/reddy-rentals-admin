import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Permission, AdminUser, PermissionFormData } from '@/types'
import { apiService } from '@/services/api'

export const usePermissionsStore = defineStore('permissions', () => {
  const permissions = ref<Permission[]>([])
  const adminUsers = ref<AdminUser[]>([])
  const loading = ref(false)

  async function fetchPermissions() {
    loading.value = true
    try {
      const response = await apiService.getPermissions()
      if (response.success) {
        permissions.value = response.data
      }
    } catch (error) {
      console.error('Failed to fetch permissions:', error)
    } finally {
      loading.value = false
    }
  }

  async function fetchAdminUsers() {
    loading.value = true
    try {
      const response = await apiService.getAdminUsers()
      if (response.success) {
        adminUsers.value = response.data
      }
    } catch (error) {
      console.error('Failed to fetch admin users:', error)
    } finally {
      loading.value = false
    }
  }

  async function createPermission(data: PermissionFormData) {
    try {
      const response = await apiService.createPermission(data)
      if (response.success) {
        permissions.value.push(response.data)
        return { success: true }
      }
      return { success: false, error: response.error }
    } catch (error) {
      return { success: false, error: 'Failed to create permission' }
    }
  }

  async function updatePermission(id: string, data: Partial<PermissionFormData>) {
    try {
      const response = await apiService.updatePermission(id, data)
      if (response.success) {
        const index = permissions.value.findIndex(permission => permission.id === id)
        if (index !== -1) {
          permissions.value[index] = response.data
        }
        return { success: true }
      }
      return { success: false, error: response.error }
    } catch (error) {
      return { success: false, error: 'Failed to update permission' }
    }
  }

  async function deletePermission(id: string) {
    try {
      const response = await apiService.deletePermission(id)
      if (response.success) {
        permissions.value = permissions.value.filter(permission => permission.id !== id)
        return { success: true }
      }
      return { success: false, error: response.error }
    } catch (error) {
      return { success: false, error: 'Failed to delete permission' }
    }
  }

  async function updateAdminPermissions(userId: string, permissionIds: string[]) {
    try {
      const response = await apiService.updateAdminPermissions(userId, permissionIds)
      if (response.success) {
        const index = adminUsers.value.findIndex(user => user.id === userId)
        if (index !== -1) {
          adminUsers.value[index] = response.data
        }
        return { success: true }
      }
      return { success: false, error: response.error }
    } catch (error) {
      return { success: false, error: 'Failed to update admin permissions' }
    }
  }

  return {
    permissions,
    adminUsers,
    loading,
    fetchPermissions,
    fetchAdminUsers,
    createPermission,
    updatePermission,
    deletePermission,
    updateAdminPermissions
  }
})
