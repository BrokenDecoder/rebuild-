import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    fs: {
      // allow reading the sibling mirror/ and _tools/ folders for the file index
      allow: ['..'],
    },
  },
  build: { outDir: 'dist', sourcemap: false },
});
