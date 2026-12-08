// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://stefannyffenegger.github.io',
  base: '/votevis',
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    locales: ['de', 'fr', 'it'],
    defaultLocale: 'de',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});
