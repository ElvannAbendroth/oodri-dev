import { defineConfig } from 'astro/config'

import tailwindcss from '@tailwindcss/vite'
import react from '@astrojs/react'
import vercel from '@astrojs/vercel'
import sitemap from '@astrojs/sitemap'
import { siteConfig, excludedSitemapPaths } from './src/lib/siteConfig'

// https://astro.build/config
export default defineConfig({
  site: siteConfig.url,
  integrations: [
    react(),
    sitemap({
      filter: page => !excludedSitemapPaths.some(path => page.includes(path)),
    }),
  ],
  output: 'server',
  adapter: vercel(),
  vite: { plugins: [tailwindcss()] },
  redirects: {
    '/portfolio': '/projects',
    '/portfolio/[slug]': '/projects/[slug]',
    '/projects/trustme': { status: 301, destination: '/case-studies/trust-me-im-an-engineer' },
    '/pdf/trustme':
      'https://www.dropbox.com/scl/fi/z8wscrl90s15g6bief0b6/Trust-Me-I-m-an-Engineer-Branding.pdf?rlkey=7o6fbaq9zt81wkobwxb4tcryo&dl=0',
  },
})
