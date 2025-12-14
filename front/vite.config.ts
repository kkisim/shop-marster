import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:80',
        changeOrigin: true
      },
      // 백엔드 로그인/정적 리소스 프록시 (개발 시 /members 경로 접근용)
      '/members': {
        target: 'http://localhost:80',
        changeOrigin: true
      },
      '/css': {
        target: 'http://localhost:80',
        changeOrigin: true
      },
      '/js': {
        target: 'http://localhost:80',
        changeOrigin: true
      },
      '/img': {
        target: 'http://localhost:80',
        changeOrigin: true
      }
    }
  }
});
