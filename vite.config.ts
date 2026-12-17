import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/movie-recap3/',
  plugins: [react()],
  server: {
    port: 5173,
  },
});
