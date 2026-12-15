import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    host: true,
    port: 2000,
    strictPort: true,
    open: false,
  },
});
