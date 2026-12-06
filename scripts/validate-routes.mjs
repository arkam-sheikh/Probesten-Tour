import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const origin = 'https://www.probestentours.com'
const urls = [...fs.readFileSync('dist/sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]))
const titles = new Set()
const descriptions = new Set()
const gaps = []
const otherBannerGaps = []
let largeBanners = 0
let photoCards = 0
const missingCardPhotos = new Map()
const missingLinks = new Set()
const fragmentTargets = new Map()
const verified = JSON.parse(fs.readFileSync('src/data/verifiedPhotographs.json', 'utf8'))
const photoUsages = new Map(Object.values(verified).map(photo => [photo, []]))
for (const url of urls) {
  const file = path.join('dist',url.pathname,'index.html')
  const html = fs.readFileSync(file,'utf8')
  for (const [photo, usages] of photoUsages) {
    const sources = [photo.src, photo.banner?.src, photo.banner?.preview].filter(Boolean)
    if (sources.some(source => html.includes(source))) usages.push(url.pathname)
  }
  assert.equal((html.match(/<h1\b/g)||[]).length,1,url.href)
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1]
  assert.ok(title && !titles.has(title),url.href+' title')
  titles.add(title)
  const description = html.match(/<meta\s+name="description"\s+content="([^"]+)"/)?.[1]
  assert.ok(description && !descriptions.has(description),url.href+' meta description')
  descriptions.add(description)
  assert.ok(html.includes('rel="canonical" href="'+url.href+'"'),url.href+' canonical')
  for (const [, href] of html.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)) {
    const target = new URL(href.replaceAll('&amp;', '&'), url)
    if (target.origin !== origin) continue
    if (!href.trim() || href.trim() === '#') {
      missingLinks.add(url.pathname + ' -> empty link target')
      continue
    }
    if (!target.hash) continue
    const documentPath = path.join('dist', decodeURIComponent(target.pathname), 'index.html')
    if (!fragmentTargets.has(documentPath)) {
      const destination = fs.existsSync(documentPath) ? fs.readFileSync(documentPath, 'utf8') : ''
      fragmentTargets.set(documentPath, new Set([...destination.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id)))
    }
    if (!fragmentTargets.get(documentPath).has(decodeURIComponent(target.hash.slice(1)))) {
      missingLinks.add(url.pathname + ' -> ' + target.pathname + target.hash)
    }
  }
  for (const match of html.matchAll(/<(?:img|a)\s[^>]*?\b(?:src|href)="([^"]+)"/g)) {
    const target = new URL(match[1].replaceAll('&amp;','&'),url)
    if (target.origin !== origin) continue
    const dest = path.join('dist',decodeURIComponent(target.pathname))
    if (!fs.existsSync(dest)) missingLinks.add(url.pathname+' -> '+target.pathname)
  }
  for (const [, sources] of html.matchAll(/<(?:source|img)\b[^>]*\bsrcset="([^"]+)"/gi)) {
    for (const source of sources.split(',')) {
      const target = new URL(source.trim().split(/\s+/)[0], url)
      if (target.origin === origin && !fs.existsSync(path.join('dist', decodeURIComponent(target.pathname)))) {
        missingLinks.add(url.pathname + ' -> ' + target.pathname)
      }
    }
  }
  for (const match of html.matchAll(/<article\b[^>]*\bdata-photo-card=""[^>]*>(.*?)<\/article>/gs)) {
    photoCards++
    const card = match[1]
    if (/<img\b/.test(card)) {
      assert.match(card, /<img\b[^>]*\balt="[^"]+"/, url.pathname + ' card image alt text')
      continue
    }
    const label = card.match(/<h3>(.*?)<\/h3>/s)?.[1]?.replaceAll('&amp;', '&').replaceAll('&#x27;', "'") || 'Unnamed card'
    if (!missingCardPhotos.has(label)) missingCardPhotos.set(label, [])
    missingCardPhotos.get(label).push(url.pathname)
  }
  if (!html.includes('class="destination-hero-image"')) {
    if (html.includes('Itinerary planner')) gaps.push(url.pathname)
    else if (html.includes('destination-intro')) otherBannerGaps.push(url.pathname)
  }
  if (/<img\b[^>]*class="destination-hero-image"[^>]*src="[^"]+-4k\.(?:jpg|webp)"/.test(html)) largeBanners++
}
fs.writeFileSync('docs/PHOTOGRAPHY-GAPS.md', '# Pages awaiting a matching banner photograph\n\n'
  + '## Itinerary pages\n\n' + (gaps.length ? gaps.map(route => '- ' + route).join('\n') : 'All itinerary pages have a banner photograph.')
  + '\n\n## Other catalogue pages\n\n'
  + 'These pages use text-led banners. No matching banner photograph is configured.\n\n'
  + otherBannerGaps.map(route => '- [' + route + '](' + new URL(route, origin).href + ')').join('\n') + '\n')
const missingCount = [...missingCardPhotos.values()].reduce((count, routes) => count + routes.length, 0)
const items = [...missingCardPhotos].sort(([a], [b]) => a.localeCompare(b))
fs.writeFileSync('docs/CARD-PHOTOGRAPHY-GAPS.md', '# Catalogue cards awaiting a matching photograph\n\n'
  + 'The static build contains ' + photoCards + ' catalogue cards. ' + missingCount + ' instances have no matching photograph configured.\n\n'
  + items.map(([label, routes]) => '- **' + label + '** · ' + routes.map(route => '[' + route + '](' + new URL(route, origin).href + ')').join(', ')).join('\n') + '\n')
const registry = [...photoUsages].map(([photo, usages]) => {
  const variants = [[photo.src, photo.width, photo.height]]
  if (photo.banner) {
    if (photo.banner.src !== photo.src) variants.push([photo.banner.src, photo.banner.width, photo.banner.height])
    variants.push([photo.banner.preview, photo.banner.previewWidth, photo.banner.previewHeight])
  }
  const files = variants.map(([file, width, height]) => '  - `public' + file + '`' + (width && height ? ' (' + width + ' × ' + height + ')' : ''))
  return [
    '## ' + photo.alt,
    '',
    '- ' + photo.artist + ' · [' + photo.license + '](' + photo.licenseUrl + ') · [Original photograph](' + photo.source + ')',
    '- Local files',
    ...files,
    '- Pages ' + (usages.length ? usages.map(route => '`' + route + '`').join(', ') : 'No rendered route currently references this photo'),
  ].join('\n')
})
fs.writeFileSync('docs/VERIFIED-PHOTOGRAPHY.md', '# Verified destination photographs\n\n' + registry.join('\n\n') + '\n')
assert.deepEqual([...missingLinks],[])
console.log(urls.length+' static public pages checked for H1, unique metadata, canonical and local link/image targets. '+gaps.length+' itinerary pages need hero photography.')
console.log(largeBanners + ' public routes publish a 4K banner source.')
console.log(photoCards + ' catalogue cards checked. ' + missingCount + ' cards still need matching photos.')
console.log(otherBannerGaps.length + ' other catalogue pages still use a text-led banner.')
