import photographs from './photographs.json'
import { bestPhoto } from './imageQuality'
import bannerPhotographs from './bannerPhotographs.json'
import heroUpgrades from './heroUpgrades.json'
import verifiedPhotographs from './verifiedPhotographs.json'

const localBanners = {
  Switzerland: 'hero-switzerland',
  'Switzerland Summer Tours': 'hero-switzerland',
  Dubai: 'hero-dubai',
  Bali: 'hero-bali',
  'Andaman & Nicobar': 'hero-andaman',
}

export function findBannerPhoto(name) { return bestPhoto(resolveBannerPhoto(name), true) }

function resolveBannerPhoto(name) {
  const photo = findPlacePhoto(name)
  const place = photo?.alt || name
  if (photo?.banner) return { ...photo, ...photo.banner }
  const local = localBanners[name] || localBanners[place]
  if (local) return { src: `/travel/${local}-4k.webp`, preview: `/travel/${local}-compact.webp`, alt: place }
  const bannerKey = {
    Asia: 'Japan',
    'Asia Honeymoon': 'Japan',
    Italy: 'Florence',
    'Kazakhstan & Uzbekistan': 'Almaty',
    'South Korea': 'Seoul',
  }[name] || name
  const original = bannerPhotographs[bannerKey] || bannerPhotographs[place]
  if (original) return { ...original, alt: original.alt || (bannerKey !== name ? bannerKey : place) }
  const upgrade = heroUpgrades[name] || heroUpgrades[place] || heroUpgrades[photo?.src]
  return upgrade ? { ...upgrade, alt: upgrade.alt || place } : photo
}

export const japanAttractions = [
  { name: 'Tokyo', description: 'Start in Asakusa, then explore the contrast between the old temple district and the streets around Shibuya.', photoKey: 'Tokyo' },
  { name: 'Kyoto', description: 'Allow separate mornings for Fushimi Inari and the temple lanes of Higashiyama. Keep an afternoon for a walk along the Kamo River.', photoKey: 'Kyoto' },
  { name: 'Osaka', description: 'Walk the Dotonbori canal after dark and set aside daylight hours for Osaka Castle Park.', photoKey: 'Osaka' },
  { name: 'Mount Fuji', description: 'Plan a flexible day around Lake Kawaguchi. An early start gives you time for lakeside viewpoints before the return trip.', photoKey: 'Mount Fuji' },
  { name: 'Nara', description: 'Follow the paths through Nara Park to Todai-ji, then explore the traditional streets of Naramachi.', photoKey: 'Nara' },
  { name: 'Hiroshima', description: 'Give the Peace Memorial Park and Museum time of their own. Consider Miyajima as a separate excursion.', photoKey: 'Hiroshima' },
]

export const japanWeek = [
  ['Arrive in Tokyo', 'Check in and keep your first evening free for a neighbourhood walk and dinner.'],
  ['Explore old and modern Tokyo', 'Start with Asakusa, then choose Shibuya or a museum district for the afternoon.'],
  ['See Mount Fuji from Lake Kawaguchi', 'Use this as a flexible day trip from Tokyo and swap it with a city day if visibility is poor.'],
  ['Travel to Kyoto', 'After arriving, explore the lanes around Higashiyama at an easy pace.'],
  ['Visit Kyoto’s shrines and gardens', 'Start early at Fushimi Inari and leave the afternoon for a garden or a riverside walk.'],
  ['Day trip to Nara', 'Explore Nara Park and Todai-ji, then return to Kyoto or continue to Osaka.'],
  ['Spend a day in Osaka', 'Choose Osaka Castle Park and Dotonbori when your flight schedule allows. Add extra nights for Hiroshima and Miyajima.'],
]

