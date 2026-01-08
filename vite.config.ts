import { defineConfig } from 'vite'
import uni from '@dcloudio/vite-plugin-uni'
import UnoCSS from 'unocss/vite'
import { join } from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  optimizeDeps: {
    // 强制 Vite 预构建 TanStack Query 的核心依赖和兼容层
    include: [
      '@tanstack/query-core', 
      'vue-demi',             
      // 虽然 match-sorter-utils 预构建失败，但保留前两者以供需要
    ], 
  },
  plugins: [
    uni(),
    UnoCSS() // 会自动读取 uno.config.ts
  ],
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
        // 保持此配置以消除 Dart Sass 的 Deprecation Warning
        silenceDeprecations: ['legacy-js-api'] 
      }
    }
  },

  resolve: {
    alias: {
      '@': '/src'
    }
  },
  server: {
    port: 3000,
    open: false,
    host: '0.0.0.0'
  },
  build: {
    target: 'es2015',
    cssCodeSplit: false,
    minify: false,
    // minify: 'terser',
    // terserOptions: {
    //   compress: {
    //     drop_console: true,
    //     drop_debugger: true
    //   }
    // },
    // ===============================================
    // 核心修复：移除错误的 external 配置，让 Rollup 正常打包依赖
    // ===============================================
    rollupOptions: {
      external: [],
    },
    // ===============================================
  }
})