import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

export default defineConfig({
  plugins: [vue()],

  // 打包静态资源用相对路径，部署不白屏
  base: './',

  resolve: {
    alias: {
      // 配置 @ 指向 src，以后可以随便用 @/xxx
      '@': path.resolve(__dirname, './src')
    }
  },

  build: {
    // 打包分包拆分，减小首屏体积
    rollupOptions: {
      output: {
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]'
      }
    }
  }
})