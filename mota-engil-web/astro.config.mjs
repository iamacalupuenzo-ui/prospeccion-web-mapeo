import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: process.env.BASE || '/',
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
});
