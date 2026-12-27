import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://gvrgowtham.github.io',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    assets: '_astro',
  },
});
