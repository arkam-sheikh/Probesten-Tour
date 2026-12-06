import fs from 'node:fs/promises'
import { chromium } from '@playwright/test'

const origin = process.env.IMAGE_AUDIT_ORIGIN || 'http://127.0.0.1:5197'
const sitemap = await fs.readFile('dist/sitemap.xml', 'utf8')
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname)
const queue = [1440, 768, 390].flatMap(width => routes.map(route => ({ width, route })))
const checked = []
const failed = []
const heroQuality = []
const upscaled = []
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHROMIUM_CHANNEL || undefined })
try {
  await Promise.all(Array.from({ length: 4 }, async () => {
    const context = await browser.newContext({ javaScriptEnabled: false })
    const page = await context.newPage()
    try {
      while (queue.length > 0) {
        const { width, route } = queue.shift()
        try {
          await page.setViewportSize({ width, height: 900 })
          const response = await page.goto(new URL(route, origin).href, { waitUntil: 'domcontentloaded' })
          if (!response?.ok()) throw new Error('Unexpected HTTP status ' + response?.status())
          const result = await page.evaluate(async () => {
            const images = [...document.querySelectorAll('img')]
            const backgroundUrls = new Set()
            for (const element of document.querySelectorAll('[style*="url("], .hero, .destination-intro, .site-menu-photo')) {
              for (const [, url] of getComputedStyle(element).backgroundImage.matchAll(/url\(["']?([^"')]+)["']?\)/g)) backgroundUrls.add(url)
            }
            const backgrounds = [...backgroundUrls].map(url => {
              const image = new Image()
              image.src = url
              return image
            })
            const deadline = new Promise(resolve => setTimeout(resolve, 6500))
            for (const image of images) image.loading = 'eager'
            await Promise.race([Promise.allSettled([...images, ...backgrounds].map(image => image.decode())), deadline])
            return {
              images: images.length + backgrounds.length,
              failed: [...images, ...backgrounds].filter(image => !image.complete || image.naturalWidth === 0).map(image => image.currentSrc || image.src),
              heroes: [...document.querySelectorAll('.destination-hero-image, .hero img')].map(
                image => ({ src: image.currentSrc || image.src, width: image.naturalWidth, height: image.naturalHeight }),
              ),
              upscaled: images.flatMap(image => {
                const bounds = image.getBoundingClientRect()
                if (bounds.width < 120 || bounds.height < 80 || image.naturalWidth === 0) return []
                const widthRatio = image.naturalWidth / bounds.width
                const heightRatio = image.naturalHeight / bounds.height
                const fit = getComputedStyle(image).objectFit
                const ratio = fit === 'contain' || fit === 'scale-down'
                  ? Math.max(widthRatio, heightRatio)
                  : Math.min(widthRatio, heightRatio)
                return ratio < 0.98 ? [{
                  src: image.currentSrc || image.src,
                  width: image.naturalWidth, height: image.naturalHeight,
                  renderedWidth: Math.round(bounds.width), renderedHeight: Math.round(bounds.height),
                }] : []
              }),
            }
          })
          checked.push({ route, width, images: result.images })
          if (width === 1440) for (const image of result.heroes) {
            if (image.width < 1920 || image.height < 960) heroQuality.push({ route, ...image })
          }
          for (const image of result.upscaled) upscaled.push({ route, viewport: width, ...image })
          for (const src of result.failed) failed.push({ route, width, src })
        } catch (error) {
          failed.push({ route, width, message: error.message })
        }
      }
    } finally {
      await context.close()
    }
  }))
} finally {
  await browser.close()
}
const report = heroQuality.sort((a, b) => a.route.localeCompare(b.route)).map(
  item => '- `' + item.route + '` · `' + new URL(item.src).pathname + '` · ' + item.width + ' × ' + item.height + ' px, below the 1920 × 960 desktop source target.',
)
await fs.writeFile('docs/HERO-QUALITY-GAPS.md', '# Remaining desktop hero resolution gaps\n\n'
  + (report.join('\n') || 'All measured desktop heroes met the source target.') + '\n')
const stretched = upscaled.sort((a, b) => a.route.localeCompare(b.route) || b.viewport - a.viewport).map(
  item => '- `' + item.route + '` · `' + new URL(item.src).pathname + '` · '
    + item.width + ' × ' + item.height + ' px source rendered at ' + item.renderedWidth + ' × ' + item.renderedHeight
    + ' CSS px at a ' + item.viewport + ' px viewport.',
)
await fs.writeFile('docs/IMAGE-UPSCALE-GAPS.md', '# Images rendered above source resolution\n\n'
  + (stretched.join('\n') || 'No images exceeded their measured source resolution.') + '\n')
console.log(JSON.stringify({ routes: routes.length, pageVisits: checked.length, decodedImageInstances: checked.reduce((total, page) => total + page.images, 0), belowHeroTarget: heroQuality.length, upscaled: upscaled.length, failed }, null, 2))
if (failed.length) process.exitCode = 1
