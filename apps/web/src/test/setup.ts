import { JSDOM } from 'jsdom'
import { createRequire } from 'node:module'

const { window } = new JSDOM('<!doctype html><html><body></body></html>')

if (!globalThis.DOMParser) {
  globalThis.DOMParser = window.DOMParser
}

if (typeof (globalThis as any).document === 'undefined' && typeof (globalThis as any).require === 'undefined') {
  ;(globalThis as any).require = createRequire(import.meta.url)
}
