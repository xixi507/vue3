import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/login', // 重定向到首页
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/Login.vue'),
    },
    {
      path: '/404',
      name: '404',
      component: () => import('@/views/Four.vue'),
    },
    {
      path: '/main',
      name: 'main',
      component: () => import('@/views/Main.vue'),
      children: [],
    },
  ],
})

export default router
