import { homepageLandings } from './homeLandingData.js'

export const firstTripPath = '/travel-blogs/how-to-plan-your-first-international-trip-from-india/'
export const firstTripTitle = 'How to Plan Your First International Trip from India'
export const imageSourcesPath = '/image-sources/'

export const editorialRoutes = [
  ...homepageLandings,
  { href: firstTripPath, label: firstTripTitle, description: 'Plan your first overseas holiday from India with practical steps for passports, visas, flights, budgets, insurance and travel documents.' },
  { href: imageSourcesPath, label: 'Image Sources', description: 'Find the photographers, original files and licenses for ProBesten Tours destination imagery.' },
]
