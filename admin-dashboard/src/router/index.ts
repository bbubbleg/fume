import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || { left: 0, top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'Dashboard',
      component: () => import('@/views/Dashboard.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/stores',
      name: 'Stores',
      component: () => import('@/views/stores/index.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/stores/:id',
      name: 'StoreDetails',
      component: () => import('@/views/stores/StoreDetails.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/products',
      name: 'Products',
      component: () => import('@/views/products/ProductsList.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/rewards',
      name: 'Rewards',
      component: () => import('@/views/rewards/RewardsList.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/users',
      name: 'Users',
      component: () => import('@/views/users/UsersList.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/reports/recycling',
      name: 'RecyclingReports',
      component: () => import('@/views/reports/Recycling.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/reports/users',
      name: 'UsersReports',
      component: () => import('@/views/reports/Users.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/reports/stores',
      name: 'StoresReports',
      component: () => import('@/views/reports/Stores.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/settings',
      name: 'Settings',
      component: () => import('@/views/Settings.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/auth/Login.vue'),
    },
  ],
})

// Navigation guard
router.beforeEach((to, from, next) => {
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth)
  const isAuthenticated = !!localStorage.getItem('supabase.auth.token')

  if (requiresAuth && !isAuthenticated) {
    next('/login')
  } else {
    next()
  }
})

export default router
