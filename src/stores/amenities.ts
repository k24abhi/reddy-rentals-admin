import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Amenity, AmenityFormData } from '@/types'
import { apiService } from '@/services/api'

export const useAmenitiesStore = defineStore('amenities', () => {
  const amenities = ref<Amenity[]>([])
  const loading = ref(false)

  async function fetchAmenities() {
    loading.value = true
    try {
      const response = await apiService.getAmenities()
      if (response.success) {
        amenities.value = response.data
      }
    } catch (error) {
      console.error('Failed to fetch amenities:', error)
    } finally {
      loading.value = false
    }
  }

  async function createAmenity(data: AmenityFormData) {
    try {
      const response = await apiService.createAmenity(data)
      if (response.success) {
        amenities.value.push(response.data)
        return { success: true }
      }
      return { success: false, error: response.error }
    } catch (error) {
      return { success: false, error: 'Failed to create amenity' }
    }
  }

  async function updateAmenity(id: string, data: Partial<AmenityFormData>) {
    try {
      const response = await apiService.updateAmenity(id, data)
      if (response.success) {
        const index = amenities.value.findIndex(amenity => amenity.id === id)
        if (index !== -1) {
          amenities.value[index] = response.data
        }
        return { success: true }
      }
      return { success: false, error: response.error }
    } catch (error) {
      return { success: false, error: 'Failed to update amenity' }
    }
  }

  async function deleteAmenity(id: string) {
    try {
      const response = await apiService.deleteAmenity(id)
      if (response.success) {
        amenities.value = amenities.value.filter(amenity => amenity.id !== id)
        return { success: true }
      }
      return { success: false, error: response.error }
    } catch (error) {
      return { success: false, error: 'Failed to delete amenity' }
    }
  }

  return {
    amenities,
    loading,
    fetchAmenities,
    createAmenity,
    updateAmenity,
    deleteAmenity
  }
})
