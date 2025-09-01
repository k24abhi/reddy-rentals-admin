<template>
  <div class="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
    <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
      <!-- Background overlay -->
      <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" @click="$emit('close')"></div>

      <!-- Modal panel -->
      <div class="relative inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full">
        <div class="px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
          <!-- Header -->
          <div class="flex items-center justify-between mb-6">
            <div>
              <h3 class="text-lg leading-6 font-medium text-gray-900">
                Manage Permissions for {{ user.name }}
              </h3>
              <p class="mt-1 text-sm text-gray-500">{{ user.email }}</p>
            </div>
            <button
              type="button"
              @click="$emit('close')"
              class="text-gray-400 hover:text-gray-500"
            >
              <XMarkIcon class="h-6 w-6" />
            </button>
          </div>

          <!-- Permissions List -->
          <div class="space-y-4">
            <div class="text-sm font-medium text-gray-700 mb-3">
              Select permissions to assign to this user:
            </div>
            
            <div v-if="permissions.length === 0" class="text-sm text-gray-500">
              No permissions available. Create permissions first.
            </div>
            
            <div v-else class="space-y-3 max-h-80 overflow-y-auto">
              <div
                v-for="permission in permissions"
                :key="permission.id"
                class="flex items-start"
              >
                <div class="flex items-center h-5">
                  <input
                    :id="`permission-${permission.id}`"
                    type="checkbox"
                    :value="permission.id"
                    v-model="selectedPermissions"
                    class="focus:ring-primary-500 h-4 w-4 text-primary-600 border-gray-300 rounded"
                  />
                </div>
                <div class="ml-3 text-sm">
                  <label :for="`permission-${permission.id}`" class="font-medium text-gray-700">
                    {{ permission.name }}
                  </label>
                  <p class="text-gray-500">{{ permission.description }}</p>
                  <div class="text-xs text-gray-400 mt-1">
                    {{ permission.resource }} / {{ permission.action }}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Current Permissions Summary -->
          <div v-if="selectedPermissions.length > 0" class="mt-6 p-4 bg-gray-50 rounded-lg">
            <h4 class="text-sm font-medium text-gray-700 mb-2">
              Selected Permissions ({{ selectedPermissions.length }})
            </h4>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="permissionId in selectedPermissions"
                :key="permissionId"
                class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800"
              >
                {{ getPermissionName(permissionId) }}
              </span>
            </div>
          </div>
        </div>

        <!-- Actions -->
        <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse space-y-2 sm:space-y-0 sm:space-x-3 sm:space-x-reverse">
          <button
            @click="handleSave"
            :disabled="loading"
            class="btn-primary w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span v-if="loading">Updating...</span>
            <span v-else>Update Permissions</span>
          </button>
          <button
            type="button"
            @click="$emit('close')"
            class="btn-secondary w-full sm:w-auto"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { usePermissionsStore } from '@/stores/permissions'
import { XMarkIcon } from '@heroicons/vue/24/outline'
import type { AdminUser, Permission } from '@/types'

interface Props {
  user: AdminUser
  permissions: Permission[]
}

const props = defineProps<Props>()
const emit = defineEmits<{
  close: []
  saved: []
}>()

const permissionsStore = usePermissionsStore()
const loading = ref(false)
const selectedPermissions = ref<string[]>([])

onMounted(() => {
  // Initialize with current user permissions
  selectedPermissions.value = props.user.permissions.map(p => p.id)
})

const getPermissionName = (permissionId: string) => {
  const permission = props.permissions.find(p => p.id === permissionId)
  return permission?.name || 'Unknown Permission'
}

const handleSave = async () => {
  loading.value = true
  
  try {
    const result = await permissionsStore.updateAdminPermissions(
      props.user.id,
      selectedPermissions.value
    )
    
    if (result.success) {
      emit('saved')
    } else {
      // Show error message
      console.error('Failed to update user permissions:', result.error)
    }
  } catch (error) {
    console.error('Error updating user permissions:', error)
  } finally {
    loading.value = false
  }
}
</script>
