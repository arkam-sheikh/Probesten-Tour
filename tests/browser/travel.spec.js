import { test, expect } from '@playwright/test'

function decodedImageWidth(image) {
  return image.evaluate(async element => {
    element.loading = 'eager'
    await element.decode()
    return element.naturalWidth
  })
}

const dubai = '/international-tour-packages/dubai-tour-packages/'
for (const route of ['/', dubai, '/contact-us/', '/privacy-policy/', '/terms-and-conditions/', '/workspace/', '/uk-ppc/']) {
  test('responsive layout '+route, async ({page}) => {
    const exceptions=[]
    page.on('pageerror',e=>exceptions.push(e.message))
    await page.goto(route)
    await expect(page.locator('h1')).toHaveCount(1)
    await page.evaluate(()=>document.fonts.ready)
    for (const width of [320,375,390,480,768,1024,1280,1440,1920]) {
      await page.setViewportSize({width,height:900})
      await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth),{message:route+' at '+width,timeout:2000}).toBeLessThanOrEqual(1)
    }
    expect(exceptions).toEqual([])
  })
}

test('mobile navigation and itinerary enquiry',async ({page})=>{
  await page.setViewportSize({width:390,height:844})
  await page.goto(dubai)
  await page.getByRole('button',{name:'Open menu'}).click()
  await page.getByRole('button',{name:'Support',exact:true}).click()
  await expect(page.getByRole('link',{name:'Contact Us',exact:true}).first()).toBeVisible()
  await page.keyboard.press('Escape')
  await page.getByRole('button',{name:'At leisure'}).click()
  await expect(page.getByRole('button',{name:'At leisure'})).toHaveAttribute('aria-pressed','true')
  await page.getByRole('button',{name:'Request this itinerary'}).click()
  const dialog=page.getByRole('dialog')
  await expect(dialog.getByLabel('Destination')).toHaveValue('Dubai')
  await dialog.getByLabel('Full name').fill('Test traveller')
  await dialog.getByLabel('Departure city').fill('Delhi')
  await dialog.getByRole('button',{name:'Review enquiry'}).click()
  await expect(dialog.getByRole('link',{name:'Continue to WhatsApp'})).toHaveAttribute('href',/wa\.me\/917011516551\?text=.*Dubai/)
})

test('direct links survive refresh and unknown routes show the recovery page', async ({ page }) => {
  await page.goto(dubai)
  await page.reload()
  await expect(page.getByRole('heading', { level: 1, name: 'Dubai' })).toBeVisible()
  await page.goto('/missing-tour-page/')
  await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/')
})

test('Japan displays a separate local photo and enquiry for each featured place', async ({ page }) => {
  await page.goto('/international-tour-packages/japan-tour-packages/')
  const places = page.getByRole('region', { name: 'Famous places to visit in Japan' })
  await expect(places.getByRole('article')).toHaveCount(6)
  for (const name of ['Tokyo', 'Kyoto', 'Osaka', 'Mount Fuji', 'Nara', 'Hiroshima']) {
    const card = places.getByRole('article').filter({ has: page.getByRole('heading', { name, exact: true }) })
    const image = card.getByRole('img', { name: new RegExp(name) })
    await expect.poll(() => decodedImageWidth(image)).toBeGreaterThan(0)
  }
  const kyoto = places.getByRole('article').filter({ has: page.getByRole('heading', { name: 'Kyoto', exact: true }) })
  await kyoto.getByRole('button', { name: 'Include in my trip' }).click()
  const dialog = page.getByRole('dialog')
  await expect(dialog.getByLabel('Destination')).toHaveValue('Japan')
  await expect(dialog.getByLabel('Trip preferences')).toHaveValue('Kyoto')
})

test('Italy hero overlays the enquiry form and links to the image sources page', async ({ page }) => {
  await page.goto('/international-tour-packages/italy-tour-packages/')
  const hero = page.locator('.destination-intro')
  const photo = hero.getByRole('img', { name: 'Florence' })
  await expect.poll(() => photo.evaluate(image => image.naturalWidth)).toBeGreaterThan(0)
  const photoBox = await photo.boundingBox()
  const formBox = await hero.locator('form').boundingBox()
  expect(formBox.y).toBeLessThan(photoBox.y + photoBox.height)
  await expect(hero.getByText('Photo credits')).toHaveCount(0)
  await expect(page.getByRole('link', { name: 'Image Sources' })).toHaveAttribute('href', '/image-sources/')
  await hero.getByLabel('Where to visit').selectOption('Rome piazzas')
  await hero.getByRole('button', { name: 'See my travel options' }).click()
  await expect(page.getByRole('dialog').getByLabel('Trip preferences')).toHaveValue('Rome piazzas')
})

