import photographs from './photographs.json'
import verified from './verifiedPhotographs.json'
import banners from './bannerPhotographs.json'
import upgrades from './heroUpgrades.json'
import { bestPhoto } from './imageQuality'
import { tourPhotoAlternates } from './tourPhotoAlternates'
import cardPhotoLibrary from './cardPhotoLibrary.json'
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

const regionalPhotoPools = [
  [
    "italy|florence|venice",
    [
      "Florence",
      "Venice",
      "Rome"
    ]
  ],
  [
    "belgium|brussels|ghent",
    [
      "Brussels Grand Place",
      "Ghent canal quays",
      "Bruges medieval centre",
      "Belgium"
    ]
  ],
  [
    "hungary|balaton",
    [
      "Budapest Danube waterfront",
      "Buda Castle Hill",
      "Pest market halls",
      "Hungary"
    ]
  ],
  [
    "portugal|lisbon|douro|porto",
    [
      "Porto riverside",
      "Douro Valley terraces",
      "Portugal"
    ]
  ],
  [
    "finland|rovaniemi|saariselka|helsinki",
    [
      "Helsinki design district",
      "Finnish Lakeland cabins",
      "Saariselka",
      "Levi",
      "Inari",
      "Santa Claus Village",
      "Rovaniemi forest trails"
    ]
  ],
  [
    "iceland",
    [
      "Golden Circle geothermal landscapes",
      "Reykjavík harbour",
      "Iceland",
      "South Coast waterfalls"
    ]
  ],
  [
    "ireland|clare|dublin",
    [
      "Ireland",
      "Clare Atlantic coastline",
      "Galway music venues",
      "Dublin literary walks"
    ]
  ],
  [
    "azerbaijan|baku|gobustan|sheki",
    [
      "Baku",
      "Gobustan rock carvings",
      "Sheki silk heritage",
      "Azerbaijan"
    ]
  ],
  [
    "mauritius",
    [
      "Mauritius",
      "Chamarel highlands",
      "Port Louis markets",
      "Le Morne lagoon"
    ]
  ],
  [
    "tanzania|serengeti|ngorongoro",
    [
      "Tanzania",
      "Serengeti plains",
      "Ngorongoro highlands",
      "Arusha coffee country"
    ]
  ],
  [
    "botswana|okavango",
    [
      "Maun gateway",
      "Okavango Delta waterways",
      "Chobe riverfront",
      "Botswana"
    ]
  ],
  [
    "egypt|giza|luxor",
    [
      "Giza plateau",
      "Luxor temple sites",
      "Aswan Nile islands",
      "Egypt"
    ]
  ],
  [
    "zambia|lower-zambezi",
    [
      "Lower Zambezi waterways",
      "South Luangwa walking safaris",
      "Livingstone and Victoria Falls",
      "Victoria Falls viewpoints"
    ]
  ],
  [
    "orlando|winter-park|kennedy-space",
    [
      "Winter Park lakes",
      "Kennedy Space Center excursion",
      "Choose a theme park day",
      "Orlando"
    ]
  ],
  [
    "san-francisco|golden-gate",
    [
      "Golden Gate viewpoints",
      "Ferry Building waterfront",
      "Chinatown lanes",
      "San Francisco"
    ]
  ],
  [
    "los-angeles|santa-monica|griffith",
    [
      "Griffith Observatory",
      "Santa Monica coast",
      "Los Angeles"
    ]
  ],
  [
    "miami|biscayne",
    [
      "Biscayne Bay",
      "South Beach Art Deco district",
      "Little Havana food walks",
      "Miami"
    ]
  ],
  [
    "vancouver|stanley-park|granville",
    [
      "Vancouver",
      "Stanley Park seawall",
      "Granville Island market",
      "North Shore mountain walks"
    ]
  ],
  [
    "toronto|distillery",
    [
      "Toronto",
      "Distillery District",
      "St Lawrence Market",
      "Niagara-on-the-Lake"
    ]
  ],
  [
    "mexico|oaxaca|yucat",
    [
      "Mexico City historic centre",
      "Yucatán Maya sites",
      "Mexico City historic centre"
    ]
  ],
  [
    "brazil|salvador",
    [
      "Rio de Janeiro viewpoints",
      "Brazil",
      "Iguaçu Falls"
    ]
  ],
  [
    "argentina|patagonia",
    [
      "Patagonia glacier landscapes",
      "Argentina wine country",
      "Buenos Aires neighbourhoods",
      "Argentina Tour Packages"
    ]
  ],
  [
    "antarctica|drake-passage",
    [
      "Antarctic Peninsula landings subject to conditions",
      "Drake Passage sailing",
      "Antarctica Cruise Tour Packages"
    ]
  ],
  [
    "almaty|kazakhstan|uzbekistan|tashkent|samarkand",
    [
      "Almaty",
      "Medeu valley",
      "Charyn Canyon",
      "Samarkand"
    ]
  ],
  [
    "bhutan|thimphu|paro|punakha",
    [
      "Punakha valley",
      "Paro hillside monasteries"
    ]
  ],
  [
    "nepal|kathmandu|pokhara",
    [
      "Nepal",
      "Kathmandu",
      "Pokhara lakeside",
      "Annapurna foothills"
    ]
  ],
  [
    "oman|muttrah|nizwa",
    [
      "Oman",
      "Muscat old port",
      "Nizwa fort",
      "Wahiba Sands camps"
    ]
  ],
  [
    "cambodia|angkor",
    [
      "Angkor temple circuit",
      "Siem Reap"
    ]
  ],
  [
    "south-korea|seoul|gyeongju|busan",
    [
      "Seoul",
      "South Korea",
      "Gyeongju",
      "Gyeongju heritage sites",
      "Busan coastal markets"
    ]
  ],
  [
    "abu-dhabi|saadiyat",
    [
      "Sheikh Zayed Grand Mosque",
      "Saadiyat Island museums",
      "Abu Dhabi"
    ]
  ],
  [
    "germany|oktoberfest|bavaria",
    [
      "Munich",
      "Munich old town",
      "Bavaria",
      "Nuremberg",
      "Germany"
    ]
  ],
  [
    "ladakh|leh-",
    [
      "Leh",
      "Indus Valley monasteries",
      "Nubra Valley villages",
      "Ladakh"
    ]
  ],
  [
    "spiti|kaza",
    [
      "Spiti Valley",
      "Key Monastery",
      "Dhankar valley views"
    ]
  ],
  [
    "rishikesh|ganga",
    [
      "Rishikesh",
      "Rudraprayag halt",
      "Uttarakhand"
    ]
  ],
  [
    "solang|manali",
    [
      "Manali",
      "Kullu Valley villages",
      "Hidimba temple forest",
      "Solang Valley excursions"
    ]
  ],
  [
    "bir-billing|dharamshala|mcleodganj|bhagsu",
    [
      "Kangra valley",
      "McLeodganj",
      "Bir Billing",
      "Dharamshala & McLeodganj",
      "Weather-dependent tandem flight"
    ]
  ],
  [
    "kasol|parvati",
    [
      "Kasol & Kheerganga",
      "Kasol riverside",
      "Barshaini trailhead",
      "Kullu Valley villages"
    ]
  ],
  [
    "chopta|ghangaria|tungnath",
    [
      "Chopta meadows",
      "Tungnath trail",
      "Ghangaria walking base",
      "Uttarakhand",
      "Joshimath approach"
    ]
  ],
  [
    "corbett|ramnagar|kosi",
    [
      "Jim Corbett National Park",
      "Kosi riverbank",
      "Kumaon lake country"
    ]
  ],
  [
    "gulmarg|sonamarg|kashmir",
    [
      "Gulmarg",
      "Gondola viewpoints",
      "Sonamarg",
      "Aru valley",
      "Pahalgam",
      "Srinagar"
    ]
  ],
  [
    "jaisalmer|thar",
    [
      "Living fort lanes",
      "Jaisalmer",
      "Thar desert excursion"
    ]
  ],
  [
    "ranthambore|sawai-madhopur",
    [
      "Ranthambore National Park",
      "Ranthambore Fort"
    ]
  ],
  [
    "bandhavgarh|kanha|satpura",
    [
      "Bandhavgarh sal forest",
      "Kanha grasslands",
      "Satpura guided nature walks"
    ]
  ],
  [
    "gir|junagadh",
    [
      "Gir National Park",
      "Junagadh heritage excursion"
    ]
  ],
  [
    "chardhaam|jyotirlinga|do-dhaam|vaishnodevi",
    [
      "Kedarnath pilgrimage",
      "Badrinath pilgrimage",
      "Yamunotri and Gangotri",
      "Mata Vaishno Devi Tour Packages",
      "Bhawan pilgrimage walk"
    ]
  ],
  [
    "vrindavan|mathura",
    [
      "Banke Bihari temple area",
      "Mathura",
      "Vrindavan"
    ]
  ],
  [
    "ayodhya|ram-temple",
    [
      "Ayodhya",
      "Hanuman Garhi",
      "Sarayu ghats"
    ]
  ],
  [
    "dwarka|gomti",
    [
      "Dwarka",
      "Dwarkadhish temple",
      "Bet Dwarka excursion"
    ]
  ]
]
.map(([pattern, names]) => [new RegExp(pattern, 'i'), names])

