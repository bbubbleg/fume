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
      path: '/products/:id',
      name: 'ProductDetail',
      component: () => import('@/views/products/ProductDetailView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/rewards',
      name: 'Rewards',
      component: () => import('@/views/rewards/RewardsList.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/rewards/:id',
      name: 'RewardDetail',
      component: () => import('@/views/rewards/RewardDetailView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/landing-page',
      name: 'LandingPageConfig',
      component: () => import('@/views/landing-page/LandingPageConfig.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/client-web',
      name: 'ClientWebConfig',
      component: () => import('@/views/client-pages/ClientWebConfig.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/about',
      name: 'AboutPage',
      component: () => import('@/views/client-pages/AboutPage.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/users',
      name: 'Users',
      component: () => import('@/views/users/UsersList.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/clients',
      name: 'Clients',
      component: () => import('@/views/users/ClientsList.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/clients/:id',
      name: 'ClientDetail',
      component: () => import('@/views/users/ClientDetailView.vue'),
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
      path: '/profile',
      name: 'Profile',
      component: () => import('@/views/Profile.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/settings',
      name: 'Settings',
      component: () => import('@/views/Settings.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/help',
      name: 'Help',
      component: () => import('@/views/Help.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/notifications',
      name: 'Notifications',
      component: () => import('@/views/Notifications.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/Auth/Login.vue'),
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
