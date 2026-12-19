import path from 'node:path'

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
        design1: path.resolve(__dirname, 'Designs/design1.html'),
        design2: path.resolve(__dirname, 'Designs/design2.html'),
        design3: path.resolve(__dirname, 'Designs/design3.html'),
        design4: path.resolve(__dirname, 'Designs/design4.html'),
        design5: path.resolve(__dirname, 'Designs/design5.html'),
      },
    },
  },
})
