import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Core React bundle
          'react-vendor': ['react', 'react-dom'],
          // Animation libraries
          'motion': ['framer-motion', 'gsap', '@gsap/react', 'lenis'],
          // Three.js + R3F (heavy — code-split aggressively)
          'three-core': ['three'],
          'three-fiber': ['@react-three/fiber'],
          'three-drei': ['@react-three/drei'],
          'three-post': ['@react-three/postprocessing'],
          'three-physics': ['@react-three/rapier'],
        }
      }
    },
    // Target modern browsers for smaller bundles
    target: 'es2022',
  },
  optimizeDeps: {
    include: ['three', '@react-three/fiber', '@react-three/drei', 'lenis', 'maath'],
  },
})
