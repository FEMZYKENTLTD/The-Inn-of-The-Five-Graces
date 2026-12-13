/* QA entry — rendered by qa/ssr-smoke.mjs through Vite's SSR pipeline. */
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import App from '../src/App'

export function render(route: string): string {
  return renderToString(
    createElement(MemoryRouter, { initialEntries: [route] }, createElement(App)),
  )
}
