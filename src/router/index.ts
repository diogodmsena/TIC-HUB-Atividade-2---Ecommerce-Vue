import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { User } from '../model/user.model'

// Mock de Autenticação (Altere a Role para "CUSTOMER" ou null para testar os bloqueios)
const currentUser: User | null = new User(1, 'Admin', 'admin@empresa.com', 'ADMIN')

const routes: Array<RouteRecordRaw> = [
  // ÁREA DO CONSUMIDOR (Consumer Layout)
  {
    path: '/',
    component: () => import('../layouts/ConsumerLayout.vue'),
    children: [
      { path: '', name: 'Home', component: () => import('../views/HomeView.vue') },
      {
        path: 'produto/:id',
        name: 'ProductDetail',
        component: () => import('../views/ProductDetailView.vue'),
      },
      {
        path: 'checkout',
        name: 'Checkout',
        component: () => import('../views/CheckoutView.vue'),
        meta: { requiresAuth: true },
      },
    ],
  },

  // ÁREA ADMINISTRATIVA (Admin Layout)
  {
    path: '/admin',
    component: () => import('../layouts/AdminLayout.vue'),
    meta: { requiresAuth: true, requiresAdmin: true },
    children: [
      {
        path: '',
        name: 'AdminDashboard',
        component: () => import('../views/admin/DashboardView.vue'),
      },
      {
        path: 'produtos',
        name: 'AdminProducts',
        component: () => import('../views/admin/ProductListView.vue'),
      },
      {
        path: 'relatorios',
        name: 'AdminReports',
        component: () => import('../views/admin/ReportsView.vue'),
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Global Guard
router.beforeEach((to, from, next) => {
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth)
  const requiresAdmin = to.matched.some((record) => record.meta.requiresAdmin)

  if (requiresAuth && !currentUser) {
    alert('Acesso negado: Faça login para continuar.')
    next('/') // Redireciona para a home
  } else if (requiresAdmin && currentUser?.role !== 'ADMIN') {
    alert('Acesso negado: Área restrita para Administradores.')
    next('/') // Redireciona se não tiver permissão
  } else {
    next() // Fluxo liberado
  }
})

export default router
