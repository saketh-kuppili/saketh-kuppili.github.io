// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages: the deploy workflow sets SITE and BASE from the repository name.
// - User site (repo named <user>.github.io): BASE = "/"
// - Project site (any other repo name):        BASE = "/<repo-name>"
// Locally both fall back to the root.
export default defineConfig({
  site: process.env.SITE || 'http://localhost:4321',
  base: process.env.BASE || '/',
  trailingSlash: 'ignore',
});
