<template>
  <div class="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
    <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
      <!-- Background overlay -->
      <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" @click="$emit('close')"></div>

      <!-- Modal panel -->
      <div class="relative inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full">
        <form @submit.prevent="handleSubmit">
          <div class="px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <!-- Header -->
            <div class="flex items-center justify-between mb-6">
              <h3 class="text-lg leading-6 font-medium text-gray-900">
                {{ isEditing ? 'Edit Property' : 'Add New Property' }}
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
              <!-- Basic Information -->
              <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div class="sm:col-span-2">
                  <label for="title" class="block text-sm font-medium text-gray-700">Property Title</label>
                  <input
                    type="text"
                    id="title"
                    v-model="form.title"
                    required
                    class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
                    placeholder="Enter property title"
                  />
                </div>

                <div class="sm:col-span-2">
                  <label for="description" class="block text-sm font-medium text-gray-700">Description</label>
                  <textarea
                    id="description"
                    v-model="form.description"
                    rows="3"
                    class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
                    placeholder="Enter property description"
                  />
                </div>

                <div class="sm:col-span-2">
                  <label for="location" class="block text-sm font-medium text-gray-700">Location</label>
                  <input
                    type="text"
                    id="location"
                    v-model="form.location"
                    required
                    class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
                    placeholder="Enter property location"
                  />
                </div>

                <div>
                  <label for="rent" class="block text-sm font-medium text-gray-700">Monthly Rent ($)</label>
                  <input
                    type="number"
                    id="rent"
                    v-model.number="form.rent"
                    required
                    min="0"
                    step="0.01"
                    class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
                    placeholder="0.00"
                  />
                </div>

                <div>
                  <label for="deposit" class="block text-sm font-medium text-gray-700">Security Deposit ($)</label>
                  <input
                    type="number"
                    id="deposit"
                    v-model.number="form.deposit"
                    required
                    min="0"
                    step="0.01"
                    class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
                    placeholder="0.00"
                  />
                </div>

                <div>
                  <label for="type" class="block text-sm font-medium text-gray-700">Property Type</label>
                  <select
                    id="type"
                    v-model="form.type"
                    required
                    class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
                  >
                    <option value="">Select type</option>
                    <option value="apartment">Apartment</option>
                    <option value="house">House</option>
                    <option value="condo">Condo</option>
                    <option value="studio">Studio</option>
                    <option value="townhouse">Townhouse</option>
                  </select>
                </div>

                <div>
                  <label for="bedrooms" class="block text-sm font-medium text-gray-700">Bedrooms</label>
                  <input
                    type="number"
                    id="bedrooms"
                    v-model.number="form.bedrooms"
                    required
                    min="0"
                    class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
                    placeholder="0"
                  />
                </div>

                <div>
                  <label for="bathrooms" class="block text-sm font-medium text-gray-700">Bathrooms</label>
                  <input
                    type="number"
                    id="bathrooms"
                    v-model.number="form.bathrooms"
                    required
                    min="0"
                    step="0.5"
                    class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
                    placeholder="0"
                  />
                </div>

                <div>
                  <label for="area" class="block text-sm font-medium text-gray-700">Area (sq ft)</label>
                  <input
                    type="number"
                    id="area"
                    v-model.number="form.area"
                    required
                    min="0"
                    class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
                    placeholder="0"
                  />
                </div>
              </div>

              <!-- Amenities -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-3">Amenities</label>
                <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div
                    v-for="amenity in amenitiesStore.amenities"
                    :key="amenity.id"
                    class="flex items-center"
                  >
                    <input
                      :id="`amenity-${amenity.id}`"
                      type="checkbox"
                      :value="amenity.id"
                      v-model="form.amenities"
                      class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    />
                    <label :for="`amenity-${amenity.id}`" class="ml-2 text-sm text-gray-700">
                      {{ amenity.name }}
                    </label>
                  </div>
                </div>
              </div>

              <!-- Images -->
              <div v-if="!isEditing">
                <label for="images" class="block text-sm font-medium text-gray-700">Property Images</label>
                <div class="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                  <div class="space-y-1 text-center">
                    <PhotoIcon class="mx-auto h-12 w-12 text-gray-400" />
                    <div class="flex text-sm text-gray-600">
                      <label
                        for="images"
                        class="relative cursor-pointer bg-white rounded-md font-medium text-primary-600 hover:text-primary-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary-500"
                      >
                        <span>Upload files</span>
                        <input
                          id="images"
                          type="file"
                          multiple
                          accept="image/*"
                          @change="handleImageUpload"
                          class="sr-only"
                        />
                      </label>
                      <p class="pl-1">or drag and drop</p>
                    </div>
                    <p class="text-xs text-gray-500">PNG, JPG, GIF up to 10MB each</p>
                  </div>
                </div>
                
                <!-- Image previews -->
                <div v-if="form.images.length > 0" class="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div
                    v-for="(image, index) in form.images"
                    :key="index"
                    class="relative"
                  >
                    <img
                      :src="getImagePreview(image)"
                      :alt="`Preview ${index + 1}`"
                      class="w-full h-20 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      @click="removeImage(index)"
                      class="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                    >
                      <XMarkIcon class="h-4 w-4" />
                    </button>
                  </div>
                </div>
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
              <span v-else>{{ isEditing ? 'Update Property' : 'Create Property' }}</span>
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
import { usePropertiesStore } from '@/stores/properties'
import { useAmenitiesStore } from '@/stores/amenities'
import { XMarkIcon, PhotoIcon } from '@heroicons/vue/24/outline'
import type { Property, PropertyFormData } from '@/types'

interface Props {
  property?: Property | null
}

const props = defineProps<Props>()
const emit = defineEmits<{
  close: []
  saved: []
}>()

const propertiesStore = usePropertiesStore()
const amenitiesStore = useAmenitiesStore()
const loading = ref(false)

const isEditing = computed(() => !!props.property)

const form = ref<PropertyFormData>({
  title: '',
  description: '',
  location: '',
  rent: 0,
  deposit: 0,
  type: '',
  bedrooms: 0,
  bathrooms: 0,
  area: 0,
  amenities: [],
  images: []
})

onMounted(async () => {
  await amenitiesStore.fetchAmenities()
  
  if (props.property) {
    // Fill form with existing property data
    form.value = {
      title: props.property.title,
      description: props.property.description,
      location: props.property.location,
      rent: props.property.rent,
      deposit: props.property.deposit,
      type: props.property.type,
      bedrooms: props.property.bedrooms,
      bathrooms: props.property.bathrooms,
      area: props.property.area,
      amenities: props.property.amenities,
      images: [] // Don't pre-fill images for editing
    }
  }
})

const handleImageUpload = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (target.files) {
    const newImages = Array.from(target.files)
    form.value.images = [...form.value.images, ...newImages]
  }
}

const removeImage = (index: number) => {
  form.value.images.splice(index, 1)
}

const getImagePreview = (file: File) => {
  return URL.createObjectURL(file)
}

const handleSubmit = async () => {
  loading.value = true
  
  try {
    let result
    if (isEditing.value && props.property) {
      // For editing, create a copy without images if none were uploaded
      const updateData = { ...form.value }
      if (updateData.images.length === 0) {
        delete (updateData as any).images
      }
      result = await propertiesStore.updateProperty(props.property.id, updateData)
    } else {
      result = await propertiesStore.createProperty(form.value)
    }
    
    if (result.success) {
      emit('saved')
    } else {
      // Show error message
      console.error('Failed to save property:', result.error)
    }
  } catch (error) {
    console.error('Error saving property:', error)
  } finally {
    loading.value = false
  }
}
</script>
