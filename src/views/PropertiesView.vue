<template>
  <div>
    <div class="sm:flex sm:items-center">
      <div class="sm:flex-auto">
        <h1 class="text-2xl font-semibold text-gray-900">Properties Management</h1>
        <p class="mt-2 text-sm text-gray-700">
          Manage your rental properties and their details.
        </p>
      </div>
      <div class="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
        <button
          @click="showCreateModal = true"
          class="btn-primary"
        >
          Add Property
        </button>
      </div>
    </div>

    <!-- Properties Grid -->
    <div class="mt-8">
      <div v-if="propertiesStore.loading" class="text-center py-12">
        <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        <p class="mt-2 text-sm text-gray-500">Loading properties...</p>
      </div>

      <div v-else-if="propertiesStore.properties.length === 0" class="text-center py-12">
        <BuildingOfficeIcon class="mx-auto h-12 w-12 text-gray-400" />
        <h3 class="mt-2 text-sm font-medium text-gray-900">No properties</h3>
        <p class="mt-1 text-sm text-gray-500">Get started by creating a new property.</p>
        <div class="mt-6">
          <button
            @click="showCreateModal = true"
            class="btn-primary"
          >
            Add Property
          </button>
        </div>
      </div>

      <div v-else class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="property in propertiesStore.properties"
          :key="property.id"
          class="bg-white overflow-hidden shadow rounded-lg hover:shadow-lg transition-shadow"
        >
          <div class="aspect-w-16 aspect-h-9">
            <img
              v-if="property.images.length > 0"
              :src="property.images[0]"
              :alt="property.title"
              class="w-full h-48 object-cover"
            />
            <div
              v-else
              class="w-full h-48 bg-gray-200 flex items-center justify-center"
            >
              <BuildingOfficeIcon class="h-12 w-12 text-gray-400" />
            </div>
          </div>
          
          <div class="p-4">
            <div class="flex items-center justify-between mb-2">
              <h3 class="text-lg font-medium text-gray-900 truncate">{{ property.title }}</h3>
              <span 
                class="inline-flex px-2 py-1 text-xs font-semibold rounded-full"
                :class="property.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'"
              >
                {{ property.available ? 'Available' : 'Occupied' }}
              </span>
            </div>
            
            <p class="text-sm text-gray-500 mb-2">{{ property.location }}</p>
            <p class="text-lg font-semibold text-primary-600 mb-2">${{ property.rent }}/month</p>
            
            <div class="flex items-center justify-between text-sm text-gray-500 mb-4">
              <span>{{ property.bedrooms }} bed</span>
              <span>{{ property.bathrooms }} bath</span>
              <span>{{ property.area }} sq ft</span>
            </div>

            <div class="flex items-center justify-between">
              <button
                @click="editProperty(property)"
                class="text-primary-600 hover:text-primary-700 text-sm font-medium"
              >
                Edit
              </button>
              <button
                @click="deleteProperty(property.id)"
                class="text-red-600 hover:text-red-700 text-sm font-medium"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Pagination -->
    <div v-if="propertiesStore.pagination.totalPages > 1" class="flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6 mt-6">
      <div class="flex flex-1 justify-between sm:hidden">
        <button
          @click="previousPage"
          :disabled="propertiesStore.pagination.page === 1"
          class="relative inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>
        <button
          @click="nextPage"
          :disabled="propertiesStore.pagination.page === propertiesStore.pagination.totalPages"
          class="relative ml-3 inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
      <div class="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
        <div>
          <p class="text-sm text-gray-700">
            Showing
            <span class="font-medium">{{ ((propertiesStore.pagination.page - 1) * propertiesStore.pagination.limit) + 1 }}</span>
            to
            <span class="font-medium">{{ Math.min(propertiesStore.pagination.page * propertiesStore.pagination.limit, propertiesStore.pagination.total) }}</span>
            of
            <span class="font-medium">{{ propertiesStore.pagination.total }}</span>
            properties
          </p>
        </div>
        <div>
          <nav class="isolate inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
            <button
              @click="previousPage"
              :disabled="propertiesStore.pagination.page === 1"
              class="relative inline-flex items-center px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 disabled:opacity-50 disabled:cursor-not-allowed rounded-l-md"
            >
              <ChevronLeftIcon class="h-5 w-5" />
            </button>
            <button
              @click="nextPage"
              :disabled="propertiesStore.pagination.page === propertiesStore.pagination.totalPages"
              class="relative inline-flex items-center px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 disabled:opacity-50 disabled:cursor-not-allowed rounded-r-md"
            >
              <ChevronRightIcon class="h-5 w-5" />
            </button>
          </nav>
        </div>
      </div>
    </div>

    <!-- Create/Edit Property Modal -->
    <PropertyFormModal
      v-if="showCreateModal || editingProperty"
      :property="editingProperty"
      @close="closeModals"
      @saved="handlePropertySaved"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { usePropertiesStore } from '@/stores/properties'
import { BuildingOfficeIcon, ChevronLeftIcon, ChevronRightIcon } from '@heroicons/vue/24/outline'
import PropertyFormModal from '@/components/PropertyFormModal.vue'
import type { Property } from '@/types'

const propertiesStore = usePropertiesStore()
const showCreateModal = ref(false)
const editingProperty = ref<Property | null>(null)

onMounted(() => {
  propertiesStore.fetchProperties()
})

const editProperty = (property: Property) => {
  editingProperty.value = property
}

const deleteProperty = async (id: string) => {
  if (confirm('Are you sure you want to delete this property? This action cannot be undone.')) {
    const result = await propertiesStore.deleteProperty(id)
    if (result.success) {
      // Show success message
    } else {
      // Show error message
      console.error('Failed to delete property:', result.error)
    }
  }
}

const closeModals = () => {
  showCreateModal.value = false
  editingProperty.value = null
}

const handlePropertySaved = () => {
  closeModals()
  propertiesStore.fetchProperties(propertiesStore.pagination.page)
}

const nextPage = () => {
  if (propertiesStore.pagination.page < propertiesStore.pagination.totalPages) {
    propertiesStore.fetchProperties(propertiesStore.pagination.page + 1)
  }
}

const previousPage = () => {
  if (propertiesStore.pagination.page > 1) {
    propertiesStore.fetchProperties(propertiesStore.pagination.page - 1)
  }
}
</script>
