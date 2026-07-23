import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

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
    react()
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