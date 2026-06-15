import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://nayepankh.com',
  integrations: [
    vue(),
    tailwind(),
    sitemap(),
  ],
  vite: {
    ssr: {
      external: ['svgo']
    }
  },
  output: 'static',
  compressHTML: true,
  prefixAssets: false
});
