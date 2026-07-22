import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://tvremotecontrol.vercel.app',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  redirects: {
    '/es/blog/resetear-control-samsung/': '/es/blog/',
    '/blog/codigos-universales-samsung/': '/blog/',
    '/blog/control-voz-samsung/': '/blog/'
  },
  integrations: [
    react(),
    sitemap({
      serialize(item) {
        if (item.url === 'https://tvremotecontrol.vercel.app/' || item.url === 'https://tvremotecontrol.vercel.app/es/') {
          item.changefreq = 'weekly';
          item.lastmod = '2026-07-16';
          item.priority = 1.0;
        } else {
          item.changefreq = 'weekly';
          item.lastmod = '2026-07-16';
          item.priority = 0.8;
        }
        return item;
      }
    })
  ],
  vite: {
    plugins: [tailwindcss()],
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    }
  },
  server: {
    port: 3000,
    host: '0.0.0.0'
  }
});