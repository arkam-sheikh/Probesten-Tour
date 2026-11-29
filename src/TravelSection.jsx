import React from 'react'
import { destinations } from './destinations'
import { childrenOf } from './SiteNavigation'

const previews = {
  '/about-us': {
    description: 'Pro Besten Tours Pvt. Ltd. plans international and domestic holidays from Rohini, New Delhi.',
    links: [['Meet Pro Besten Tours', '/#about'], ['Traveller reviews', '/#testimonials']],
  },
  '/why-choose-us': {
    description: 'Explore our approach to group departures, private holidays and travel services.',
    links: [['Why Pro Besten Tours?', '/#about'], ['Traveller reviews', '/#testimonials']],
  },
  '/terms-and-conditions': {
    description: 'Check the terms that apply to your booking before confirming your trip.',
    links: [['Read the booking terms', 'https://www.probestentours.com/terms-and-conditions']],
  },
  '/travel-safety-insurance': {
    description: 'Contact our team for help with travel insurance and preparing for your trip.',
    links: [['Travel insurance', '/travel-insurance'], ['Travel FAQs', '/#faq']],
  },
  '/careers-in-pro-besten-tours': {
    description: 'Contact Pro Besten Tours about career opportunities.',
    links: [['Email Pro Besten Tours', 'mailto:info@probestentours.com']],
  },
  '/travel-blogs': {
    description: 'Explore destination ideas and practical tips for planning your next trip.',
    links: [['Destination spotlight', '/#spotlights'], ['Travel money tips', '/#travel-money'], ['Trip ideas', '/#travel-ideas']],
  },
  '/travel-news': {
    description: 'Get destination updates from our travel team.',
    links: [['Travel updates', '/#updates-heading'], ['Featured offers', '/#offers']],
  },
  '/request-a-free-callback': {
    description: 'Message us with your phone number and the best time to call, or speak to our team directly.',
    links: [['Request a callback on WhatsApp', 'https://wa.me/917011516551?text=Hi%20Pro%20Besten%20Tours%2C%20I%20would%20like%20to%20request%20a%20callback.'], ['Call +91 70115 16551', 'tel:+917011516551']],
  },
  '/international-tours/customized-tour-packages': {
    description: 'Share your destination, travel dates, group size and preferences so our team can put together an itinerary.',
    action: 'Build my itinerary',
  },
  '/international-holidays/last-minute-deals-and-offers': {
    description: 'Browse featured trips and ask our team about availability for your dates.',
    links: [['Featured offers', '/#offers']],
  },
}

const places = Object.values(destinations).flat()
const photoAliases = { Himachal: 'Himachal Pradesh', 'Jammu & Kashmir': 'Kashmir', 'Bali (Indonesia)': 'Bali' }

export function findSection(nodes, pathname, parents = []) {
  for (const node of nodes) {
    const trail = [...parents, node]
    if (node.href.replace(/\/$/, '') === pathname) return trail
    const match = findSection(childrenOf(node), pathname, trail)
    if (match) return match
  }
  return null
}

export default function TravelSection({ trail, Icon, onQuote }) {
  if (!trail) return <main id="main" className="wrap travel-section">
    <h1>Page not found</h1>
    <p>Use the main menu to find a tour, service or support page.</p>
    <a className="btn" href="/">Back to home <Icon name="arrow" size={17} /></a>
  </main>

  const section = trail.at(-1)
  const root = trail[0]
  const children = childrenOf(section)
  const path = section.href.replace(/\/$/, '')
  const preview = previews[path]
  const support = ['Support', 'Blogs'].includes(root.label)
  const service = ['Cruise', 'Visa Services'].includes(root.label)
  const customize = root.label === 'Customize Tours'
  const bookable = !support && !preview?.links
  const photo = places.find(({ name }) => name === (photoAliases[section.label] || section.label))?.image
  const context = trail.length > 1 ? trail.at(-2).label : ''
  const description = preview?.description || section.description || (children.length
    ? 'Browse the options below.'
    : 'Share your dates and preferences to get a personalised quote.')

  function requestQuote() {
    if (service) onQuote({ Service: section.label })
    else if (customize) onQuote({ 'Trip type': 'Custom holiday' })
    else onQuote(children.length ? { 'Trip type': section.label } : { Destination: section.locations?.length ? '' : section.label, Package: [context, section.label].filter(Boolean).join(' · ') })
  }

  return <main id="main" className="wrap travel-section">
    <nav aria-label="Breadcrumb" className="travel-breadcrumb">
      <a href="/">Home</a>
      {trail.map((entry, index) => <React.Fragment key={entry.href}>
        <Icon name="right" size={14} />
        {index === trail.length - 1 ? <span aria-current="page">{entry.label}</span> : <a href={entry.href}>{entry.label}</a>}
      </React.Fragment>)}
    </nav>
    <div className={photo ? 'section-intro has-photo' : 'section-intro'}>
      <div>
        {context && <p className="eyebrow"><span />{[context, section.season].filter(Boolean).join(' · ')}</p>}
        <h1>{section.label}</h1>
        <p>{description}</p>
        {bookable && <button type="button" className="btn" onClick={requestQuote}>{preview?.action || 'Request a quote'} <Icon name="arrow" size={17} /></button>}
      </div>
      {photo && <img src={'/travel/' + photo} alt={section.label} />}
    </div>
    {section.locations?.length > 0 && <section className="section-links" aria-labelledby="locations-heading">
      <h2 id="locations-heading">Places to explore</h2>
      <ul>{section.locations.map((location) => <li key={location}><button type="button" onClick={() => onQuote({ Destination: location, Package: section.label })}>
        <Icon name="pin" size={18} />{location}<Icon name="diagonal" size={15} />
      </button></li>)}</ul>
    </section>}
    {(children.length > 0 || preview?.links) && <section className="section-links" aria-labelledby="explore-heading">
      <h2 id="explore-heading">Explore {section.label}</h2>
      <ul>{(preview?.links || children.map((child) => [child.label, child.href, child.icon])).map(([label, href, icon]) => <li key={href}>
        <a href={href}>{icon && <Icon name={icon} size={18} />}{label}<Icon name="right" size={16} /></a>
      </li>)}</ul>
    </section>}
  </main>
}
