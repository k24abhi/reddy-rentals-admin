<template>
  <div>
    <div class="sm:flex sm:items-center">
      <div class="sm:flex-auto">
        <h1 class="text-2xl font-semibold text-gray-900">Permissions Management</h1>
        <p class="mt-2 text-sm text-gray-700">
          Manage admin permissions and assign them to users.
        </p>
      </div>
    </div>

    <div class="mt-8">
      <!-- Tabs -->
      <div class="border-b border-gray-200">
        <nav class="-mb-px flex space-x-8">
          <button
            @click="activeTab = 'permissions'"
            class="py-2 px-1 border-b-2 font-medium text-sm"
            :class="activeTab === 'permissions' 
              ? 'border-primary-500 text-primary-600' 
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'"
          >
            Permissions
          </button>
          <button
            @click="activeTab = 'users'"
            class="py-2 px-1 border-b-2 font-medium text-sm"
            :class="activeTab === 'users' 
              ? 'border-primary-500 text-primary-600' 
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'"
          >
            Admin Users
          </button>
        </nav>
      </div>

      <!-- Permissions Tab -->
      <div v-if="activeTab === 'permissions'" class="mt-6">
        <div class="sm:flex sm:items-center mb-6">
          <div class="sm:flex-auto">
            <h2 class="text-lg font-medium text-gray-900">Available Permissions</h2>
            <p class="mt-1 text-sm text-gray-700">
              Create and manage permission types that can be assigned to admin users.
            </p>
          </div>
          <div class="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
            <button
              @click="showCreatePermissionModal = true"
              class="btn-primary"
            >
              Add Permission
            </button>
          </div>
        </div>

        <div v-if="permissionsStore.loading" class="text-center py-12">
          <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          <p class="mt-2 text-sm text-gray-500">Loading permissions...</p>
        </div>

        <div v-else-if="permissionsStore.permissions.length === 0" class="text-center py-12">
          <ShieldCheckIcon class="mx-auto h-12 w-12 text-gray-400" />
          <h3 class="mt-2 text-sm font-medium text-gray-900">No permissions</h3>
          <p class="mt-1 text-sm text-gray-500">Get started by creating a new permission.</p>
          <div class="mt-6">
            <button
              @click="showCreatePermissionModal = true"
              class="btn-primary"
            >
              Add Permission
            </button>
          </div>
        </div>

        <div v-else class="bg-white shadow overflow-hidden sm:rounded-md">
          <ul class="divide-y divide-gray-200">
            <li v-for="permission in permissionsStore.permissions" :key="permission.id">
              <div class="px-4 py-4 flex items-center justify-between">
                <div>
                  <div class="text-sm font-medium text-gray-900">{{ permission.name }}</div>
                  <div class="text-sm text-gray-500">{{ permission.description }}</div>
                  <div class="text-xs text-gray-400 mt-1">
                    Resource: {{ permission.resource }} | Action: {{ permission.action }}
                  </div>
                </div>
                <div class="flex items-center space-x-2">
                  <button
                    @click="editPermission(permission)"
                    class="text-primary-600 hover:text-primary-700 text-sm font-medium"
                  >
                    Edit
                  </button>
                  <button
                    @click="deletePermission(permission.id)"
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

      <!-- Admin Users Tab -->
      <div v-if="activeTab === 'users'" class="mt-6">
        <div class="mb-6">
          <h2 class="text-lg font-medium text-gray-900">Admin Users</h2>
          <p class="mt-1 text-sm text-gray-700">
            Manage permissions for admin users.
          </p>
        </div>

        <div v-if="permissionsStore.loading" class="text-center py-12">
          <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          <p class="mt-2 text-sm text-gray-500">Loading admin users...</p>
        </div>

        <div v-else-if="permissionsStore.adminUsers.length === 0" class="text-center py-12">
          <UsersIcon class="mx-auto h-12 w-12 text-gray-400" />
          <h3 class="mt-2 text-sm font-medium text-gray-900">No admin users</h3>
          <p class="mt-1 text-sm text-gray-500">No admin users found in the system.</p>
        </div>

        <div v-else class="bg-white shadow overflow-hidden sm:rounded-md">
          <ul class="divide-y divide-gray-200">
            <li v-for="user in permissionsStore.adminUsers" :key="user.id">
              <div class="px-4 py-4">
                <div class="flex items-center justify-between">
                  <div class="flex items-center">
                    <div class="flex-shrink-0 h-10 w-10">
                      <div class="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                        <span class="text-sm font-medium text-primary-700">
                          {{ user.name.charAt(0).toUpperCase() }}
                        </span>
                      </div>
                    </div>
                    <div class="ml-4">
                      <div class="text-sm font-medium text-gray-900">{{ user.name }}</div>
                      <div class="text-sm text-gray-500">{{ user.email }}</div>
                      <div class="text-xs text-gray-400">{{ user.role }}</div>
                    </div>
                  </div>
                  <button
                    @click="editUserPermissions(user)"
                    class="text-primary-600 hover:text-primary-700 text-sm font-medium"
                  >
                    Manage Permissions
                  </button>
                </div>
                
                <!-- User Permissions -->
                <div v-if="user.permissions.length > 0" class="mt-3">
                  <div class="text-xs font-medium text-gray-500 mb-2">Current Permissions:</div>
                  <div class="flex flex-wrap gap-1">
                    <span
                      v-for="permission in user.permissions"
                      :key="permission.id"
                      class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800"
                    >
                      {{ permission.name }}
                    </span>
                  </div>
                </div>
                <div v-else class="mt-3">
                  <div class="text-xs text-gray-500">No permissions assigned</div>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Modals -->
    <PermissionFormModal
      v-if="showCreatePermissionModal || editingPermission"
      :permission="editingPermission"
      @close="closePermissionModal"
      @saved="handlePermissionSaved"
    />

    <UserPermissionsModal
      v-if="editingUser"
      :user="editingUser"
      :permissions="permissionsStore.permissions"
      @close="closeUserModal"
      @saved="handleUserPermissionsSaved"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { usePermissionsStore } from '@/stores/permissions'
import { ShieldCheckIcon, UsersIcon } from '@heroicons/vue/24/outline'
import PermissionFormModal from '@/components/PermissionFormModal.vue'
import UserPermissionsModal from '@/components/UserPermissionsModal.vue'
import type { Permission, AdminUser } from '@/types'

const permissionsStore = usePermissionsStore()
const activeTab = ref<'permissions' | 'users'>('permissions')
const showCreatePermissionModal = ref(false)
const editingPermission = ref<Permission | null>(null)
const editingUser = ref<AdminUser | null>(null)

onMounted(async () => {
  await Promise.all([
    permissionsStore.fetchPermissions(),
    permissionsStore.fetchAdminUsers()
  ])
})

const editPermission = (permission: Permission) => {
  editingPermission.value = permission
}

const deletePermission = async (id: string) => {
  if (confirm('Are you sure you want to delete this permission? This action cannot be undone.')) {
    const result = await permissionsStore.deletePermission(id)
    if (result.success) {
      // Show success message
    } else {
      // Show error message
      console.error('Failed to delete permission:', result.error)
    }
  }
}

const editUserPermissions = (user: AdminUser) => {
  editingUser.value = user
}

const closePermissionModal = () => {
  showCreatePermissionModal.value = false
  editingPermission.value = null
}

const closeUserModal = () => {
  editingUser.value = null
}

const handlePermissionSaved = () => {
  closePermissionModal()
  permissionsStore.fetchPermissions()
}

const handleUserPermissionsSaved = () => {
  closeUserModal()
  permissionsStore.fetchAdminUsers()
}
</script>
