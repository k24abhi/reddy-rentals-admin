import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/counter'
import AppLayout from '@/components/AppLayout.vue'
import LoginView from '@/views/LoginView.vue'
import ApplicationsView from '@/views/ApplicationsView.vue'
import PropertiesView from '@/views/PropertiesView.vue'
import AmenitiesView from '@/views/AmenitiesView.vue'
import PermissionsView from '@/views/PermissionsView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: LoginView,
      meta: { requiresAuth: false }
    },
    {
      path: '/',
      component: AppLayout,
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          redirect: '/applications'
        },
        {
          path: '/applications',
          name: 'applications',
          component: ApplicationsView
        },
        {
          path: '/properties',
          name: 'properties',
          component: PropertiesView
        },
        {
          path: '/amenities',
          name: 'amenities',
          component: AmenitiesView
        },
        {
          path: '/permissions',
          name: 'permissions',
          component: PermissionsView
        }
      ]
    }
  ],
})

// Navigation guards
router.beforeEach((to, from, next) => {
  // Temporarily disable authentication
  // const authStore = useAuthStore()
  
  // if (to.meta.requiresAuth !== false && !authStore.isAuthenticated) {
  //   next('/login')
  // } else if (to.path === '/login' && authStore.isAuthenticated) {
  //   next('/applications')
  // } else {
    next()
  // }
})

export default router
