<template>
  <div class="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
    <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
      <!-- Background overlay -->
      <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" @click="$emit('close')"></div>

      <!-- Modal panel -->
      <div class="relative inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
        <form @submit.prevent="handleSubmit">
          <div class="px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <!-- Header -->
            <div class="flex items-center justify-between mb-6">
              <h3 class="text-lg leading-6 font-medium text-gray-900">
                {{ isEditing ? 'Edit Amenity' : 'Add New Amenity' }}
              </h3>
              <button
                type="button"
                @click="$emit('close')"
                class="text-gray-400 hover:text-gray-500"
              >
                <XMarkIcon class="h-6 w-6" />
              </button>
            </div>

            <div class="space-y-6">
              <div>
                <label for="name" class="block text-sm font-medium text-gray-700">Amenity Name</label>
                <input
                  type="text"
                  id="name"
                  v-model="form.name"
                  required
                  class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
                  placeholder="Enter amenity name"
                />
              </div>

              <div>
                <label for="description" class="block text-sm font-medium text-gray-700">Description</label>
                <textarea
                  id="description"
                  v-model="form.description"
                  rows="3"
                  class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
                  placeholder="Enter amenity description (optional)"
                />
              </div>

              <div>
                <label for="icon" class="block text-sm font-medium text-gray-700">Icon (Emoji)</label>
                <input
                  type="text"
                  id="icon"
                  v-model="form.icon"
                  maxlength="2"
                  class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
                  placeholder="🏠"
                />
                <p class="mt-1 text-xs text-gray-500">Optional emoji icon for the amenity</p>
              </div>
            </div>
          </div>

          <!-- Actions -->
          <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse space-y-2 sm:space-y-0 sm:space-x-3 sm:space-x-reverse">
            <button
              type="submit"
              :disabled="loading"
              class="btn-primary w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span v-if="loading">{{ isEditing ? 'Updating...' : 'Creating...' }}</span>
              <span v-else>{{ isEditing ? 'Update Amenity' : 'Create Amenity' }}</span>
            </button>
            <button
              type="button"
              @click="$emit('close')"
              class="btn-secondary w-full sm:w-auto"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useAmenitiesStore } from '@/stores/amenities'
import { XMarkIcon } from '@heroicons/vue/24/outline'
import type { Amenity, AmenityFormData } from '@/types'

interface Props {
  amenity?: Amenity | null
}

const props = defineProps<Props>()
const emit = defineEmits<{
  close: []
  saved: []
}>()

const amenitiesStore = useAmenitiesStore()
const loading = ref(false)

const isEditing = computed(() => !!props.amenity)

const form = ref<AmenityFormData>({
  name: '',
  description: '',
  icon: ''
})

onMounted(() => {
  if (props.amenity) {
    form.value = {
      name: props.amenity.name,
      description: props.amenity.description || '',
      icon: props.amenity.icon || ''
    }
  }
})

const handleSubmit = async () => {
  loading.value = true
  
  try {
    let result
    if (isEditing.value && props.amenity) {
      result = await amenitiesStore.updateAmenity(props.amenity.id, form.value)
    } else {
      result = await amenitiesStore.createAmenity(form.value)
    }
    
    if (result.success) {
      emit('saved')
    } else {
      // Show error message
      console.error('Failed to save amenity:', result.error)
    }
  } catch (error) {
    console.error('Error saving amenity:', error)
  } finally {
    loading.value = false
  }
}
</script>
