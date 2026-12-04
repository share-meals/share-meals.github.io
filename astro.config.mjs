// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Organization site: served at the ROOT of the domain, so there is no base
// path and internal links are plain absolute paths like "/press".
//
// sharemeals.org is the canonical domain, and GitHub Pages serves the site
// there; share-meals.github.io redirects to it. Every absolute URL the site
// emits — canonicals, og:url, the sitemap entries, the Sitemap line in
// /robots.txt — is built from this, so it must name the host that actually
// serves the site.
//
// NOTE: this setting does not move the domain. That is the custom domain in
// the repository's Settings → Pages, with DNS pointed at GitHub Pages. There
// is no CNAME file in public/: a site deployed by a workflow ignores one.
const site = 'https://sharemeals.org';

// https://astro.build/config
export default defineConfig({
  site,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  // Pages from the old Gatsby site that still have somewhere sensible to go.
  // Every other old URL (initiatives, trailblazers, join-our-team, the Hunger
  // Action Series and the 2017–18 articles) 404s on purpose: that content is
  // gone, and landing on an unrelated page would hide that. GitHub Pages has
  // no server-side redirects, so Astro emits these as meta-refresh pages.
  redirects: {
    '/donate': '/',
    '/contact': '/',
    '/press': '/app',
    '/smart-pantry/one-pager': '/pantry-point',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
