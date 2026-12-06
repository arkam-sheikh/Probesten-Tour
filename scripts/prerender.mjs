import fs from 'node:fs/promises'
import path from 'node:path'
import React from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'
import { navItems, navAliases } from '../src/data/siteNavigationData.js'
import about from '../src/data/catalog/about-us/content.js'
import { editorialRoutes } from '../src/data/editorialRoutes.js'

const origin = 'https://www.probestentours.com'
const routes = new Map([['/', []]])
function collect(items, parents = []) {
  for (const item of items) {
    const trail = [...parents, item]
    if (!routes.has(item.href)) routes.set(item.href, trail)
    collect(item.groups || item.items || [], trail)
  }
}
collect(navItems)
collect(editorialRoutes)
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const shell = await fs.readFile('dist/index.html', 'utf8')
const server = await createServer({ optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, hmr: false }, appType: 'custom' })
async function output(route, html) {
  const dest = path.join('dist', route, 'index.html')
  await fs.mkdir(path.dirname(dest), { recursive: true })
  await fs.writeFile(dest, html)
}
try {
  const { default: Travel } = await server.ssrLoadModule('/src/app/Travel.jsx')
  for (const [route, trail] of routes) {
    const metadata = route === '/about-us/' ? about.metadata : null
    const url = metadata?.canonical || origin + route
    const name = trail.map(item => item.label).reverse().join(' | ') || 'Tailor-made holidays from India'
    const title = metadata?.title || name + ' | ProBesten Tours'
    const rendered = renderToString(React.createElement(Travel, { url: route }))
    const ukStylesheet = '<link rel="stylesheet" href="/uk-ppc/campaign-integrated.css" data-precedence="uk-tour"/>'
    const markup = route === '/uk-ppc/' ? rendered.replace(ukStylesheet, '') : rendered
    const firstParagraph = markup.split('<h1')[1]?.match(/<p[^>]*>([^<]+)<\/p>/)?.[1]
    const editorial = editorialRoutes.find(item => item.href === route)
    const description = metadata?.description || editorial?.description || ((trail.length ? trail.at(-1).label + ' · ' : '') + (firstParagraph || ('Explore ' + name + ' with ProBesten Tours in New Delhi.')))
    const breadcrumbs = metadata ? [trail.at(-1)] : trail
    const schema = { '@context': 'https://schema.org', '@graph': [
      { '@type': 'TravelAgency', '@id': origin + '/#agency', name: 'ProBesten Tours Private Limited', url: origin, telephone: '+917011516551' },
      metadata ? { '@type': 'AboutPage', '@id': url + '#webpage', name: 'About ProBesten Tours', url, description, inLanguage: 'en-IN', mainEntity: { '@id': origin + '/#agency' }, breadcrumb: { '@id': url + '#breadcrumb' } }
        : { '@type': 'WebPage', name, url, publisher: { '@id': origin + '/#agency' } },
      { '@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: [{ label: 'Home', href: '/' }, ...breadcrumbs].map((item,i) => ({ '@type':'ListItem', position:i+1, name:item.label, item:origin+item.href })) }
    ] }
    const mainMarkup = markup.slice(markup.indexOf('<main'))
    const heroImage = mainMarkup.match(/<img[^>]+\bsrc="(\/(?:travel|images)\/[^"]+)"/)?.[1]
    const image = origin + (metadata?.socialImage || heroImage || '/travel/brand.webp')
    const safeDescription = metadata ? escape(description) : description.replaceAll('"', '&quot;')
    const socialDescription = metadata ? escape(metadata.socialDescription) : safeDescription
    const directives = metadata ? '<meta name="robots" content="'+escape(metadata.robots)+'"><meta property="og:locale" content="'+escape(metadata.socialLocale)+'">' : ''
    const head = directives+'<link rel="canonical" href="'+url+'"><meta property="og:url" content="'+url+'"><meta property="og:type" content="website"><meta property="og:title" content="'+escape(metadata?.socialTitle || title)+'"><meta property="og:description" content="'+socialDescription+'"><meta property="og:image" content="'+image+'"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script>'
    const html = shell.replace(/<title>.*?<\/title>/, '<title>'+escape(title)+'</title>').replace(/(<meta name="description" content=")[^"]*/, '$1'+safeDescription).replace('</head>',head+(route === '/uk-ppc/' ? ukStylesheet : '')+'</head>').replace('<div id="root"></div>',()=>'<div id="root">'+markup+'</div>')
    await output(route,html)
  }
  for(const [alias,canonical] of Object.entries({...navAliases,'/travel/':'/'})) {
    if(!routes.has(alias) && routes.has(canonical)) await output(alias,'<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url='+canonical+'"><link rel="canonical" href="'+origin+canonical+'"><a href="'+canonical+'">Continue to page</a>')
  }
  await output('/workspace/', shell.replace('</head>', '<meta name="robots" content="noindex,nofollow"></head>'))
  await fs.writeFile('dist/404.html',shell.replace('<div id="root"></div>','<div id="root">'+renderToString(React.createElement(Travel,{url:'/not-found'}))+'</div>').replace('</head>','<meta name="robots" content="noindex"></head>'))
  await fs.writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+[...routes.keys()].map(route=>'<url><loc>'+origin+route+'</loc></url>').join('')+'</urlset>')
  console.log('Rendered '+routes.size+' public routes, workspace shell and 404.')
} finally {
  await server.close()
}
