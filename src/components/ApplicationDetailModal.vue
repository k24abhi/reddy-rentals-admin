<template>
  <div class="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
    <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
      <!-- Background overlay -->
      <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" @click="$emit('close')"></div>

      <!-- Modal panel -->
      <div class="relative inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
        <div v-if="loading" class="px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
          <div class="text-center py-12">
            <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
            <p class="mt-2 text-sm text-gray-500">Loading application details...</p>
          </div>
        </div>

        <div v-else-if="application" class="px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
          <!-- Header -->
          <div class="flex items-center justify-between mb-6">
            <div>
              <h3 class="text-lg leading-6 font-medium text-gray-900">Application Details</h3>
              <p class="mt-1 text-sm text-gray-500">
                Submitted on {{ formatDate(application.submittedAt) }}
              </p>
            </div>
            <button
              @click="$emit('close')"
              class="text-gray-400 hover:text-gray-500"
            >
              <XMarkIcon class="h-6 w-6" />
            </button>
          </div>

          <!-- Status Badge -->
          <div class="mb-6">
            <span 
              class="inline-flex px-3 py-1 text-sm font-semibold rounded-full"
              :class="getStatusClasses(application.status)"
            >
              {{ application.status.charAt(0).toUpperCase() + application.status.slice(1) }}
            </span>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <!-- User Details -->
            <div class="bg-gray-50 rounded-lg p-4">
              <h4 class="text-md font-medium text-gray-900 mb-3">Applicant Information</h4>
              <dl class="space-y-2">
                <div>
                  <dt class="text-sm font-medium text-gray-500">Full Name</dt>
                  <dd class="text-sm text-gray-900">{{ application.user.name }}</dd>
                </div>
                <div>
                  <dt class="text-sm font-medium text-gray-500">Email</dt>
                  <dd class="text-sm text-gray-900">{{ application.user.email }}</dd>
                </div>
                <div>
                  <dt class="text-sm font-medium text-gray-500">Phone</dt>
                  <dd class="text-sm text-gray-900">{{ application.user.phone }}</dd>
                </div>
              </dl>
            </div>

            <!-- Property Details -->
            <div class="bg-gray-50 rounded-lg p-4">
              <h4 class="text-md font-medium text-gray-900 mb-3">Property Information</h4>
              <dl class="space-y-2">
                <div>
                  <dt class="text-sm font-medium text-gray-500">Title</dt>
                  <dd class="text-sm text-gray-900">{{ application.property.title }}</dd>
                </div>
                <div>
                  <dt class="text-sm font-medium text-gray-500">Location</dt>
                  <dd class="text-sm text-gray-900">{{ application.property.location }}</dd>
                </div>
                <div>
                  <dt class="text-sm font-medium text-gray-500">Rent</dt>
                  <dd class="text-sm text-gray-900">${{ application.property.rent }}/month</dd>
                </div>
                <div>
                  <dt class="text-sm font-medium text-gray-500">Type</dt>
                  <dd class="text-sm text-gray-900">{{ application.property.type }}</dd>
                </div>
              </dl>
            </div>
          </div>

          <!-- Documents -->
          <div class="mt-6">
            <h4 class="text-md font-medium text-gray-900 mb-3">Uploaded Documents</h4>
            <div v-if="application.documents.length === 0" class="text-sm text-gray-500">
              No documents uploaded.
            </div>
            <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div 
                v-for="document in application.documents" 
                :key="document.id"
                class="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div class="flex items-center justify-between">
                  <div>
                    <p class="text-sm font-medium text-gray-900">{{ document.name }}</p>
                    <p class="text-xs text-gray-500">{{ document.type }}</p>
                    <p class="text-xs text-gray-500">{{ formatDate(document.uploadedAt) }}</p>
                  </div>
                  <button
                    @click="downloadDocument(document.id, document.name)"
                    class="text-primary-600 hover:text-primary-700 text-sm font-medium"
                  >
                    Download
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Notes -->
          <div v-if="application.notes" class="mt-6">
            <h4 class="text-md font-medium text-gray-900 mb-2">Notes</h4>
            <p class="text-sm text-gray-600 bg-gray-50 rounded-lg p-3">{{ application.notes }}</p>
          </div>

          <!-- Action Notes -->
          <div v-if="application.status === 'pending'" class="mt-6">
            <label for="action-notes" class="block text-sm font-medium text-gray-700 mb-2">
              Notes (Optional)
            </label>
            <textarea
              id="action-notes"
              v-model="actionNotes"
              rows="3"
              class="block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
              placeholder="Add any notes about your decision..."
            />
          </div>
        </div>

        <!-- Actions -->
        <div v-if="application && application.status === 'pending'" class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse space-y-2 sm:space-y-0 sm:space-x-3 sm:space-x-reverse">
          <button
            @click="acceptApplication"
            :disabled="actionLoading"
            class="btn-success w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span v-if="actionLoading">Processing...</span>
            <span v-else>Accept Application</span>
          </button>
          <button
            @click="rejectApplication"
            :disabled="actionLoading"
            class="btn-danger w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span v-if="actionLoading">Processing...</span>
            <span v-else>Reject Application</span>
          </button>
          <button
            @click="$emit('close')"
            class="btn-secondary w-full sm:w-auto"
          >
            Cancel
          </button>
        </div>

        <div v-else-if="application" class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
          <button
            @click="$emit('close')"
            class="btn-primary w-full sm:w-auto"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useApplicationsStore } from '@/stores/applications'
