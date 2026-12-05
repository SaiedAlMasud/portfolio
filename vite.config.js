import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [tailwindcss(), react()],
  build: {
    rolldownOptions: {
      output: {
        // Split large vendor libraries into their own long-term-cacheable
        // chunks instead of shipping one ~536 kB entry chunk. The 3D bundle
        // is already a separate dynamic chunk; maxSize keeps every emitted
        // file below Vite's 500 kB warning without raising the limit.
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
              priority: 40,
            },
            {
              name: 'gsap-vendor',
              test: /node_modules[\\/]gsap[\\/]/,
              priority: 30,
            },
            {
              name: 'motion-vendor',
              test: /node_modules[\\/](motion|framer-motion)[\\/]/,
              priority: 30,
            },
            {
              name: 'lenis-vendor',
              test: /node_modules[\\/]lenis[\\/]/,
              priority: 30,
            },
            {
              name: 'three-vendor',
              test: /node_modules[\\/](three|@react-three)[\\/]/,
              priority: 20,
              maxSize: 420000,
            },
          ],
        },
      },
    },
  },
})
