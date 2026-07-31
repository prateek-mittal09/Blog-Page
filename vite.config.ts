import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // The QA API likely doesn't send CORS headers for browser requests.
    // Proxying /api/* through the Vite dev server avoids that entirely —
    // switch src/api/blog.ts's BASE_URL to '/api/blog/blogs/v4/blog' if you use this.
    proxy: {
      '/api': {
        target: 'https://qa7.parentune.com',
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