test('New York uses the Bow Bridge photo and links to its credit', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#top')
  const navigation = page.getByRole('navigation', { name: 'Main navigation' })
  await navigation.getByRole('button', { name: 'Open menu' }).click()
  await navigation.getByRole('button', { name: 'International Tours', exact: true }).click()
  await navigation.getByRole('button', { name: 'Americas', exact: true }).click()
  await navigation.getByRole('link', { name: 'New York', exact: true }).click()
  await expect(page).toHaveURL(/\/usa-tour-packages\/new-york-tour-packages\/$/)
  const card = page.getByRole('article').filter({ has: page.getByRole('heading', { name: 'Central Park paths' }) })
  const photo = card.getByRole('img', { name: /Bow Bridge.*Central Park/ })
  await expect.poll(() => photo.evaluate(async image => {
    image.loading = 'eager'
    await image.decode()
    return [image.naturalWidth, image.naturalHeight]
  })).toEqual([1600, 900])
  await page.getByRole('link', { name: 'Image Sources' }).click()
  await expect(page.getByRole('heading', { name: 'Image Sources', level: 1 })).toBeVisible()
  await expect(page.getByRole('link', { name: /Bow Bridge.*Central Park/ })).toHaveAttribute('href', /commons\.wikimedia\.org/)
})

test('both blog hubs link to the first international trip guide', async ({ page }) => {
  const title = 'How to Plan Your First International Trip from India'
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto(width === 1440 ? '/blogs/' : '/travel-blogs/')
    await page.getByRole('link', { name: title, exact: true }).click()
    await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible()
    await expect.poll(() => page.locator('.destination-hero-image').evaluate(image => image.naturalWidth)).toBeGreaterThan(0)
    await expect(page.getByRole('button', { name: 'Plan my first international trip' })).toBeVisible()
  }
})

test('careers, callback and custom itinerary expose the expected contact and review steps', async ({ page }) => {
  await page.goto('/careers-in-pro-besten-tours/')
  await expect(page.getByRole('link', { name: 'Introduce your services on WhatsApp' })).toHaveAttribute('href', /wa\.me\/917011516551\?text=.*travel%20partner/)
  await expect(page.getByRole('link', { name: 'Email ProBesten Tours' })).toHaveAttribute('href', 'mailto:info@probestentours.com')
  await page.goto('/request-a-free-callback/')
  await expect(page.getByRole('link', { name: 'Request a callback on WhatsApp' })).toHaveAttribute('href', /wa\.me\/917011516551\?text=.*callback/)
  await expect(page.getByRole('link', { name: 'Call +91 70115 16551' })).toHaveAttribute('href', 'tel:+917011516551')
  await page.goto('/international-tours/customized-tour-packages/')
  await page.getByRole('button', { name: 'Build my itinerary' }).first().click()
  const dialog = page.getByRole('dialog')
  await dialog.getByLabel('Full name').fill('Test traveller')
  await dialog.getByLabel('Destination').fill('Singapore')
  await dialog.getByLabel('Departure city').fill('Delhi')
  await dialog.getByLabel('Trip preferences').fill('Two rooms and flexible sightseeing')
  await dialog.getByRole('button', { name: 'Review enquiry' }).click()
  await expect(dialog.getByRole('heading', { name: 'Review your enquiry' })).toBeVisible()
  await expect(dialog.getByRole('link', { name: 'Continue to WhatsApp' })).toHaveAttribute('href', /wa\.me\/917011516551\?text=.*Singapore/)
})

test('Thailand uses a full-width HD banner on desktop and mobile', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/international-tour-packages/thailand-tour-packages/')
  const photo = page.locator('.destination-hero-image')
  await expect.poll(() => photo.evaluate(image => image.naturalWidth)).toBeGreaterThanOrEqual(3840)
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 })
    const bounds = await photo.boundingBox()
    const pageWidth = await page.evaluate(() => document.documentElement.clientWidth)
    expect(Math.abs(bounds.x)).toBeLessThan(1)
    expect(Math.abs(bounds.width - pageWidth)).toBeLessThan(1)
  }
  await expect.poll(() => photo.evaluate(image => image.naturalWidth)).toBe(1280)
  const cards = page.locator('#places-to-visit article')
  await expect(cards).toHaveCount(3)
  for (const [index, label] of ['Bangkok', /Wat Chedi Luang/, /Railay Beach/].entries()) {
    const image = cards.nth(index).getByRole('img', { name: label })
    await expect.poll(() => decodedImageWidth(image)).toBeGreaterThan(0)
  }
})

