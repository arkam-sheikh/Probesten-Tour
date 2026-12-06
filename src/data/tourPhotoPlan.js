import photographs from './photographs.json'
import verified from './verifiedPhotographs.json'
import banners from './bannerPhotographs.json'
import upgrades from './heroUpgrades.json'
import { bestPhoto } from './imageQuality'
import { findBannerPhoto, findPlacePhoto } from './attractions'

// Keep alternate cards geographically relevant; never use an unrelated stock photo.
const nearbySubjects = {
  Rajasthan: ['Jaipur', 'Udaipur lakefront', 'Thar desert excursion'],
  Jaipur: ['/images/destinations/jaipur-diwali/attraction.jpg'],
  Japan: ['Tokyo', 'Osaka'],
  Norway: ['Lofoten', 'Bergen harbour', 'Oslo waterfront', 'Alta'],
  'Norway Midnight Sun Tours': ['Lofoten', 'Tromso', 'Alta'],
  Switzerland: ['Interlaken'],
  'Switzerland Summer Tours': ['Interlaken'],
  'Switzerland Winter Tours': ['Interlaken'],
  Singapore: ['Singapore River'],
  'Singapore & Malaysia': ['Singapore River'],
  Dwarka: ['Bet Dwarka excursion'],
  Ranthambore: ['Ranthambore Fort'],
  'Ranthambore National Park': ['Ranthambore Fort'],
}

const galleryOptions = {
  Rajasthan: ['Udaipur lakefront', 'Thar desert excursion', 'Jaipur'],
  Switzerland: ['Interlaken'],
  Dubai: ['Dubai Marina'],
  Bali: ['Ubud'],
  Kerala: ['Kochi', 'Munnar', 'Alappuzha'],
}

function localVariants(name) {
  return [findPlacePhoto(name), findBannerPhoto(name), photographs[name], verified[name], banners[name], upgrades[name]]
    .filter((photo, index) => photo?.src && (index === 0 || !photo.src.endsWith('/banner.jpg')))
    .map(photo => bestPhoto({ ...photo, alt: photo.alt || name }))
}

const byPath = new Map()
for (const catalogue of [photographs, verified, banners, upgrades]) {
  for (const photo of Object.values(catalogue)) {
    for (const src of [photo.src, photo.preview, photo.banner?.src, photo.banner?.preview]) {
      if (src && photo.source) {
        const sources = byPath.get(src) || new Set()
        sources.add(photo.source)
        byPath.set(src, sources)
      }
    }
  }
}

function urlKey(source) {
  try {
    const url = new URL(source, 'https://local.invalid')
    const raw = decodeURIComponent(url.pathname).replace(/^\/wiki\/File:/i, '/wiki/file:').replaceAll(' ', '_')
    const pathname = raw.replace(/-(?:4k|compact|mobile|preview)(?=\.[^.]+$)/i, '')
    return url.hostname.toLowerCase() + pathname
  } catch { return String(source) }
}

function imageKeys(photo) {
  const paths = [photo.src, photo.preview].filter(Boolean)
  const sources = photo.source ? [photo.source] : paths.flatMap(path => [...(byPath.get(path) || [])])
  return [...new Set([...paths, ...sources].map(urlKey))]
}

export function planTourPhotos(hero, places, guide, routeCards, destination) {
  const used = new Set(hero ? imageKeys(hero) : [])
  function pick(candidates) {
    for (const candidate of candidates) {
      if (!candidate?.src) continue
      const keys = imageKeys(candidate)
      if (keys.some(key => used.has(key))) continue
      keys.forEach(key => used.add(key))
      return candidate
    }
    return undefined
  }
  function planCards(cards) {
    return cards.map(card => {
      const name = card.photoKey || card.name
      const options = [...localVariants(name), ...(nearbySubjects[name] || []).flatMap(localVariants)]
      return { ...card, image: pick(options) }
    })
  }
  const attractions = planCards(places)
  const gallery = guide?.images?.map(([file, alt]) => pick([
    bestPhoto({ src: file.startsWith('/') ? file : '/travel/' + file, alt }),
    ...(galleryOptions[destination] || []).flatMap(localVariants),
  ])).filter(Boolean) || []
  return { attractions, gallery, routes: planCards(routeCards) }
}
