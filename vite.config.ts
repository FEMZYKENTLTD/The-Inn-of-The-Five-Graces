import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * The canonical site URL differs per host (GitHub Pages project site, Vercel,
 * local preview). Set SITE_URL at build time; the plugin stamps it into the
 * HTML head and generates robots.txt + sitemap.xml for the same host.
 */
const SITE_URL = (
  process.env.VITE_SITE_URL ||
  'https://femzykentltd.github.io/The-Inn-of-The-Five-Graces'
).replace(/\/$/, '')

const SITEMAP_PATHS = ['/', '/accommodations', '/amenities', '/visit']

function siteMeta(): Plugin {
  return {
    name: 'site-meta',
    transformIndexHtml(html) {
      return html.replaceAll('%SITE_URL%', SITE_URL)
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${SITEMAP_PATHS.map(
          (p) =>
            `  <url>\n    <loc>${SITE_URL}${p === '/' ? '/' : p}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>${p === '/' ? '1.0' : '0.8'}</priority>\n  </url>`,
        ).join('\n')}\n</urlset>\n`,
      })
    },
    configureServer(server) {
      // Serve the generated meta files during development as well.
      server.middlewares.use((req, res, next) => {
        if (req.url === '/robots.txt') {
          res.setHeader('Content-Type', 'text/plain')
          res.end(`User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
          return
        }
        if (req.url === '/sitemap.xml') {
          res.setHeader('Content-Type', 'application/xml')
          res.end(
            `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${SITEMAP_PATHS.map(
              (p) =>
                `  <url>\n    <loc>${SITE_URL}${p === '/' ? '/' : p}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>${p === '/' ? '1.0' : '0.8'}</priority>\n  </url>`,
            ).join('\n')}\n</urlset>\n`,
          )
          return
        }
        next()
      })
    },
  }
}

// The site can be served from a sub-path (GitHub Pages project sites) or the
// domain root (Vercel, Netlify, local preview). Set VITE_BASE at build time to
// control the public path; it defaults to '/'.
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react(), tailwindcss(), siteMeta()],
  server: {
    host: '0.0.0.0',
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    allowedHosts: true,
  },
})
