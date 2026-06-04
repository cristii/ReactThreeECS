import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import wasm from 'vite-plugin-wasm';

export default defineConfig({
  plugins: [wasm(), react()],
  server: { host: '0.0.0.0' },
  optimizeDeps: { exclude: ['@dimforge/rapier3d'] },
});