const aliases = {
  Italy: 'Florence',
  'New York': 'New York City', 'Himachal': 'Himachal Pradesh',
  'Georgia': 'Georgia (country)', 'Bali (Indonesia)': 'Bali', 'Kashmir': 'Srinagar',
  'Jammu & Kashmir': 'Srinagar', 'USA': 'United States', 'Washington D.C.': 'Washington, D.C.',
  'Baku (Azerbaijan)': 'Baku', 'Almaty (Kazakhstan)': 'Almaty',
  'Dharamshala & McLeodganj': 'Dharamsala', 'Bir Billing': 'Bir',
  'Kasol & Kheerganga': 'Kasol',
  'Valley of Flowers & Garhwal': 'Valley of Flowers National Park',
  'Hanoi old quarter': 'Hanoi', 'Hoi An lantern streets': 'Hoi An',
  'Krabi limestone bays': 'Krabi province', 'Munnar tea hills': 'Munnar',
  'Alappuzha backwaters': 'Alappuzha', 'Fort Kochi heritage lanes': 'Kochi',
  'Ubud rice terraces': 'Ubud', 'Dubai Creek and Al Fahidi': 'Al Fahidi Historical Neighbourhood',
  'Burj Khalifa and Downtown Dubai': 'Burj Khalifa', 'Dubai Marina and a desert excursion': 'Dubai Marina',
  Busan: 'Busan coastal markets',
  'Bandhavgarh, Kanha & Satpura': 'Bandhavgarh sal forest',
  'Chopta, Valley of Flowers & Garhwal': 'Chopta meadows',
  'Finland Christmas Tours': 'Santa Claus Village',
  'Guided Parvati Valley walking': 'Kasol riverside',
  'Jakhu forest': 'Jakhu Temple',
  'Kashmir (Pahalgam & Sonamarg)': 'Sonamarg',
  'Kedarnath approach': 'Kedarnath pilgrimage',
  'Ladakh': 'Leh',
  'Old Manali village': 'Hidimba temple forest',
  'Mendoza foothills': 'Argentina wine country',
  'Mountain viewpoints': 'Auli slopes',
  'Pahalgam valley walks': 'Pahalgam',
  'Permitted forest safari': 'Gir National Park',
  'Québec City fortifications': 'Quebec',
  'Reserve a forest safari': 'Ranthambore National Park',
  'Reserve a permitted safari zone': 'Jim Corbett National Park',
  'Ramnagar base': 'Jim Corbett National Park',
  'Sasan Gir base': 'Gir National Park',
  'Sawai Madhopur base': 'Ranthambore National Park',
  'Shimla & Kufri': 'Kufri hillside',
  'Stellenbosch vineyards': 'Stellenbosch',
  'Washington museums': 'Washington National Mall',
}
const names = [...new Set([...Object.keys(photographs), ...Object.keys(verifiedPhotographs)])]
  .sort((left, right) => right.length - left.length)
const existingPhotos = [
  [/Ubud rice terraces/, 'bali-rice.webp', 'Rice terraces in Bali'],
  [/Lucerne lakefront/, 'lucerne.webp', 'Lakefront in Lucerne'],
  [/Paris on foot along the Seine/, 'paris-river.webp', 'The Seine in Paris'],
  [/Gardens by the Bay/, 'singapore-gardens.webp', 'Gardens by the Bay in Singapore'],
  [/Santorini caldera/, 'santorini.jpg', 'Santorini coastline'],
  [/Jaipur forts and bazaars|Jaipur palace quarter/, 'jaipur-moment.webp', 'Historic architecture in Jaipur'],
]

