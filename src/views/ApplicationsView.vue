<template>
  <div>
    <div class="sm:flex sm:items-center">
      <div class="sm:flex-auto">
        <h1 class="text-2xl font-semibold text-gray-900">Tenant Applications</h1>
        <p class="mt-2 text-sm text-gray-700">
          Review and manage tenant applications for your properties.
        </p>
      </div>
    </div>

    <!-- Applications List -->
    <div class="mt-8 flow-root">
      <div v-if="applicationsStore.loading" class="text-center py-12">
        <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        <p class="mt-2 text-sm text-gray-500">Loading applications...</p>
      </div>

      <div v-else-if="applicationsStore.applications.length === 0" class="text-center py-12">
        <ClipboardDocumentListIcon class="mx-auto h-12 w-12 text-gray-400" />
        <h3 class="mt-2 text-sm font-medium text-gray-900">No applications</h3>
        <p class="mt-1 text-sm text-gray-500">No tenant applications have been submitted yet.</p>
      </div>

      <div v-else class="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
        <div class="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
          <div class="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
            <table class="min-w-full divide-y divide-gray-300">
              <thead class="bg-gray-50">
                <tr>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">
                    Applicant
                  </th>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">
                    Property
                  </th>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">
                    Submitted
                  </th>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">
                    Status
                  </th>
                  <th scope="col" class="relative px-6 py-3">
                    <span class="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr 
                  v-for="application in applicationsStore.applications" 
                  :key="application.id"
                  class="hover:bg-gray-50 cursor-pointer"
                  @click="viewApplication(application.id)"
                >
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center">
                      <div class="flex-shrink-0 h-10 w-10">
                        <div class="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                          <span class="text-sm font-medium text-primary-700">
                            {{ application.user.name.charAt(0).toUpperCase() }}
                          </span>
                        </div>
                      </div>
                      <div class="ml-4">
                        <div class="text-sm font-medium text-gray-900">{{ application.user.name }}</div>
                        <div class="text-sm text-gray-500">{{ application.user.email }}</div>
                      </div>
                    </div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm text-gray-900">{{ application.property.title }}</div>
                    <div class="text-sm text-gray-500">{{ application.property.location }}</div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {{ formatDate(application.submittedAt) }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span 
                      class="inline-flex px-2 py-1 text-xs font-semibold rounded-full"
                      :class="getStatusClasses(application.status)"
                    >
                      {{ application.status.charAt(0).toUpperCase() + application.status.slice(1) }}
                    </span>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      @click.stop="viewApplication(application.id)"
                      class="text-primary-600 hover:text-primary-900"
                    >
                      View
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <!-- Pagination -->
    <div v-if="applicationsStore.pagination.totalPages > 1" class="flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6 mt-6">
      <div class="flex flex-1 justify-between sm:hidden">
        <button
          @click="previousPage"
          :disabled="applicationsStore.pagination.page === 1"
          class="relative inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>
        <button
          @click="nextPage"
          :disabled="applicationsStore.pagination.page === applicationsStore.pagination.totalPages"
          class="relative ml-3 inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
      <div class="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
        <div>
          <p class="text-sm text-gray-700">
            Showing
            <span class="font-medium">{{ ((applicationsStore.pagination.page - 1) * applicationsStore.pagination.limit) + 1 }}</span>
            to
            <span class="font-medium">{{ Math.min(applicationsStore.pagination.page * applicationsStore.pagination.limit, applicationsStore.pagination.total) }}</span>
            of
            <span class="font-medium">{{ applicationsStore.pagination.total }}</span>
            applications
          </p>
        </div>
        <div>
          <nav class="isolate inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
            <button
              @click="previousPage"
              :disabled="applicationsStore.pagination.page === 1"
              class="relative inline-flex items-center px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 disabled:opacity-50 disabled:cursor-not-allowed rounded-l-md"
            >
              <ChevronLeftIcon class="h-5 w-5" />
            </button>
            <button
              @click="nextPage"
              :disabled="applicationsStore.pagination.page === applicationsStore.pagination.totalPages"
              class="relative inline-flex items-center px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 disabled:opacity-50 disabled:cursor-not-allowed rounded-r-md"
            >
              <ChevronRightIcon class="h-5 w-5" />
            </button>
          </nav>
        </div>
      </div>
    </div>

    <!-- Application Detail Modal -->
    <ApplicationDetailModal 
      v-if="selectedApplicationId" 
      :application-id="selectedApplicationId"
      @close="closeModal"
      @updated="refreshApplications"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useApplicationsStore } from '@/stores/applications'
import { ClipboardDocumentListIcon, ChevronLeftIcon, ChevronRightIcon } from '@heroicons/vue/24/outline'
import ApplicationDetailModal from '@/components/ApplicationDetailModal.vue'

const applicationsStore = useApplicationsStore()
const selectedApplicationId = ref<string | null>(null)

onMounted(() => {
  applicationsStore.fetchApplications()
})

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

const getStatusClasses = (status: string) => {
  switch (status) {
    case 'pending':
      return 'bg-yellow-100 text-yellow-800'
    case 'accepted':
      return 'bg-green-100 text-green-800'
    case 'rejected':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const viewApplication = (id: string) => {
  selectedApplicationId.value = id
}

const closeModal = () => {
  selectedApplicationId.value = null
}

const refreshApplications = () => {
  applicationsStore.fetchApplications(applicationsStore.pagination.page)
}

const nextPage = () => {
  if (applicationsStore.pagination.page < applicationsStore.pagination.totalPages) {
    applicationsStore.fetchApplications(applicationsStore.pagination.page + 1)
  }
}

const previousPage = () => {
  if (applicationsStore.pagination.page > 1) {
    applicationsStore.fetchApplications(applicationsStore.pagination.page - 1)
  }
}
</script>
