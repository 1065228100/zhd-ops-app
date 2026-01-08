import { createSSRApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import { VueQueryPlugin } from '@tanstack/vue-query'
import App from './App.vue'
import 'uno.css'

export function createApp() {
  const app = createSSRApp(App)

  // 配置 Pinia
  const pinia = createPinia()
  pinia.use(piniaPluginPersistedstate)
  app.use(pinia)

  // 配置 Vue Query
  app.use(VueQueryPlugin, {
    queryClientConfig: {
      defaultOptions: {
        queries: {
          staleTime: 1000 * 60 * 5, // 5分钟
          cacheTime: 1000 * 60 * 30, // 30分钟
          retry: 2,
          refetchOnWindowFocus: false
        }
      }
    }
  })

  return {
    app,
    pinia
  }
}
