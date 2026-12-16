import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // GitHub Pages 项目站部署在 /<仓库名>/ 子路径下，本地开发仍用根路径
  base: process.env.GITHUB_ACTIONS === 'true' ? '/Professional-interview-tracker/' : '/',
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
});