test('South Africa breadcrumbs sit on the banner directly below the header', async ({ page }) => {
  await page.goto('/international-tour-packages/south-africa-tour-packages/')
  const banner = page.locator('.destination-hero-image')
  const breadcrumb = page.getByRole('navigation', { name: 'Breadcrumb' })
  await expect(breadcrumb).toContainText('South Africa')
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 })
    const bounds = await banner.boundingBox()
    const header = await page.locator('.site-header').boundingBox()
    const crumbs = await breadcrumb.boundingBox()
    expect(Math.abs(bounds.y - header.y - header.height)).toBeLessThan(1)
    expect(crumbs.y).toBeGreaterThanOrEqual(bounds.y)
    expect(crumbs.y + crumbs.height).toBeLessThan(bounds.y + bounds.height)
  }
})

test('About Us publishes the supplied metadata and company page', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 })
  await page.goto('/about-us/')
  await expect(page).toHaveTitle('About ProBesten Tours | Travel Agency & Tour Operator in Delhi | India')
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://www.probestentours.com/about-us/')
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'en_IN')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('About ProBesten Tours')
  const image = page.getByRole('img', { name: /Bara Gumbad/ })
  await expect.poll(() => image.evaluate(element => element.naturalWidth)).toBe(1920)
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1)
  await page.locator('#about-faq summary').first().click()
  await expect(page.locator('#about-faq details').first()).toHaveAttribute('open', '')
  await page.getByRole('button', { name: 'Plan Your Next Holiday' }).first().click()
  await expect(page.getByRole('dialog')).toBeVisible()
})

test('Vietnam attraction cards load their matching photographs', async ({ page }) => {
  await page.goto('/international-tour-packages/vietnam-tour-packages/')
  const cards = page.locator('#places-to-visit article')
  const places = [
    ['Hanoi old quarter', /Hanoi Old Quarter/],
    ['Hoi An lantern streets', /Lanterns at night in Hoi An/],
    ['Mekong Delta waterways', /Cai Rang Floating Market/],
  ]
  await expect(cards).toHaveCount(places.length)
  for (const [name, alt] of places) {
    const card = cards.filter({ has: page.getByRole('heading', { name, exact: true }) })
    const image = card.getByRole('img', { name: alt })
    await expect.poll(() => decodedImageWidth(image)).toBeGreaterThan(0)
  }
})

test('Singapore shows the matching river, gardens and Sentosa photographs', async ({ page }) => {
  await page.goto('/international-tour-packages/singapore-tour-packages/')
  const cards = page.locator('#places-to-visit article')
  const photos = [/Boat Quay on the Singapore River/, /Gardens by the Bay/, /Palawan Beach on Sentosa/]
  await expect(cards).toHaveCount(photos.length)
  for (const [index, alt] of photos.entries()) {
    const image = cards.nth(index).getByRole('img', { name: alt })
    await expect.poll(() => decodedImageWidth(image)).toBeGreaterThan(0)
  }
})

test('Bali cards show photographs of the rice terraces, Sanur and Uluwatu', async ({ page }) => {
  await page.goto('/international-tour-packages/bali-tour-packages/')
  const cards = page.locator('#places-to-visit article')
  const photos = [/Rice terraces/, /Sanur Beach/, /Cliffs at Uluwatu Temple/]
  await expect(cards).toHaveCount(photos.length)
  for (const [index, alt] of photos.entries()) {
    const image = cards.nth(index).getByRole('img', { name: alt })
    await expect.poll(() => decodedImageWidth(image)).toBeGreaterThan(0)
  }
})

test('Dubai attraction cards load three distinct matching photographs', async ({ page }) => {
  await page.goto('/international-tour-packages/dubai-tour-packages/')
  const cards = page.locator('#places-to-visit article')
  const photos = [/Traditional buildings in Al Fahidi/, /Burj Khalifa in Downtown Dubai/, /Dubai Marina waterfront/]
  await expect(cards).toHaveCount(photos.length)
  const sources = new Set()
  for (const [index, alt] of photos.entries()) {
    const image = cards.nth(index).getByRole('img', { name: alt })
    await expect.poll(() => decodedImageWidth(image)).toBeGreaterThan(0)
    sources.add(await image.getAttribute('src'))
  }
  expect(sources.size).toBe(3)
})

test('Hong Kong cards load photos of Star Ferry, Victoria Peak and Lantau Island', async ({ page }) => {
  await page.goto('/international-tour-packages/hong-kong-tour-packages/')
  const cards = page.locator('#places-to-visit article')
  const photos = [/Star Ferry crossing Victoria Harbour/, /skyline from Victoria Peak/, /Tai O fishing village/]
  await expect(cards).toHaveCount(photos.length)
  for (const [index, alt] of photos.entries()) {
    const image = cards.nth(index).getByRole('img', { name: alt })
    await expect.poll(() => decodedImageWidth(image)).toBeGreaterThan(0)
  }
})

