import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          'proxy-shell': ['@titaniumnetwork-dev/ultraviolet', '@mercuryworkshop/epoxy-tls', '@mercuryworkshop/bare-mux', '@mercuryworkshop/wisp-js', '@mercuryworkshop/libcurl-transport'],
          'vendor': ['react', 'react-dom', 'react-router-dom', 'zustand', '@tanstack/react-query', '@supabase/supabase-js'],
        },
      },
    },
  },
  server: {
    port: 5173,
    host: true,
  },
  optimizeDeps: {
    exclude: ['@titaniumnetwork-dev/ultraviolet'],
  },
})
