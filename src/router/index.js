import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '../store/user'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue'),
    meta: { title: '登录' }
  },
  {
    path: '/',
    component: () => import('../layout/Index.vue'),
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('../views/Dashboard.vue'),
        meta: { title: '数据看板', icon: 'DataLine' }
      },
      {
        path: 'users',
        name: 'Users',
        component: () => import('../views/users/Index.vue'),
        meta: { title: '用户管理', icon: 'User' }
      },
      {
        path: 'products',
        name: 'Products',
        component: () => import('../views/products/Index.vue'),
        meta: { title: '商品管理', icon: 'Goods' }
      },
      {
        path: 'orders',
        name: 'Orders',
        component: () => import('../views/orders/Index.vue'),
        meta: { title: '订单管理', icon: 'List' }
      },
      {
        path: 'community',
        name: 'Community',
        component: () => import('../views/community/Index.vue'),
        meta: { title: '社区管理', icon: 'ChatDotRound' }
      },
      {
        path: 'hotspots',
        name: 'Hotspots',
        component: () => import('../views/hotspots/Index.vue'),
        meta: { title: '热点资讯', icon: 'Reading' }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  
  if (to.path !== '/login' && !userStore.isLogin) {
    next('/login')
  } else if (to.path === '/login' && userStore.isLogin) {
    next('/')
  } else {
    next()
  }
})

export default router
