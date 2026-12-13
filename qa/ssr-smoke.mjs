/* Temporary QA smoke test — renders every route to string to catch runtime errors. */
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const nm = (p) => path.resolve(root, 'node_modules', p)

const routes = ['/', '/accommodations', '/amenities', '/visit', '/definitely-not-a-page']

const vite = await createServer({
  root,
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
  resolve: {
    alias: [
      // Point the routers at their ESM builds so Node's CJS named-export
      // detection quirks don't affect the smoke test.
      { find: /^react-router-dom$/, replacement: nm('react-router-dom/dist/index.mjs') },
      { find: /^react-router$/, replacement: nm('react-router/dist/development/index.mjs') },
    ],
  },
})

let failed = false
try {
  const { render } = await vite.ssrLoadModule('/qa/entry.tsx')
  for (const route of routes) {
    const html = render(route)
    const ok = html.length > 2000
    console.log(`${ok ? 'PASS' : 'FAIL'} ${route} (${html.length} chars)`)
    if (!ok) failed = true
    if (route === '/' && !html.includes('The Five Graces')) {
      console.log('FAIL home page missing expected title text')
      failed = true
    }
    if (route === '/definitely-not-a-page' && !html.includes('404')) {
      console.log('FAIL 404 page missing marker')
      failed = true
    }
  }
} catch (err) {
  failed = true
  console.error('RENDER ERROR:', err)
} finally {
  await vite.close()
}
process.exit(failed ? 1 : 0)
