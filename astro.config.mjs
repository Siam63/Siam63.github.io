import { defineConfig } from 'astro/config';

// Served from the root of https://siam63.github.io, so no `base` is needed.
export default defineConfig({
  site: 'https://siam63.github.io',
  vite: { build: { target: ['safari14', 'firefox90', 'chrome90'] } },
});
