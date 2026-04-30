import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

export default defineConfig({
  plugins: [vue()],
  server: {
    proxy: {
      // 所有以 /api 开头的请求，都会被代理到目标地址
      '/api': {
        target: 'https://mock.apifox.com/m1/4443241-0-default', // 你的接口地址
        changeOrigin: true, // 开启跨域
        rewrite: (path) => path.replace(/^\/api/, '') // 把 /api 去掉，拼接真实路径
      }
    }
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  }
})