import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import App from './App.vue'
import router from './router'
import type { route } from './interface/index.ts'
import './api/mock.js'
import api from './api/api.js'
import { useAllstore } from '@/stores/index'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
const app = createApp(App)
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
// app.config.globalProperties.$api = api

app.use(createPinia())
const store = useAllstore()
store.addMenu(router, 'refresh')
app.use(router)
function isRoute(to: any) {
  return router.getRoutes().some((route) => route.path === to.path)
  console.log('router.getRoutes()', router.getRoutes())
}
router.beforeEach((to, from) => {
  if (to.path !== '/login' && !store.state.token) {
    return { name: 'login' }
  }
  if (!isRoute(to)) {
    return { name: '404' }
  }
})
app.use(ElementPlus)

app.mount('#app')
