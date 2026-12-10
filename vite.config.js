import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
    allowedHosts: ['.loca.lt', '.trycloudflare.com', '.ngrok-free.app']
  },
  preview: {
    port: 4173,
    allowedHosts: ['.loca.lt', '.trycloudflare.com', '.ngrok-free.app']
  }
});
