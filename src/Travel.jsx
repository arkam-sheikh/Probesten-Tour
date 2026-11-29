import React, { useEffect, useRef, useState } from 'react'
import { HeroSlider, TrendingDestinations } from './TravelCarousels'
import TravelShowcase from './TravelShowcase'
import TravelIdeas from './TravelIdeas'
import TravelTrust from './TravelTrust'
import { TravelResources, TravelFooter } from './TravelResources'
import { destinations, honeymoonPlaces, services } from './destinations'
import SiteNavigation from './SiteNavigation'
import { navAliases, navItems } from './siteNavigationData'
import TravelSection, { findSection } from './TravelSection'
import PrivacyPolicy from './PrivacyPolicy'
import TermsAndConditions, { termsMetadata } from './TermsAndConditions'

const asset = (file) => '/travel/' + file
const whatsapp = 'https://wa.me/917011516551'
const maps = 'https://share.google/P1wa2DTN5YTwk07Ut'
const all = 'All holidays'
const categories = [all, 'International', 'India', 'Honeymoon']
const europeFeatureImages = ['paris-river.webp', 'europe-classic-feature.webp', 'europe-panorama-feature.webp']
const trips = [
  { name: 'Europe Highlights', area: 'France & Switzerland', route: 'Paris · Lucerne', duration: '7 days / 6 nights', image: 'france.jpg', groups: ['International', 'Honeymoon'], note: 'Spend three nights in Paris and three in Lucerne, with time for a Seine cruise, an Alpine excursion and an afternoon by the lake.' },
  { name: 'Grand Europe Classic', area: 'France, Switzerland & Italy', route: 'Paris · Lucerne · Venice · Rome', duration: '10 days / 9 nights', image: 'rome-classic.webp', groups: ['International'], note: 'Split nine nights across Paris (3), Lucerne (3), Venice (2) and Rome (1). For a slower finish, spend all three Italian nights in Rome.' },
  { name: 'Panoramic Europe Explorer', area: 'Netherlands to Italy', route: 'Amsterdam · Paris · Lucerne · Venice · Rome', duration: '15 days / 14 nights', image: 'amsterdam-panorama.webp', groups: ['International'], note: 'Start with three nights in Amsterdam, then visit Paris (3), Lucerne (3), Venice (2) and Rome (3). Ask about group departures or make it a private holiday.' },
  { name: 'Thailand Holidays', area: 'Southeast Asia', route: 'Thailand', image: 'bangkok-holiday.webp', groups: ['International', 'Honeymoon'], note: 'Tell us how much time you’d like to spend in the city and on the coast, and we’ll suggest a route.' },
  { name: 'South Africa Holidays', area: 'Southern Africa', route: 'South Africa', image: 'kruger-holiday.webp', groups: ['International'], note: 'Ask us to include safari time when planning your holiday.' },
  { name: 'Greece for Two', area: 'Greece', route: 'Santorini', image: 'greece-holiday.webp', groups: ['International', 'Honeymoon'], note: 'Build a honeymoon around island stays, seaside meals and time to explore at your own pace.' },
  { name: 'Andaman Holidays', area: 'India', route: 'Andaman Islands', image: 'andaman-holiday.webp', groups: ['India', 'Honeymoon'], note: 'Share your dates and interests to discuss an island itinerary.' },
]

