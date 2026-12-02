// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  // Cambiar por el dominio definitivo cuando esté (ej: https://puentecolgante.com.ar)
  site: 'https://puente-colgante-srl.vercel.app',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [react()],
});
