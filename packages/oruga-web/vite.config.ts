import { defineConfig } from 'vite'
import path from 'node:path'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: {
          isCustomElement: tag => tag.startsWith('o-') // Oruga prefix
        }
      }
    })
  ],
  build: {
    lib: {
      entry: './main.ce.ts',
      name: 'oruga-web',
      fileName: 'oruga-web',
      formats: ['es', 'umd']
    },
    rollupOptions: {
      external: ['vue'],
      output: {
        globals: {
          vue: 'Vue'
        }
      }
    }
  },
   resolve: {
    alias: {
        '@': path.resolve(__dirname, '../oruga/src')
    }
  }
})

