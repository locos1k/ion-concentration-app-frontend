import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

const REPO_NAME = 'ion-concentration-app-frontend';

const certKeyPath = path.resolve('certs/cert.key');
const certCrtPath = path.resolve('certs/cert.crt');
const https =
  fs.existsSync(certKeyPath) && fs.existsSync(certCrtPath)
    ? { key: fs.readFileSync(certKeyPath), cert: fs.readFileSync(certCrtPath) }
    : undefined;

export default defineConfig(({ command }) => ({
  base: command === 'build' ? `/${REPO_NAME}/` : '/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      devOptions: { enabled: true },
      manifest: {
        name: 'Растворы электролитов',
        short_name: 'Растворы',
        description: 'Каталог растворов электролитов: молярная концентрация и pH',
        start_url: '.',
        scope: '.',
        display: 'standalone',
        orientation: 'portrait-primary',
        background_color: '#0F1117',
        theme_color: '#0F1117',
        icons: [
          { src: 'pwa-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,PNG,mp4,MP4,mov}'],
        maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
        navigateFallback: 'index.html',
        navigateFallbackDenylist: [/^\/api\//, /^\/solution-assets\//],
        cleanupOutdatedCaches: true,
      },
    }),
  ],
  server: {
    host: true,
    port: 3000,
    https,
    proxy: {
      '/api': { target: 'http://localhost:8000', changeOrigin: true },
      '/solution-assets': { target: 'http://localhost:9000', changeOrigin: true },
    },
  },
}));