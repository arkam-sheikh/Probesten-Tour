import React from 'react'
import ExplorePlaces from '../../components/destination/ExplorePlaces/ExplorePlaces'
import { findBannerPhoto, japanAttractions, japanWeek } from '../../data/attractions'
import QuickEnquiry from '../../components/forms/QuickEnquiry/QuickEnquiry'
import RoutePlanner from '../../components/destination/RoutePlanner/RoutePlanner'
import DestinationOverview from '../../components/destination/DestinationOverview/DestinationOverview'
import { destinationGuides } from '../../data/destinationGuides'
import { destinations } from '../../data/destinations'
import { childrenOf } from '../../components/navigation/SiteNavigation'
import { pageGuides } from '../../data/pageGuides'
import { bestPhoto } from '../../data/imageQuality'
import { planTourPhotos } from '../../data/tourPhotoPlan'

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
    links: [['Read the booking terms', '/terms-and-conditions/#travel-services']],
  },
  '/travel-safety-insurance': {
    description: 'Contact our team for help with travel insurance and preparing for your trip.',
    links: [['Travel insurance', '/travel-insurance'], ['Travel FAQs', '/#faq']],
  },
  '/careers-in-pro-besten-tours': {
    description: 'Introduce yourself to ProBesten Tours as a job seeker, independent contractor or local travel partner.',
    heroLinks: true,
    links: [
      ['Introduce your services on WhatsApp', 'https://wa.me/917011516551?text=' + encodeURIComponent('Hi ProBesten Tours, I would like to introduce myself as a potential travel partner. My city is ..., my service is ..., and my experience and availability are ...')],
      ['Email ProBesten Tours', 'mailto:info@probestentours.com'],
    ],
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
    heroLinks: true,
    links: [['Request a callback on WhatsApp', 'https://wa.me/917011516551?text=' + encodeURIComponent('Hi ProBesten Tours, I would like to request a callback. My name is ..., my phone number is ..., and my preferred calling time and time zone are ...')], ['Call +91 70115 16551', 'tel:+917011516551']],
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

const sectionImages = {
  '/careers-in-pro-besten-tours': ['/images/about/lodi-gardens.jpg', 'Lodi Gardens in New Delhi'],
  '/customize-tours': ['/travel/hero-switzerland-4k.webp', 'Alpine valley in Switzerland'],
  '/domestic-cruise-packages': ['/travel/hero-andaman-4k.webp', 'The shore of the Andaman Islands'],
  '/request-a-free-callback': ['/images/contact/india-gate.jpg', 'India Gate in New Delhi'],
  '/support': ['/images/about/lodi-gardens.jpg', 'Lodi Gardens in New Delhi'],
  '/tourist-visa-consultants-agents': ['/travel/airport-luggage.webp', 'Luggage at an airport'],
  '/travel-insurance': ['/travel/airport-luggage.webp', 'Luggage at an airport'],
  '/travel-news': ['/travel/hero-switzerland-4k.webp', 'Alpine valley in Switzerland'],
  '/travel-safety-insurance': ['/travel/airport-luggage.webp', 'Luggage at an airport'],
  '/visa-services': ['/travel/airport-luggage.webp', 'Luggage at an airport'],
  '/why-choose-us': ['/images/about/lodi-gardens.jpg', 'Lodi Gardens in New Delhi'],
  '/international-tours/customized-tour-packages': ['/travel/hero-bali-4k.webp', 'Rice terraces in Bali'],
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

export default function TravelSection({ trail, Icon, onQuote, content }) {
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
  const pageGuide = pageGuides[path]
  const support = ['Support', 'Blogs'].includes(root.label)
  const service = ['Cruise', 'Visa Services'].includes(root.label)
  const customize = root.label === 'Customize Tours'
  const bookable = !support && !preview?.links
  const photoName = photoAliases[section.label] || photoAliases[content?.photoKey] || content?.photoKey || section.label
  const photo = places.find(({ name }) => name === photoName)?.image
  const guide = destinationGuides[content?.photoKey]
  const japan = content?.photoKey === 'Japan' && !section.season
  const attractionNames = [...new Set([...(section.locations || []), ...(content?.stops || [])])]
  const attractions = japan ? japanAttractions : attractionNames.map(name => ({ name }))
  const routeCards = children.map(child => ({
    name: child.label,
    href: child.href,
    description: child.description || (child.locations?.length ? child.locations.join(', ') : undefined),
  }))
  const heroName = content?.photoKey || section.label
  const directPhoto = (heroName === 'Thailand' ? findBannerPhoto('Bangkok') : undefined) || findBannerPhoto(heroName)
  const relatedPhotos = [...attractions, ...routeCards].map(place => findBannerPhoto(place.photoKey || place.name)).filter(Boolean)
  const fullerPhoto = relatedPhotos.find(image => image.width >= 1920 || /-4k\./.test(image.src))
  const fallbackImage = sectionImages[path]
  const heroPhoto = bestPhoto(content?.heroPhoto || (pageGuide?.photoKey && findBannerPhoto(pageGuide.photoKey))
    || (directPhoto?.src.endsWith('/banner.jpg') ? fullerPhoto || directPhoto : directPhoto)
    || (photo ? { src: '/travel/' + photo, alt: photoName } : undefined)
    || fullerPhoto || relatedPhotos[0]
    || (fallbackImage ? { src: fallbackImage[0], alt: fallbackImage[1] } : undefined), true)
  const photos = planTourPhotos(heroPhoto, attractions, guide, routeCards, content?.photoKey, path)
  const siblings = trail.length > 1 ? childrenOf(trail.at(-2)).filter(item => item.href !== section.href).slice(0, 4) : []
  const context = trail.length > 1 ? trail.at(-2).label : ''
  const description = pageGuide?.description || preview?.description || section.description || content?.description || (children.length
    ? 'Browse the options below.'
    : 'Share your dates and preferences to get a personalised quote.')

  function requestQuote() {
    if (service) onQuote({ Service: section.label })
    else if (customize) onQuote({ 'Trip type': 'Custom holiday' })
    else onQuote(children.length ? { 'Trip type': section.label } : { Destination: section.locations?.length ? '' : section.label, Package: [context, section.label].filter(Boolean).join(' · ') })
  }

  return <main id="main" className="travel-section destination-page">
    <div className={`section-intro destination-intro${heroPhoto ? ' has-banner' : ''}`}>
      {heroPhoto && <picture className="destination-hero-picture">
        {heroPhoto.preview && <source media="(max-width: 760px) and (max-resolution: 2dppx)" srcSet={heroPhoto.preview} />}
        <img className="destination-hero-image" src={heroPhoto.src} width={heroPhoto.width || 1600} height={heroPhoto.height || 900} fetchPriority="high" alt={heroPhoto.alt} />
      </picture>}

    <nav aria-label="Breadcrumb" className="wrap travel-breadcrumb">
      <a href="/">Home</a>
      {trail.map((entry, index) => <React.Fragment key={entry.href}>
        <Icon name="right" size={14} />
        {index === trail.length - 1 ? <span aria-current="page">{entry.label}</span> : <a href={entry.href}>{entry.label}</a>}
      </React.Fragment>)}
    </nav>
      <div className={`wrap destination-hero-inner${bookable ? ' has-enquiry' : ''}`}>
      <div>
        {context && <p className="eyebrow"><span />{[context, section.season].filter(Boolean).join(' · ')}</p>}
        <h1>{section.label}{content?.stops && <em> tour packages</em>}</h1>
        <p>{description}</p>
        {bookable && <div className="destination-hero-actions">
          <button type="button" className="btn" onClick={requestQuote}>{preview?.action || 'Request a quote'} <Icon name="arrow" size={17} /></button>
          {attractions.length > 0 && <a href="#places-to-visit">Explore places to visit</a>}
        </div>}
        {preview?.heroLinks && <div className="destination-hero-actions">
          {preview.links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </div>}
      </div>
      {bookable && <QuickEnquiry destination={section.label} places={attractions.map(place => place.name)}
        onQuote={fields => onQuote({ ...fields, ...(service ? { Service: section.label } : {}) })} />}
      </div>
    </div>
    <div className="wrap">
    {bookable && attractions.length > 0 && <nav className="destination-page-links" aria-label="On this page">
      <a href="#places-to-visit">Places to visit</a>
      {content?.stops && <a href="#sample-itinerary">Sample itinerary</a>}
      <a href="#quote-details">What your quote covers</a>
    </nav>}
    <ExplorePlaces id="places-to-visit" title={japan ? 'Famous places to visit in Japan' : 'Places and experiences to explore'}
      intro={japan ? 'Start with Tokyo, Kyoto and Osaka, then choose a lakeside, temple or history excursion to suit your pace.' : undefined}
      places={photos.attractions} onSelect={name => onQuote({ Destination: section.label, 'Trip preferences': name })} />
    {guide && <DestinationOverview title={content.photoKey} guide={guide} photos={photos.gallery} />}
    {pageGuide && <div className="destination-editorial">
      {pageGuide.sections.map(([heading, ...paragraphs]) => <section key={heading}>
        <h2>{heading}</h2>
        {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </section>)}
      {pageGuide.links && <nav aria-label="Related travel guides"><ul>
        {pageGuide.links.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}
      </ul></nav>}
      {pageGuide.action && <button type="button" className="btn" onClick={requestQuote}>{pageGuide.action} <Icon name="arrow" size={17} /></button>}
    </div>}
    {!pageGuide && content?.article && <section className="section-links"><h2>{content.article[0]}</h2><p>{content.article[1]}</p><h3>{content.article[2]}</h3><p>{content.article[3]}</p></section>}
    {content?.stops && <RoutePlanner content={content} onQuote={onQuote} />}
    {japan && <section className="destination-quote-details japan-week" aria-labelledby="japan-week-title">
      <h2 id="japan-week-title">One week in Japan</h2>
      <p>Use this sample route for a first visit. Adjust the pace around your flights and the time you want in each city.</p>
      <ol>{japanWeek.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}</ol>
    </section>}
    {bookable && attractions.length > 0 && <section className="destination-quote-details" id="quote-details">
      <h2>What your {section.label} quote covers</h2>
      <div>
        <article><h3>Stays and transfers</h3><p>Compare hotel locations and room types, then check which airport transfers and journeys between stops are included.</p></article>
        <article><h3>Sightseeing and free time</h3><p>Choose the places you want to see and check which visits are guided, which tickets are included and where you have time to explore independently.</p></article>
        <article><h3>Flights and extras</h3><p>Review the written quote for flights, meals, activity fees and optional services before booking.</p></article>
      </div>
    </section>}
    {bookable && !preview?.links && <ExplorePlaces title={`Explore ${section.label}`} places={photos.routes} />}
    {!preview?.heroLinks && (!bookable || preview?.links) && (children.length > 0 || preview?.links) && <section className="section-links" aria-labelledby="explore-heading">
      <h2 id="explore-heading">Explore {section.label}</h2>
      <ul>{(preview?.links || children.map((child) => [child.label, child.href, child.icon])).map(([label, href, icon]) => <li key={href}>
        <a href={href}>{icon && <Icon name={icon} size={18} />}{label}<Icon name="right" size={16} /></a>
      </li>)}</ul>
    </section>}
    {bookable && siblings.length > 0 && <section className="section-links"><h2>Related {trail.at(-2).label} options</h2><ul>{siblings.map(item => <li key={item.href}><a href={item.href}>{item.label}<Icon name="right" size={15} /></a></li>)}</ul></section>}
    {bookable && attractions.length > 0 && <section className="destination-enquiry">
      <div><h2>Plan your {section.label} trip</h2><p>Share your dates and the places you want to visit for a tailored itinerary.</p></div>
      <button className="btn" onClick={requestQuote}>Request a quote <Icon name="arrow" size={17} /></button>
    </section>}
    </div>
  </main>
}