function Icon({ name, size = 20 }) {
  const paths = {
    arrow: 'M4 12h15m-6-6 6 6-6 6', diagonal: 'M6 18 18 6M7 6h11v11', chevron: 'm6 9 6 6 6-6',
    pin: 'M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0Z M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
    calendar: 'M5 4h14a2 2 0 0 1 2 2v14H3V6a2 2 0 0 1 2-2ZM3 9h18M8 2v4m8-4v4',
    people: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm8 0a4 4 0 0 1 0 8',
    phone: 'M22 17v3a2 2 0 0 1-2 2A20 20 0 0 1 2 4a2 2 0 0 1 2-2h3l2 5-2 2a15 15 0 0 0 8 8l2-2 5 2Z',
    globe: 'M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0ZM2 12h20m-10-10c5 5 5 15 0 20-5-5-5-15 0-20Z',
    compass: 'M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0Zm-6-4-2 6-6 2 2-6 6-2Z',
    chat: 'M21 11a9 9 0 0 1-13 8l-5 2 2-5a9 9 0 1 1 16-5Z M8 11h8',
    left: 'm15 5-7 7 7 7', right: 'm9 5 7 7-7 7', pause: 'M9 5v14m6-14v14', play: 'm9 5 11 7-11 7Z',
    heart: 'M20.8 5.5a5.2 5.2 0 0 0-7.4 0L12 6.9l-1.4-1.4a5.2 5.2 0 1 0-7.4 7.4L12 22l8.8-9.1a5.2 5.2 0 0 0 0-7.4Z',
    mountain: 'm2 20 7-12 4 6 3-10 6 16H2Zm4-7 3 2 2-3',
    info: 'M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0ZM12 11v6m0-10h.01',
    plane: 'M3 17h18M2 10l5 2 5-2-3-6 2-1 5 5 3-1c3-1 4 2 1 3L7 15l-5-3Z',
    hotel: 'M3 19V6m0 9h18v4M3 11h4v4m3 0V9h7a4 4 0 0 1 4 4v2',
    cruise: 'M4 14V8h16v6M8 8V4h8v4M2 14l10-3 10 3-3 5H5l-3-5Zm0 7h20',
    luggage: 'M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 7h14a2 2 0 0 1 2 2v10H3V9a2 2 0 0 1 2-2Zm3 0v12m8-12v12M6 19v2m12-2v2',
    close: 'm5 5 14 14M19 5 5 19', menu: 'M4 6h16M4 12h16M4 18h16',
    document: 'M6 3h8l4 4v14H6ZM14 3v5h4M9 12h6m-6 4h6',
    news: 'M4 4h13v15a2 2 0 0 0 4 0V8h-4M4 4v15a2 2 0 0 0 2 2h13M7 8h7m-7 4h7m-7 4h4',
    shield: 'm12 2 8 4v6c0 5-4 8-8 10-4-2-8-5-8-10V6l8-4Zm-3 10 2 2 4-4',
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name] || paths.compass} /></svg>
}

const requestedPath = window.location.pathname.toLowerCase().replace(/\/$/, '')
const pathname = (navAliases[requestedPath + '/'] || requestedPath).replace(/\/$/, '')
const home = ['', '/travel', '/index.html'].includes(pathname)
const privacy = pathname === '/privacy-policy'
const terms = pathname === '/terms-and-conditions'
const trail = home ? null : findSection(navItems, pathname)
if (!home) document.title = terms ? termsMetadata.title : `${trail?.at(-1).label || 'Page not found'} | Pro Besten Tours`
if (terms || privacy) {
  document.querySelector('meta[name="description"]')?.setAttribute('content', terms
    ? termsMetadata.description
    : 'Read how ProBesten Tours collects, uses, shares and retains personal information for travel enquiries, bookings, visa assistance and payments.')
}

