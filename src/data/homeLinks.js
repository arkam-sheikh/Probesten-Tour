import { navItems } from './siteNavigationData.js'
import { destinationLanding, serviceLanding } from './homeLandingData.js'

const normal = value => String(value || '').trim().toLowerCase().replace(/[^a-z0-9]/g, '')
const children = node => [...(node.groups || []), ...(node.items || [])]
const flatten = node => [node, ...children(node).flatMap(flatten)]
const nodes = navItems.flatMap(flatten)
const international = flatten(navItems[0])
const honeymoons = flatten(navItems[1]).filter(node => node.href.includes('honeymoon'))
const family = flatten(navItems[1]).filter(node => node.href.includes('family-tour'))
const andaman = destinationLanding['Andaman & Nicobar']
const aliases = { kashmir: 'Jammu & Kashmir', himachalpradesh: 'Himachal' }
const get = (items, name) => items.find(item => normal(item.label) === normal(name))?.href

export function destinationHref(name, group) {
  const key = normal(name)
  if (!key) return undefined
  if (key === 'andamannicobar' || key === 'andamanislands') return andaman
  const label = aliases[key] || name
  if (group === 'Honeymoon') return get(honeymoons, label) || get(international, label)
  return get(international, label) || get(family, label) || get(nodes, label) || destinationLanding[label]
}

const europeGroup = navItems[0].groups.find(group => group.href === '/international-tour-packages/europe-tour-packages/')
export const europeDestinations = europeGroup.items

export const honeymoonHref = '/international-holidays/international-honeymoon-tour-packages/'
export const holidayHref = { International: '/international-tour-packages/', 'India & Around': '/indian-tour-packages/', Honeymoon: honeymoonHref }
export const serviceHref = { ...serviceLanding, Cruises: '/cruise/', 'Travel insurance': '/travel-insurance/', 'Visa assistance': '/visa-services/' }
export const packageHref = {
  'Europe Highlights': '/international-tour-packages/europe-tour-packages/',
  'Grand Europe Classic': '/international-holidays/group-tour/europe-group-tour-packages/',
  'Panoramic Europe Explorer': '/international-holidays/group-tour/europe-group-tour-packages/',
  'Thailand Holidays': destinationHref('Thailand'),
  'South Africa Holidays': destinationHref('South Africa'),
  'Greece for Two': destinationHref('Greece', 'Honeymoon'),
  'Andaman Holidays': andaman,
}