test('Indonesia loads matching photos for its batik, temple and Bali cards', async ({ page }) => {
  await page.goto('/international-tour-packages/indonesia-tour-packages/')
  const cards = page.locator('#places-to-visit article')
  await expect(cards).toHaveCount(3)
  await expect(cards.nth(0).getByRole('img')).toHaveAttribute('alt', 'Batik making in Yogyakarta')
  await expect(cards.nth(1).getByRole('img')).toHaveAttribute('alt', 'Stupas on the upper terraces of Borobudur Temple')
  for (const card of await cards.all()) {
    const image = card.getByRole('img')
    await expect.poll(() => decodedImageWidth(image)).toBeGreaterThan(0)
  }
})

test('Malaysia attraction cards load matching HD photos', async ({ page }) => {
  await page.goto('/international-tour-packages/malaysia-tour-packages/')
  const cards = page.locator('#places-to-visit article')
  const photos = [/Petaling Street market/, /Heritage shophouses in George Town/, /Mangroves in Kilim Geoforest Park/]
  await expect(cards).toHaveCount(photos.length)
  for (const [index, alt] of photos.entries()) {
    const image = cards.nth(index).getByRole('img', { name: alt })
    await expect.poll(() => decodedImageWidth(image)).toBeGreaterThanOrEqual(1280)
  }
})

test('Maldives shows HD photos for all three experience cards', async ({ page }) => {
  await page.goto('/international-tour-packages/maldives-tour-packages/')
  const cards = page.locator('#places-to-visit article')
  const labels = [/lagoon island in the Maldives/, /snorkelling reef in the Maldives/, /Sandy beach in the Maldives/]
  await expect(cards).toHaveCount(labels.length)
  for (const [index, alt] of labels.entries()) {
    const image = cards.nth(index).getByRole('img', { name: alt })
    await expect.poll(() => decodedImageWidth(image)).toBeGreaterThanOrEqual(1280)
  }
})

test('England loads HD photos for London, Bath and Cotswold experiences', async ({ page }) => {
  await page.goto('/international-tour-packages/europe-tour-packages/')
  await expect(page.getByRole('link', { name: 'Explore England', exact: true })).toBeVisible()
  await page.getByRole('link', { name: 'Explore England', exact: true }).click()
  const cards = page.locator('#places-to-visit article')
  const photos = [/British Museum in London/, /Royal Crescent in Bath/, /Castle Combe in the Cotswolds/]
  await expect(cards).toHaveCount(photos.length)
  for (const [index, alt] of photos.entries()) {
    const image = cards.nth(index).getByRole('img', { name: alt })
    await expect.poll(() => decodedImageWidth(image)).toBeGreaterThanOrEqual(1280)
  }
})

test('France shows matching photos of the Seine, Loire Valley and old Lyon', async ({ page }) => {
  await page.goto('/international-tour-packages/france-tour-packages/')
  const cards = page.locator('#places-to-visit article')
  const photos = [/The Seine in Paris/, /Chambord in the Loire Valley/, /Lyon old town/]
  await expect(cards).toHaveCount(photos.length)
  for (const [index, alt] of photos.entries()) {
    const image = cards.nth(index).getByRole('img', { name: alt })
    await expect.poll(() => decodedImageWidth(image)).toBeGreaterThan(0)
  }
})

async function expectLoadedImages(images) {
  for (const image of await images.all()) {
    await expect.poll(() => decodedImageWidth(image)).toBeGreaterThan(0)
  }
}

test('home images load across destination tabs, package filters and slides', async ({ page }) => {
  await page.goto('/#top')
  const slides = page.locator('.hero-controls')
  for (const button of await slides.getByRole('button', { name: /Show .* slide/ }).all()) {
    await button.click()
    await expectLoadedImages(page.locator('.hero img'))
  }
  for (const button of await page.locator('.destination-tabs button').all()) {
    await button.click()
    const rail = page.locator('#destination-rail')
    await expect(rail.locator('article:not(:has(img))')).toHaveCount(0)
    await expectLoadedImages(rail.locator('img'))
  }
  for (const button of await page.locator('#holidays .filters button').all()) {
    await button.click()
    await expect(page.locator('#holidays .trip:not(:has(img))')).toHaveCount(0)
    await expectLoadedImages(page.locator('#holidays .trip img'))
  }
})