const cataloguePhotos = {
  Asia: ['japan-blossom.webp', 'Spring blossoms in Japan'],
  Europe: ['venice-ideas.webp', 'Buildings along a canal in Venice, Italy'],
  Africa: ['kruger-holiday.webp', 'Wildlife in Kruger National Park, South Africa'],
  Vietnam: ['vietnam.jpg', 'Landscape in Vietnam'],
  Switzerland: ['spotlight-switzerland.webp', 'Alpine scenery in Switzerland'],
  Seychelles: ['seychelles.webp', 'Coastline in the Seychelles'],
  'South Africa': ['safari.jpg', 'Wildlife in South Africa'],
  'Sri Lanka': ['sri-lanka.jpg', 'Landscape in Sri Lanka'],
  'New Zealand': ['milford-sound.webp', 'Milford Sound in New Zealand'],
  Australia: ['australia.jpg', 'Landscape in Australia'],
  'India Tours from the UK': ['/uk-ppc/assets/taj-mahal.webp', 'The Taj Mahal in Agra, India'],
  'India Destinations': ['rajasthan.jpg', 'Historic architecture in Rajasthan, India'],
  'Honeymoon': ['maldives-honeymoon.webp', 'A Maldives island holiday setting'],
  'Asia Honeymoon': ['bali-honeymoon.webp', 'A tropical holiday setting in Bali'],
  'Europe Honeymoon': ['greece-honeymoon.webp', 'A Greek island holiday setting'],
  'More Honeymoon Destinations': ['mauritius-honeymoon.webp', 'A coastal holiday setting in Mauritius'],
  'International Seasonal Tours': ['hero-switzerland-compact.webp', 'Mountain scenery in Switzerland'],
  'Switzerland Summer Tours': ['lucerne.webp', 'Lakefront and mountains in Lucerne, Switzerland'],
  'Last Minute Deals & Offers': ['andaman-offer.webp', 'Island scenery in the Andaman Islands'],
  'Milford Sound excursion': ['milford-sound.webp', 'Milford Sound in New Zealand'],
  'Srinagar lake stays': ['dal-lake.webp', 'Dal Lake in Srinagar'],
  'Jammu & Kashmir': ['dal-lake.webp', 'Dal Lake in Srinagar, Jammu and Kashmir'],
  'Family Tours': ['dal-lake.webp', 'Dal Lake in Srinagar, Jammu and Kashmir'],
  'Group Tours': ['jaipur-moment.webp', 'Historic architecture in Jaipur, Rajasthan'],
  'International Family Tours': ['singapore-gardens.webp', 'Gardens by the Bay in Singapore'],
  'Switzerland Winter Tours': ['hero-switzerland-compact.webp', 'Alpine scenery in Switzerland'],
  Lucerne: ['lucerne.webp', 'Lakefront in Lucerne, Switzerland'],
  'Kruger wildlife drives': ['kruger-holiday.webp', 'Wildlife in Kruger National Park'],
  'Paris museum and riverfront time': ['paris-river.webp', 'The Seine riverfront in Paris'],
  'Swiss lake and mountain excursions': ['alps.webp', 'Mountain scenery in the Swiss Alps'],
  'Ganges ghats': ['varanasi.webp', 'Ghats along the Ganges in Varanasi'],
}

const representativePlaces = {
  Americas: 'Golden Gate viewpoints',
  Turkey: 'Cappadocia valley walks',
  Germany: 'Berlin Museum Island',
  'Czech Republic': 'Prague castle district',
  Finland: 'Helsinki design district',
  Sweden: 'Stockholm old town',
  Scotland: 'Isle of Skye coast',
  Georgia: 'Tbilisi old town',
  Tanzania: 'Ngorongoro highlands',
  Botswana: 'Okavango Delta waterways',
  Egypt: 'Giza plateau',
  Morocco: 'Essaouira fishing harbour',
  Namibia: 'Swakopmund coast',
  Uganda: 'Queen Elizabeth National Park',
  Zambia: 'Lower Zambezi waterways',
  Zimbabwe: 'Great Zimbabwe stone ruins',
  'United States': 'Lower Manhattan waterfront',
  Canada: 'Stanley Park seawall',
  Mexico: 'Mexico City historic centre',
  Argentina: 'Patagonia glacier landscapes',
  Peru: 'Machu Picchu archaeological visit',
  'South America': 'Iguaçu Falls',
  Alaska: 'Denali landscape viewing',
  Bhutan: 'Paro hillside monasteries',
  Nepal: 'Annapurna foothills',
  'Africa Great Migration Safari Tours': 'Serengeti plains',
  'North and South America Tour Packages': 'Iguaçu Falls',
  'US East Coast': 'New York harbour',
  'US West Coast': 'Golden Gate viewpoints',
  'Eastern Europe': 'Prague castle district',
  'International Group Tours': 'Barcelona modernist architecture',
  'Australia & New Zealand': 'Sydney harbour ferries',
  'Vietnam & Cambodia': 'Angkor temple circuit',
  'Sri Lanka (Ramayana Tour)': 'Sigiriya rock landscapes',
  'Do Dham Yatra': 'Badrinath temple visit',
  'Select an expedition departure': 'Antarctic Peninsula landings subject to conditions',
  'UK & Scotland': 'Edinburgh closes',
  'UK, Scotland & Ireland': 'Dublin literary walks',
  'USA (East & West Coast)': 'Lower Manhattan waterfront',
  'Kazakhstan & Uzbekistan': 'Samarkand',
  'Nepal (Pilgrimage & Leisure)': 'Pokhara lakeside',
  'Adventure Tours': 'Solang Valley excursions',
  'Religious Yatra': 'Kedarnath pilgrimage',
}

