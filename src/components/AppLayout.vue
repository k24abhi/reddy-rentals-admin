<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Navigation -->
    <nav class="bg-white shadow-sm border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <div class="flex items-center">
            <div class="flex-shrink-0 flex items-center">
              <h1 class="text-xl font-bold text-gray-900">Reddy Rentals Admin</h1>
            </div>
          </div>
          
          <div class="flex items-center space-x-4">
            <span class="text-sm text-gray-700">Welcome, {{ authStore.user?.name || 'Admin' }}</span>
            <button 
              @click="handleLogout"
              class="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>

    <div class="flex">
      <!-- Sidebar -->
      <div class="fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0" :class="{'translate-x-0': sidebarOpen, '-translate-x-full': !sidebarOpen}">
        <div class="flex flex-col h-full pt-16 lg:pt-5">
          <div class="flex items-center justify-between px-4 py-3 lg:hidden">
            <h2 class="text-lg font-semibold text-gray-900">Menu</h2>
            <button @click="toggleSidebar" class="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100">
              <XMarkIcon class="h-6 w-6" />
            </button>
          </div>
          
          <nav class="flex-1 px-4 py-4 space-y-2">
            <router-link
              v-for="item in navigationItems"
              :key="item.name"
              :to="item.href"
              class="group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors"
              :class="$route.path === item.href 
                ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-500' 
                : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'"
              @click="closeSidebar"
            >
              <component :is="item.icon" class="mr-3 h-5 w-5" />
              {{ item.name }}
            </router-link>
          </nav>
        </div>
      </div>

      <!-- Mobile sidebar overlay -->
      <div 
        v-if="sidebarOpen" 
        class="fixed inset-0 z-40 lg:hidden" 
        @click="closeSidebar"
      >
        <div class="absolute inset-0 bg-gray-600 opacity-75"></div>
      </div>

      <!-- Main content -->
      <div class="flex-1 lg:pl-64">
        <div class="pt-16 lg:pt-0">
          <main class="py-6">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <router-view />
            </div>
          </main>
        </div>
      </div>

      <!-- Mobile menu button -->
      <button
        @click="toggleSidebar"
        class="fixed top-4 left-4 z-50 lg:hidden bg-white p-2 rounded-md shadow-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
      >
        <Bars3Icon class="h-6 w-6" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/counter'
import { 
  Bars3Icon, 
  XMarkIcon,
  HomeIcon,
  UsersIcon,
  BuildingOfficeIcon,
  CogIcon,
  ClipboardDocumentListIcon
} from '@heroicons/vue/24/outline'

const router = useRouter()
const authStore = useAuthStore()
const sidebarOpen = ref(false)

const navigationItems = [
  { name: 'Applications', href: '/applications', icon: ClipboardDocumentListIcon },
  { name: 'Properties', href: '/properties', icon: BuildingOfficeIcon },
  { name: 'Amenities', href: '/amenities', icon: HomeIcon },
  { name: 'Permissions', href: '/permissions', icon: UsersIcon },
]

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
}

const closeSidebar = () => {
  sidebarOpen.value = false
}

const handleLogout = () => {
  // Temporarily disabled
  // authStore.logout()
  // router.push('/login')
  console.log('Logout clicked (temporarily disabled)')
}
</script>