test('UK campaign package photos load under every filter', async ({ page }) => {
  await page.goto('/uk-ppc/')
  const consent = page.getByRole('button', { name: /Reject optional/ })
  if (await consent.isVisible()) await consent.click()
  const filters = page.getByRole('group', { name: 'Filter India tours by experience' })
  for (const button of await filters.getByRole('button').all()) {
    await button.click()
    const cards = page.locator('.tour-card:visible')
    expect(await cards.count()).toBeGreaterThan(0)
    await expect(cards.locator('xpath=self::*[not(.//img)]')).toHaveCount(0)
    await expectLoadedImages(cards.locator('img'))
  }
})

test('home and campaign links open their matching destinations', async ({ page }) => {
  await page.goto('/')
  const hero = page.getByRole('region', { name: 'Featured holidays' })
  await expect(hero.getByRole('link', { name: 'Explore Holidays' })).toHaveAttribute('href', '/international-tour-packages/europe-tour-packages/')
  await hero.getByRole('button', { name: 'Show Bali slide' }).click()
  await hero.getByRole('link', { name: 'Explore Holidays' }).click()
  await expect(page).toHaveURL(/\/bali-tour-packages\/$/)

  await page.goto('/')
  await page.getByRole('link', { name: /Temple visits in Bali/ }).click()
  await expect(page).toHaveURL(/\/bali-tour-packages\/#places-to-visit$/)
  await expect(page.locator('#places-to-visit')).toBeVisible()

  await page.goto('/uk-ppc/#pkg-andaman-havelock')
  await expect(page.locator('#pkg-andaman-havelock')).toBeVisible()
  const consent = page.getByRole('button', { name: /Reject optional/ })
  if (await consent.isVisible()) await consent.click()
  await page.getByRole('link', { name: 'Contact our team' }).click()
  await expect(page).toHaveURL(/\/contact-us\/$/)
})

for (const width of [1440, 390]) {
  test('all top-level navigation dropdowns open at ' + width + 'px', async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/#top')
    const navigation = page.getByRole('navigation', { name: 'Main navigation' })
    if (width === 390) await navigation.getByRole('button', { name: 'Open menu' }).click()
    const tabs = navigation.locator('.site-menu-tab')
    const panel = navigation.locator('#site-menu-panel')
    const count = await tabs.count()
    expect(count).toBeGreaterThan(0)
    for (let index = 0; index < count; index++) {
      const tab = tabs.nth(index)
      await expect(async () => {
        if (width === 390) await tab.click()
        else await tab.press('ArrowDown')
        await expect(panel).toBeVisible({ timeout: 800 })
        await expect(tab).toHaveAttribute('aria-expanded', 'true', { timeout: 800 })
      }).toPass({ timeout: 7000 })
      await expect(panel.getByRole('link', { name: 'View all' })).toHaveAttribute('href', /^\/[^/]/)
      const categories = panel.locator('.menu-categories button')
      for (const category of await categories.all()) {
        await category.click()
        await expect(category).toHaveAttribute('aria-pressed', 'true')
        const background = panel.locator('.site-menu-photo')
        if (await background.isVisible()) {
          expect(await background.evaluate(async element => {
            const url = getComputedStyle(element).backgroundImage.match(/url\("([^"]+)"\)/)?.[1]
            if (!url) return false
            const image = new Image()
            image.src = url
            await image.decode()
            return image.naturalWidth > 0
          })).toBe(true)
        }
      }
      if (width === 390) {
        await navigation.getByRole('button', { name: 'All menus' }).click()
        await expect(panel).toBeHidden()
        await expect(tab).toBeFocused()
      }
    }
  })
}

test('Scandinavia keeps its full-width enquiry hero with responsive Geirangerfjord photos', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/international-tour-packages/scandinavia-tour-packages/')
  const hero = page.locator('.destination-intro')
  const image = hero.getByRole('img', { name: /Geirangerfjord/ })
  await expect(hero.getByRole('heading', { level: 1 })).toContainText('Scandinavia')
  await expect(hero.getByRole('button', { name: 'See my travel options' })).toBeVisible()
  await expect.poll(() => image.evaluate(img => img.naturalWidth)).toBeGreaterThanOrEqual(1920)
  await expect(image).toHaveCSS('object-fit', 'cover')
  expect((await image.boundingBox()).width).toBe(await page.evaluate(() => document.documentElement.clientWidth))
  await page.setViewportSize({ width: 390, height: 900 })
  await expect.poll(() => image.evaluate(img => img.naturalWidth)).toBe(960)
  expect((await image.boundingBox()).width).toBe(await page.evaluate(() => document.documentElement.clientWidth))
})
