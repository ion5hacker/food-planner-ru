import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

// На GitHub Pages сайт живёт по адресу /<имя-репозитория>/, на своём домене — в корне.
const base = process.env.VITE_BASE ?? '/food-planner-ru/';

export default defineConfig({
  base,
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg'],
      manifest: {
        name: 'Сытая неделя',
        short_name: 'Сытая неделя',
        description: 'Меню на неделю под ваш бюджет и список покупок',
        lang: 'ru',
        start_url: '.',
        scope: '.',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#2f7d4f',
        icons: [{ src: 'icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }],
      },
    }),
  ],
  test: {
    name: 'web',
    environment: 'jsdom',
  },
});
