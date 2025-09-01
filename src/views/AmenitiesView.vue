<template>
  <div>
    <div class="sm:flex sm:items-center">
      <div class="sm:flex-auto">
        <h1 class="text-2xl font-semibold text-gray-900">Amenities Management</h1>
        <p class="mt-2 text-sm text-gray-700">
          Manage amenities that can be assigned to properties.
        </p>
      </div>
      <div class="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
        <button
          @click="showCreateModal = true"
          class="btn-primary"
        >
          Add Amenity
        </button>
      </div>
    </div>

    <!-- Amenities List -->
    <div class="mt-8">
      <div v-if="amenitiesStore.loading" class="text-center py-12">
        <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        <p class="mt-2 text-sm text-gray-500">Loading amenities...</p>
      </div>

      <div v-else-if="amenitiesStore.amenities.length === 0" class="text-center py-12">
        <HomeIcon class="mx-auto h-12 w-12 text-gray-400" />
        <h3 class="mt-2 text-sm font-medium text-gray-900">No amenities</h3>
        <p class="mt-1 text-sm text-gray-500">Get started by creating a new amenity.</p>
        <div class="mt-6">
          <button
            @click="showCreateModal = true"
            class="btn-primary"
          >
            Add Amenity
          </button>
        </div>
      </div>

      <div v-else class="bg-white shadow overflow-hidden sm:rounded-md">
        <ul class="divide-y divide-gray-200">
          <li v-for="amenity in amenitiesStore.amenities" :key="amenity.id">
            <div class="px-4 py-4 flex items-center justify-between">
              <div class="flex items-center">
                <div class="flex-shrink-0">
                  <div class="h-10 w-10 rounded-lg bg-primary-100 flex items-center justify-center">
                    <HomeIcon v-if="!amenity.icon" class="h-6 w-6 text-primary-600" />
                    <span v-else class="text-lg">{{ amenity.icon }}</span>
                  </div>
                </div>
                <div class="ml-4">
                  <div class="text-sm font-medium text-gray-900">{{ amenity.name }}</div>
                  <div v-if="amenity.description" class="text-sm text-gray-500">{{ amenity.description }}</div>
                </div>
              </div>
              <div class="flex items-center space-x-2">
                <button
                  @click="editAmenity(amenity)"
                  class="text-primary-600 hover:text-primary-700 text-sm font-medium"
                >
                  Edit
                </button>
                <button
                  @click="deleteAmenity(amenity.id)"
                  class="text-red-600 hover:text-red-700 text-sm font-medium"
                >
                  Delete
                </button>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </div>

    <!-- Create/Edit Amenity Modal -->
    <AmenityFormModal
      v-if="showCreateModal || editingAmenity"
      :amenity="editingAmenity"
      @close="closeModals"
      @saved="handleAmenitySaved"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useAmenitiesStore } from '@/stores/amenities'
import { HomeIcon } from '@heroicons/vue/24/outline'
import AmenityFormModal from '@/components/AmenityFormModal.vue'
import type { Amenity } from '@/types'

const amenitiesStore = useAmenitiesStore()
const showCreateModal = ref(false)
const editingAmenity = ref<Amenity | null>(null)

onMounted(() => {
  amenitiesStore.fetchAmenities()
})

const editAmenity = (amenity: Amenity) => {
  editingAmenity.value = amenity
}

const deleteAmenity = async (id: string) => {
  if (confirm('Are you sure you want to delete this amenity? This action cannot be undone.')) {
    const result = await amenitiesStore.deleteAmenity(id)
    if (result.success) {
      // Show success message
    } else {
      // Show error message
      console.error('Failed to delete amenity:', result.error)
    }
  }
}

const closeModals = () => {
  showCreateModal.value = false
  editingAmenity.value = null
}

const handleAmenitySaved = () => {
  closeModals()
  amenitiesStore.fetchAmenities()
}
</script>
