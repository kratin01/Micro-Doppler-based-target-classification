import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Add aliases if necessary
      '@aeternity/ui': path.resolve(__dirname, 'node_modules/@aeternity/ui'),
      'react-toastify': path.resolve(__dirname, 'node_modules/react-toastify'),
    },
  },
});
