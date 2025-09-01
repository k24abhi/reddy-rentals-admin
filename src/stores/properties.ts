import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Property, PropertyFormData } from '@/types'
import { apiService } from '@/services/api'

export const usePropertiesStore = defineStore('properties', () => {
  const properties = ref<Property[]>([])
  const loading = ref(false)
  const pagination = ref({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 0
  })

  async function fetchProperties(page = 1) {
    loading.value = true
    try {
      const response = await apiService.getProperties(page, pagination.value.limit)
      properties.value = response.data
      pagination.value = {
        total: response.total,
        page: response.page,
        limit: response.limit,
        totalPages: response.totalPages
      }
    } catch (error) {
      console.error('Failed to fetch properties:', error)
    } finally {
      loading.value = false
    }
  }

  async function createProperty(data: PropertyFormData) {
    try {
      const response = await apiService.createProperty(data)
      if (response.success) {
        properties.value.unshift(response.data)
        return { success: true }
      }
      return { success: false, error: response.error }
    } catch (error) {
      return { success: false, error: 'Failed to create property' }
    }
  }

  async function updateProperty(id: string, data: Partial<PropertyFormData>) {
    try {
      const response = await apiService.updateProperty(id, data)
      if (response.success) {
        const index = properties.value.findIndex(property => property.id === id)
        if (index !== -1) {
          properties.value[index] = response.data
        }
        return { success: true }
      }
      return { success: false, error: response.error }
    } catch (error) {
      return { success: false, error: 'Failed to update property' }
    }
  }

  async function deleteProperty(id: string) {
    try {
      const response = await apiService.deleteProperty(id)
      if (response.success) {
        properties.value = properties.value.filter(property => property.id !== id)
        return { success: true }
      }
      return { success: false, error: response.error }
    } catch (error) {
      return { success: false, error: 'Failed to delete property' }
    }
  }

  return {
    properties,
    loading,
    pagination,
    fetchProperties,
    createProperty,
    updateProperty,
    deleteProperty
  }
})
