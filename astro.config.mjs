// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Tunnels publics autorisés (test à distance)
const allowedHosts = ['.trycloudflare.com', '.lhr.life', '.pinggy-free.link', '.free.pinggy.net'];

export default defineConfig({
  server: { host: true, port: 4321 },
  vite: {
    plugins: [tailwindcss()],
    server: { allowedHosts },
    preview: { allowedHosts },
  },
});
