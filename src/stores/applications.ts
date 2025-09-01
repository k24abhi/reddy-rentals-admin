import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { TenantApplication } from '@/types'
import { apiService } from '@/services/api'

export const useApplicationsStore = defineStore('applications', () => {
  const applications = ref<TenantApplication[]>([])
  const loading = ref(false)
  const currentApplication = ref<TenantApplication | null>(null)
  const pagination = ref({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 0
  })

  async function fetchApplications(page = 1) {
    loading.value = true
    try {
      const response = await apiService.getTenantApplications(page, pagination.value.limit)
      applications.value = response.data
      pagination.value = {
        total: response.total,
        page: response.page,
        limit: response.limit,
        totalPages: response.totalPages
      }
    } catch (error) {
      console.error('Failed to fetch applications:', error)
    } finally {
      loading.value = false
    }
  }

  async function fetchApplication(id: string) {
    loading.value = true
    try {
      const response = await apiService.getTenantApplication(id)
      if (response.success) {
        currentApplication.value = response.data
      }
    } catch (error) {
      console.error('Failed to fetch application:', error)
    } finally {
      loading.value = false
    }
  }

  async function acceptApplication(id: string, notes?: string) {
    try {
      const response = await apiService.acceptApplication(id, notes)
      if (response.success) {
        // Update the application in the list
        const index = applications.value.findIndex(app => app.id === id)
        if (index !== -1) {
          applications.value[index] = response.data
        }
        // Update current application if it's the same one
        if (currentApplication.value?.id === id) {
          currentApplication.value = response.data
        }
        return { success: true }
      }
      return { success: false, error: response.error }
    } catch (error) {
      return { success: false, error: 'Failed to accept application' }
    }
  }

  async function rejectApplication(id: string, notes?: string) {
    try {
      const response = await apiService.rejectApplication(id, notes)
      if (response.success) {
        // Update the application in the list
        const index = applications.value.findIndex(app => app.id === id)
        if (index !== -1) {
          applications.value[index] = response.data
        }
        // Update current application if it's the same one
        if (currentApplication.value?.id === id) {
          currentApplication.value = response.data
        }
        return { success: true }
      }
      return { success: false, error: response.error }
    } catch (error) {
      return { success: false, error: 'Failed to reject application' }
    }
  }

  return {
    applications,
    currentApplication,
    loading,
    pagination,
    fetchApplications,
    fetchApplication,
    acceptApplication,
    rejectApplication
  }
})