export function planTourPhotos(hero, places, guide, routeCards, destination, route) {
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
      return { ...card, image: pick([...localVariants(name), ...(nearbySubjects[name] || []).flatMap(localVariants)]) }
    })
  }
  function fillEmpty(cards) {
    return cards.map(card => {
      if (card.image) return card
      const name = card.photoKey || card.name
      const original = [photographs[name], verified[name]].filter(photo => {
        const refreshed = bestPhoto(photo)
        return photo?.source && refreshed?.source && refreshed.source !== photo.source && !photo.src.endsWith('/banner.jpg')
      }).map(photo => ({ ...photo, alt: photo.alt || name }))
      const related = (tourPhotoAlternates[name] || []).flatMap(option => Array.isArray(option)
        ? [{ src: option[0], alt: option[1] }] : localVariants(option))
      return { ...card, image: pick([...(cardPhotoLibrary[name] || []), ...original, ...related]) }
    })
  }
  const attractions = planCards(places)
  const gallery = guide?.images?.map(([file, alt]) => pick([
    bestPhoto({ src: file.startsWith('/') ? file : '/travel/' + file, alt }),
    ...(galleryOptions[destination] || []).flatMap(localVariants),
  ])).filter(Boolean) || []
  const routes = planCards(routeCards)
  const exactAttractions = fillEmpty(attractions)
  const exactRoutes = fillEmpty(routes)
  const scoped = Object.fromEntries(Object.entries({ attractions: exactAttractions, routes: exactRoutes }).map(([group, cards]) => [group, cards.map(card => {
    if (card.image) return card
    const scope = (route || '') + ' ' + (card.photoKey || card.name)
    const regional = regionalPhotoPools.filter(([rule]) => rule.test(scope)).flatMap(([, names]) => names.flatMap(localVariants))
    const photo = pick(regional)
    return { ...card, image: photo ? { ...photo, relatedCaption: photo.alt || 'Photo from this itinerary region' } : undefined }
  })]))
  return { ...scoped, gallery }
}
