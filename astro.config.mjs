// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://afgrantec.com',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
    server: {
      // `astro dev` no ejecuta PHP: reenvía solo /api/contact.php a `pnpm dev:api`.
      // No proxyar /api/* completo: también captura la importación Vite de
      // /api/rules.json?import, que debe resolver el propio servidor de Astro.
      proxy: {
        '/api/contact.php': {
          target: 'http://127.0.0.1:8081',
          changeOrigin: false,
        },
      },
    },
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Work Sans',
      cssVariable: '--font-work-sans',
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/work-sans-latin-variable.woff2'],
            weight: '100 900',
            style: 'normal',
            unicodeRange: [
              'U+0000-00FF',
              'U+0131',
              'U+0152-0153',
              'U+02BB-02BC',
              'U+02C6',
              'U+02DA',
              'U+02DC',
              'U+0304',
              'U+0308',
              'U+0329',
              'U+2000-206F',
              'U+20AC',
              'U+2122',
              'U+2191',
              'U+2193',
              'U+2212',
              'U+2215',
              'U+FEFF',
              'U+FFFD',
            ],
          },
        ],
      },
    },
  ],
});
