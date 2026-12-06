import { navAliases } from '../data/siteNavigationData'

// Static rendering loads all pages in the build process. Browsers request only
// the module for the current URL before replacing its prerendered markup.
const pages = import.meta.env.SSR
  ? import.meta.glob('../pages/catalog/**/*.jsx', { eager: true, import: 'default' })
  : import.meta.glob('../pages/catalog/**/*.jsx', { import: 'default' })

const entries = Object.entries(pages).map(([file, page]) => [
  file.slice('../pages/catalog'.length, file.lastIndexOf('/') + 1), page,
])
const loaders = Object.fromEntries(entries)
export const routePages = import.meta.env.SSR ? loaders : {}

export async function loadPublicPage(pathname) {
  const path = pathname.toLowerCase().replace(/\/$/, '') + '/'
  const canonical = navAliases[path] || path
  if (loaders[canonical]) routePages[canonical] = await loaders[canonical]()
}
