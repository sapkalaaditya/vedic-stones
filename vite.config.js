import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalized = id.replace(/\\/g, '/');
          if (
            normalized.includes('node_modules/react/') ||
            normalized.includes('node_modules/react-dom/') ||
            normalized.includes('node_modules/react-router-dom/') ||
            normalized.includes('node_modules/react-router/')
          ) {
            return 'react-vendor';
          }
          if (normalized.includes('node_modules/lucide-react/')) {
            return 'ui-icons';
          }
          return undefined;
        },
      },
    },
  },
});
