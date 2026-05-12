// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'  // if your project uses React (most Base44 do)

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src',  // This maps @/ to your src/ folder
      // If you have other aliases from Base44, add them here, e.g.:
      // '@/components': '/src/components',
    }
  }
})


// import react from '@vitejs/plugin-react'
// import { defineConfig } from 'vite'

// // https://vite.dev/config/
// export default defineConfig({
//   logLevel: 'error', // Suppress warnings, only show errors
//   plugins: [
//     react(),
//   ]
// });