// These places previously used shallow crops made for Wikivoyage banners.
const fullHeightCardPhotos = {
  Thailand: 'Bangkok',
  Kenya: 'Maasai Mara game drives',
  Portugal: 'Porto riverside',
  Vancouver: 'Stanley Park seawall',
  'Jim Corbett National Park': 'Kosi riverbank',
  Pahalgam: 'Aru valley',
  Rishikesh: 'Old suspension bridge neighbourhoods',
  Jaisalmer: 'Living fort lanes',
  Ayodhya: 'Ram temple visit',
  Netherlands: 'Amsterdam canal district',
  Brazil: 'Rio de Janeiro viewpoints',
  'Abu Dhabi': 'Saadiyat Island museums',
  Greece: 'Athens archaeological walks',
  Italy: 'Florence',
  Azerbaijan: 'Baku',
  'South Korea': 'Seoul',
  'Himachal Pradesh': 'Kangra valley',
  Manali: 'Solang Valley excursions',
  Vrindavan: 'Banke Bihari temple area',
  Dwarka: 'Dwarkadhish temple',
  Oman: 'Muscat old port',
  Russia: 'Golden Ring towns',
  Mumbai: 'Mumbai waterfront',
}

export function findPlacePhoto(name) { return bestPhoto(resolvePlacePhoto(name)) }

function resolvePlacePhoto(name) {
  const verified = verifiedPhotographs[name] || verifiedPhotographs[aliases[name]]
  if (verified) return verified
  const existing = existingPhotos.find(([match]) => match.test(name))
  if (existing) return { src: '/travel/' + existing[1], alt: existing[2] }
  const exact = aliases[name] || name.replace(/ (?:Cruise )?Tour Packages$/, '')
  const match = photographs[name] ? name : exact
  if (photographs[match]) {
    const photo = photographs[match]
    if (!photo.src.endsWith('/banner.jpg')) return { ...photo, alt: photo.alt || match }
    const alternative = fullHeightCardPhotos[match]
    const upgrade = heroUpgrades[photo.src] || heroUpgrades[match]
    const local = localBanners[match]
    const cardPhoto = (upgrade?.height >= 640 ? upgrade : undefined)
      || (alternative ? findPlacePhoto(alternative) : undefined)
      || (local ? { src: `/travel/${local}-compact.webp`, alt: match } : undefined)
      || bannerPhotographs[match]
      || photo
    return { ...cardPhoto, alt: cardPhoto.alt || match }
  }
  const representative = representativePlaces[name] || representativePlaces[exact]
  if (representative) {
    const photo = findPlacePhoto(representative)
    if (photo) return photo
  }
  const localPhoto = cataloguePhotos[name] || cataloguePhotos[exact]
  if (localPhoto) {
    const [file, alt] = localPhoto
    return { src: file.startsWith('/') ? file : '/travel/' + file, alt }
  }
  const prefix = names.find(place => name.startsWith(place + ' ') || name.startsWith(place + ','))
  return prefix ? findPlacePhoto(prefix) : undefined
}