import { apiService } from '@/services/api'
import { XMarkIcon } from '@heroicons/vue/24/outline'

interface Props {
  applicationId: string
}

const props = defineProps<Props>()
const emit = defineEmits<{
  close: []
  updated: []
}>()

const applicationsStore = useApplicationsStore()
const loading = ref(true)
const actionLoading = ref(false)
const actionNotes = ref('')

const application = ref(applicationsStore.currentApplication)

onMounted(async () => {
  await loadApplication()
})

watch(() => props.applicationId, async () => {
  await loadApplication()
})

const loadApplication = async () => {
  if (props.applicationId) {
    loading.value = true
    await applicationsStore.fetchApplication(props.applicationId)
    application.value = applicationsStore.currentApplication
    loading.value = false
  }
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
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

const acceptApplication = async () => {
  if (!application.value) return
  
  actionLoading.value = true
  try {
    const result = await applicationsStore.acceptApplication(
      application.value.id, 
      actionNotes.value || undefined
    )
    
    if (result.success) {
      application.value = applicationsStore.currentApplication
      emit('updated')
      // Show success message or toast here
    } else {
      // Show error message
      console.error('Failed to accept application:', result.error)
    }
  } catch (error) {
    console.error('Error accepting application:', error)
  } finally {
    actionLoading.value = false
  }
}

const rejectApplication = async () => {
  if (!application.value) return
  
  actionLoading.value = true
  try {
    const result = await applicationsStore.rejectApplication(
      application.value.id, 
      actionNotes.value || undefined
    )
    
    if (result.success) {
      application.value = applicationsStore.currentApplication
      emit('updated')
      // Show success message or toast here
    } else {
      // Show error message
      console.error('Failed to reject application:', result.error)
    }
  } catch (error) {
    console.error('Error rejecting application:', error)
  } finally {
    actionLoading.value = false
  }
}

const downloadDocument = async (documentId: string, fileName: string) => {
  try {
    const blob = await apiService.downloadDocument(documentId)
    
    // Create download link
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = fileName
    document.body.appendChild(link)
    link.click()
    
    // Cleanup
    window.URL.revokeObjectURL(url)
    document.body.removeChild(link)
  } catch (error) {
    console.error('Error downloading document:', error)
    // Show error message
  }
}
</script>