export default function Travel() {
  const [introVisible, setIntroVisible] = useState(home && !window.location.hash)
  const [group, setGroup] = useState('International')
  const [search, setSearch] = useState('')
  const [finder, setFinder] = useState({})
  const [scrolled, setScrolled] = useState(window.scrollY > 25)
  const [itinerary, setItinerary] = useState(0)
  const [review, setReview] = useState(null)
  const [category, setCategory] = useState(all)
  const [expanded, setExpanded] = useState(false)
  const [panel, setPanel] = useState(null)
  const [request, setRequest] = useState({})
  const page = useRef(null)
  const dialog = useRef(null)
  const reviewHeading = useRef(null)
  const available = trips.filter((trip) => category === all || trip.groups.includes(category))
  const visible = expanded ? available : available.slice(0, 3)

  useEffect(() => {
    if (!home || window.location.hash) return
    const timer = window.setTimeout(() => setIntroVisible(false), 2000)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (panel && !dialog.current.open) dialog.current.showModal()
    if (!panel && dialog.current.open) dialog.current.close()
  }, [panel])

  useEffect(() => {
    if (review) reviewHeading.current?.focus()
  }, [review])

  useEffect(() => {
    if (!home) return
    const root = page.current
    const pointer = root.querySelector('.travel-pointer')
    const hero = root.querySelector('.hero')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    function resetHero() {
      hero.style.removeProperty('--hero-pointer-x')
      hero.style.removeProperty('--hero-pointer-y')
    }

    function hidePointer() {
      pointer.removeAttribute('data-active')
      resetHero()
    }

    function movePointer(event) {
      if (reducedMotion.matches || event.pointerType === 'touch') return
      const { clientX, clientY, target } = event
      pointer.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`
      pointer.toggleAttribute('data-interactive', Boolean(target.closest('a, button, input, select, textarea, summary')))
      pointer.setAttribute('data-active', '')
      if (hero.contains(target)) {
        const bounds = hero.getBoundingClientRect()
        hero.style.setProperty('--hero-pointer-x', `${(0.5 - (clientX - bounds.left) / bounds.width) * 64}px`)
        hero.style.setProperty('--hero-pointer-y', `${(0.5 - (clientY - bounds.top) / bounds.height) * 36}px`)
      }
    }

    root.addEventListener('pointermove', movePointer, { passive: true })
    root.addEventListener('pointerleave', hidePointer)
    hero.addEventListener('pointerleave', resetHero)
    window.addEventListener('blur', hidePointer)
    reducedMotion.addEventListener('change', hidePointer)
    return () => {
      root.removeEventListener('pointermove', movePointer)
      root.removeEventListener('pointerleave', hidePointer)
      hero.removeEventListener('pointerleave', resetHero)
      window.removeEventListener('blur', hidePointer)
      reducedMotion.removeEventListener('change', hidePointer)
      hidePointer()
    }
  }, [])

  useEffect(() => {
    if (!home || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let stopped = false
    let cleanup
    import('./travelMotion').then(({ mountTravelMotion }) => {
      if (!stopped) cleanup = mountTravelMotion(page.current)
    }).catch(() => {
      // The travel site remains usable without scroll effects.
    })
    return () => { stopped = true; cleanup?.() }
  }, [])

  useEffect(() => {
    const root = document.documentElement
    let frame = 0
    function update() {
      setScrolled(window.scrollY > 25)
      const distance = root.scrollHeight - window.innerHeight
      root.style.setProperty('--scroll', distance > 0 ? Math.min(1, window.scrollY / distance) : 0)
    }
    function onScroll() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!window.location.hash) return
    const target = document.getElementById(window.location.hash.slice(1))
    target?.scrollIntoView({ behavior: 'instant' })
  }, [])

  function selectCategory(next) {
    setCategory(next)
    setExpanded(false)
  }

  function openQuote(fields = {}) {
    setReview(null)
    setRequest({ ...finder, ...fields })
    setPanel('quote')
  }

  function readFinder(event) {
    event.preventDefault()
    const fields = Object.fromEntries(new FormData(event.currentTarget))
    setFinder(fields)
    if (event.nativeEvent.submitter?.value === 'quote') {
      openQuote(fields)
      return
    }
    const name = fields.Destination.trim()
    const match = Object.keys(destinations).find((key) =>
      destinations[key].some((place) => place.name.toLowerCase().includes(name.toLowerCase())))
    setGroup(match || 'International')
    setSearch(name)
    document.getElementById('destinations').scrollIntoView()
  }

  function sendQuote(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const message = ['Hi Pro Besten Tours! I’d like a holiday quote.', ...[...fields].filter(([, value]) => value.trim()).map(([label, value]) => label + ': ' + value.trim())].join('\n')
    setReview(message)
  }

  return (
    <>
    {home && <div className="travel-intro" data-visible={introVisible} role="status" aria-hidden={!introVisible}>
      <img src={asset('brand.webp')} alt="Loading Pro Besten Tours" fetchPriority="high" />
    </div>}
    <div className={home ? 'travel travel-home' : 'travel'} id="top" ref={page} inert={introVisible}>
      {home && <div className="travel-pointer" aria-hidden="true"><Icon name="compass" size={26} /></div>}
      <a className="skip" href="#main">Skip to content</a>
      <header className={!home || scrolled ? 'site-header is-solid' : 'site-header'}>
        <div className="utility"><div className="wrap utility-inner">
          <a className="utility-phone" href="tel:+917011516551"><Icon name="phone" size={15} /> +91 70115 16551</a>
          <div className="utility-links">
            <a className="utility-about" href="/about-us/">About us</a>
            <a href={whatsapp} target="_blank" rel="noreferrer"><Icon name="chat" size={15} /> WhatsApp support</a>
            <a href={maps} aria-label="Office in Rohini, New Delhi"><Icon name="pin" size={15} /> <span>Our office</span></a>
          </div>
        </div></div>
        <div className="navigation"><div className="wrap nav-inner">
          <a className="brand header-brand" href="/" aria-label="Pro Besten Tours home">
            <img src={asset('brand.webp')} alt="" width="85" height="64" />
            <span className="brand-wordmark">Pro Besten <span>Tours</span></span>
          </a>
          <SiteNavigation Icon={Icon} pathname={pathname} />
          <button className="btn nav-cta" onClick={() => openQuote()}>Plan My Tour <Icon name="diagonal" size={13} /></button>
        </div></div>
        <div className="scroll-progress" />
      </header>

      {home ? <main id="main">
        <HeroSlider Icon={Icon} asset={asset} ready={!introVisible} onExploreEurope={() => { setGroup('International'); setSearch('') }} onQuote={openQuote} />
        <div className="wrap finder-wrap" id="finder">
          <form className="finder" onSubmit={readFinder} aria-label="Find your holiday">
            <label><Icon name="pin" /><span><strong>Destination</strong><input name="Destination" list="destination-options" placeholder="Where would you like to go?" maxLength={100} /></span></label>
            <datalist id="destination-options">{[...new Set(Object.values(destinations).flatMap((items) => items.map(({ name }) => name)))].map((name) => <option key={name} value={name} />)}</datalist>
            <label><Icon name="calendar" /><span><strong>Travel month</strong><input type="month" name="Travel month" /></span></label>
            <label><Icon name="people" /><span><strong>Travellers</strong><input type="number" name="Travellers" placeholder="How many?" min="1" max="100" /></span></label>
            <div className="finder-actions"><button type="submit" className="btn">Explore Holidays <Icon name="arrow" size={17} /></button><button type="submit" value="quote" className="text-button">Request a quote</button></div>
          </form>
        </div>
        <TrendingDestinations Icon={Icon} asset={asset} onQuote={openQuote} onBrowse={selectCategory}
          group={group} search={search} setGroup={(next) => { setGroup(next); setSearch('') }} />

        <section className="europe-feature" id="europe">
          <div className="wrap europe-layout">
            <div className="europe-photo">{trips.slice(0, 3).map((trip, index) => <img className={index === itinerary ? 'active' : ''} key={trip.name} src={asset(europeFeatureImages[index])} alt="" loading="lazy" />)}</div>
            <div className="europe-copy" data-reveal>
              <p className="eyebrow"><span /> EUROPE FROM INDIA</p><h2>Three ways to <em>see Europe.</em></h2>
              {trips.slice(0, 3).map((trip, index) => <button key={trip.name} type="button" className="europe-route"
                onMouseEnter={() => setItinerary(index)} onFocus={() => setItinerary(index)} onClick={() => setPanel(trip)}>
                <span><strong>{trip.name}</strong><small>{trip.duration} · {trip.route}</small></span><Icon name="diagonal" size={19} />
              </button>)}
            </div>
          </div>
        </section>

        <section id="holidays" className="wrap holidays">
          <p className="eyebrow"><span /> EXPLORE HOLIDAYS</p>
          <div className="section-heading">
            <div><h2>Find your next <em>escape.</em></h2><p>Start with a sample route and make it your own.</p></div>
            <button className="text-button" onClick={() => { setCategory(all); setExpanded(category !== all || !expanded) }}>{expanded && category === all ? 'Show featured holidays' : 'View all holidays'} <Icon name="diagonal" size={17} /></button>
          </div>
          <div className="filters" aria-label="Filter holidays">{categories.map((item) => <button key={item} aria-pressed={category === item} onClick={() => selectCategory(item)}>{item}</button>)}</div>
          <div className="trip-grid">{visible.map((trip) => (
            <article className="trip" key={trip.name}>
              <button onClick={() => setPanel(trip)} aria-label={'View ' + trip.name}>
                <img src={asset(trip.image)} alt="" loading="lazy" />
                <div className="trip-information">
                  <p>{trip.area}</p><h3>{trip.name}</h3><span>{trip.duration || trip.route}</span>
                </div>
                <span className="trip-action" aria-hidden="true">
                  <span className="trip-action-label">View package</span>
                  <span className="trip-arrow"><Icon name="diagonal" size={19} /></span>
                </span>
              </button>
            </article>
          ))}</div>
        </section>

        <section id="honeymoon" className="wrap honeymoon-feature">
          <img src={asset('maldives-feature.webp')} alt="Turquoise water off the Maldives coast" loading="lazy" />
          <div data-reveal><p className="eyebrow"><span /> HONEYMOON COLLECTION</p><h2>Time <em>for two.</em></h2>
            <p>Choose a place you’d love to wake up together.</p>
            <div className="destination-picks">{honeymoonPlaces.map((name) => <button type="button" key={name} onClick={() => openQuote({ Destination: name, 'Trip type': 'Honeymoon' })}>{name}</button>)}</div>
            <button className="btn" onClick={() => openQuote({ 'Trip type': 'Honeymoon' })}>Plan our honeymoon <Icon name="arrow" size={18} /></button>
          </div>
        </section>
        <section id="services" className="travel-services"><div className="wrap">
          <h2>Travel <em>services</em></h2><p>Tell us what you’d like help arranging.</p>
          <div className="service-grid">{services.map((service) => <button key={service} type="button" onClick={() => openQuote({ Service: service })}>{service} <Icon name="diagonal" size={17} /></button>)}</div>
        </div></section>

        <TravelShowcase asset={asset} Icon={Icon} onQuote={openQuote} />
        <TravelIdeas asset={asset} Icon={Icon} onQuote={openQuote} />

        <TravelTrust asset={asset} Icon={Icon} maps={maps} onQuote={openQuote} serviceCount={services.length} />
        <TravelResources Icon={Icon} onQuote={openQuote} />
      </main> : privacy ? <PrivacyPolicy /> : terms ? <TermsAndConditions /> : <TravelSection trail={trail} Icon={Icon} onQuote={openQuote} />}

      <TravelFooter asset={asset} Icon={Icon} maps={maps} whatsapp={whatsapp} onQuote={openQuote} />

      <dialog ref={dialog} className="travel-dialog" onClose={() => { if (!dialog.current.open) setPanel(null) }} onClick={(event) => { if (event.target === dialog.current) setPanel(null) }} aria-labelledby="dialog-title">
        <div className="dialog-content">
          <button className="dialog-close" aria-label="Close" onClick={() => setPanel(null)}><Icon name="close" /></button>
          {panel === 'quote' ? <>
            <h2 id="dialog-title">{request.Service ? request.Service + ' enquiry' : 'Plan your trip'}</h2><p>Share your preferences with our team on WhatsApp.</p>
            {review && <div className="quote-review">
              <h3 ref={reviewHeading} tabIndex={-1}>Review your enquiry</h3><pre>{review}</pre>
              <button type="button" className="text-button" onClick={() => setReview(null)}>Edit details</button>
              <a className="btn" href={whatsapp + '?text=' + encodeURIComponent(review)} target="_blank" rel="noreferrer">Continue to WhatsApp <Icon name="diagonal" size={18} /></a>
            </div>}
            <form className="quote-form" hidden={Boolean(review)} onSubmit={sendQuote}>
              {request.Service && <input type="hidden" name="Service" value={request.Service} />}
              {request['Trip type'] && <input type="hidden" name="Trip type" value={request['Trip type']} />}
              {request.Package && <input type="hidden" name="Package" value={request.Package} />}
              <label>Destination<input name="Destination" required defaultValue={request.Destination} maxLength={100} /></label>
              <label>Departure city<input name="Departure city" required maxLength={100} /></label>
              <label>Travel month<input name="Travel month" defaultValue={request['Travel month']} maxLength={50} /></label>
              <label>Travellers<input name="Travellers" placeholder="e.g. 2 adults, 1 child" defaultValue={request.Travellers} maxLength={80} /></label>
              <label className="full">Budget per person (₹)<input name="Budget per person (INR)" type="number" min="1" max="99999999" /></label>
              <label>Adults<input name="Adults" type="number" min="1" max="100" /></label>
              <label>Children<input name="Children" type="number" min="0" max="100" /></label>
              <label className="full">Trip preferences<input name="Trip preferences" maxLength={250} placeholder="Optional" /></label>
              <button className="btn full">Review enquiry <Icon name="diagonal" size={18} /></button>
            </form>
          </> : panel && <>
            <p className="eyebrow">{panel.area}</p><h2 id="dialog-title">{panel.name}</h2>
            {panel.duration && <p><strong>{panel.duration}</strong></p>}<p>{panel.route}</p><p>{panel.note}</p>
            <button className="btn" onClick={() => openQuote({ Destination: panel.route, Package: panel.name })}>Get a quote <Icon name="arrow" size={18} /></button>
          </>}
        </div>
      </dialog>
    </div>
    </>
  )
}
