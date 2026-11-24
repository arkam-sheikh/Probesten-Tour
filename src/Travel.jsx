import React, { useEffect, useRef, useState } from 'react'

const asset = (file) => '/travel/' + file
const whatsapp = 'https://wa.me/917011516551'
const maps = 'https://share.google/P1wa2DTN5YTwk07Ut'
const all = 'All holidays'
const categories = [all, 'International', 'India', 'Honeymoon']
const trips = [
  { name: 'Europe Highlights', area: 'France & Switzerland', route: 'Paris · Lucerne', duration: '7 days / 6 nights', image: 'france.jpg', groups: ['International', 'Honeymoon'], note: 'Spend three nights in Paris and three in Lucerne, with time for a Seine cruise, an Alpine excursion and an afternoon by the lake.' },
  { name: 'Grand Europe Classic', area: 'France, Switzerland & Italy', route: 'Paris · Lucerne · Venice · Rome', duration: '10 days / 9 nights', image: 'venice.jpg', groups: ['International'], note: 'Split nine nights across Paris (3), Lucerne (3), Venice (2) and Rome (1). For a slower finish, spend all three Italian nights in Rome.' },
  { name: 'Panoramic Europe Explorer', area: 'Netherlands to Italy', route: 'Amsterdam · Paris · Lucerne · Venice · Rome', duration: '15 days / 14 nights', image: 'alps.jpg', groups: ['International'], note: 'Start with three nights in Amsterdam, then visit Paris (3), Lucerne (3), Venice (2) and Rome (3). Ask about group departures or make it a private holiday.' },
  { name: 'Thailand Holidays', area: 'Southeast Asia', route: 'Thailand', image: 'thailand.jpg', groups: ['International', 'Honeymoon'], note: 'Tell us how much time you’d like to spend in the city and on the coast, and we’ll suggest a route.' },
  { name: 'South Africa Holidays', area: 'Southern Africa', route: 'South Africa', image: 'safari.jpg', groups: ['International'], note: 'Ask us to include safari time when planning your holiday.' },
  { name: 'Greece for Two', area: 'Greece', route: 'Santorini', image: 'santorini.jpg', groups: ['International', 'Honeymoon'], note: 'Build a honeymoon around island stays, seaside meals and time to explore at your own pace.' },
  { name: 'Andaman Holidays', area: 'India', route: 'Andaman Islands', image: 'andaman.jpg', groups: ['India', 'Honeymoon'], note: 'Share your dates and interests to discuss an island itinerary.' },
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
    menu: 'M3 6h18M3 12h18M3 18h18', close: 'm5 5 14 14M19 5 5 19',
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>
}

export default function Travel() {
  const [category, setCategory] = useState(all)
  const [expanded, setExpanded] = useState(false)
  const [menu, setMenu] = useState(false)
  const [panel, setPanel] = useState(null)
  const [request, setRequest] = useState({})
  const dialog = useRef(null)
  const available = trips.filter((trip) => category === all || trip.groups.includes(category))
  const visible = expanded ? available : available.slice(0, 3)

  useEffect(() => {
    if (panel && !dialog.current.open) dialog.current.showModal()
    if (!panel && dialog.current.open) dialog.current.close()
  }, [panel])

  useEffect(() => {
    const root = document.documentElement
    let frame = 0
    function update() {
      const distance = root.scrollHeight - window.innerHeight
      root.style.setProperty('--scroll', distance > 0 ? Math.min(1, window.scrollY / distance) : 0)
      root.style.setProperty('--drift', Math.min(window.scrollY, 700) * 0.21 + 'px')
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

  function selectCategory(next) {
    setCategory(next)
    setExpanded(false)
    setMenu(false)
  }

  function openQuote(fields = {}) {
    setRequest(fields)
    setMenu(false)
    setPanel('quote')
  }

  function readFinder(event) {
    event.preventDefault()
    openQuote(Object.fromEntries(new FormData(event.currentTarget)))
  }

  function sendQuote(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const message = ['Hi Pro Besten Tours! I’d like a holiday quote.', ...[...fields].filter(([, value]) => value.trim()).map(([label, value]) => label + ': ' + value.trim())].join('\n')
    window.open(whatsapp + '?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="travel" id="top">
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="utility"><div className="wrap utility-inner"><a href={maps}><Icon name="pin" size={14} /> Rohini, New Delhi</a><a href="tel:+917011516551"><Icon name="phone" size={14} /> +91 70115 16551</a></div></div>
        <div className="navigation"><div className="wrap nav-inner">
          <a className="brand" href="#top"><img src={asset('brand.webp')} alt="Pro Besten Tours" /></a>
          <button className="menu-toggle" type="button" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="primary-nav" onClick={() => setMenu(!menu)}><Icon name={menu ? 'close' : 'menu'} /></button>
          <nav id="primary-nav" className={menu ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
            <a href="#holidays" onClick={() => selectCategory(all)}>Explore</a>
            {categories.slice(1).map((item) => <a key={item} href="#holidays" onClick={() => selectCategory(item)}>{item}</a>)}
            <a href="#about" onClick={() => setMenu(false)}>Why us</a>
          </nav>
          <button className="btn nav-cta" onClick={() => openQuote()}>Plan my trip <Icon name="diagonal" size={15} /></button>
        </div></div>
        <div className="scroll-progress" />
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-photo" />
          <div className="wrap hero-content">
            <p className="eyebrow hero-eyebrow"><span /> THE EUROPE COLLECTION</p>
            <h1 id="hero-title">Europe, at<br /> <em>your pace.</em></h1>
            <p className="hero-description">From Parisian streets to quiet Swiss lakes. Explore group tours and tailor-made holidays from India.</p>
            <a className="btn hero-button" href="#holidays" onClick={() => selectCategory('International')}>Explore Europe <Icon name="arrow" size={19} /></a>
          </div>
          <div className="wrap hero-location"><span><Icon name="pin" size={15} /> SWITZERLAND, EUROPE</span></div>
        </section>

        <div className="wrap finder-wrap">
          <form className="finder" onSubmit={readFinder} aria-label="Find your holiday">
            <label><Icon name="pin" /><span><strong>Destination</strong><select name="Destination" defaultValue="" required><option value="" disabled>Where to?</option>{['Europe', 'Thailand', 'South Africa', 'Greece', 'Andaman', 'Somewhere else'].map((place) => <option key={place}>{place}</option>)}</select></span></label>
            <label><Icon name="calendar" /><span><strong>Travel month</strong><input aria-label="Travel month" type="text" placeholder="e.g. June 2027" name="Travel month" maxLength={40} /></span></label>
            <label><Icon name="people" /><span><strong>Travellers</strong><select name="Travellers" defaultValue=""><option value="">How many?</option>{['1', '2', '3', '4', '5+'].map((count) => <option key={count}>{count}</option>)}</select></span></label>
            <button className="btn">Find my holiday <Icon name="arrow" size={18} /></button>
          </form>
        </div>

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
                <span className="trip-arrow"><Icon name="diagonal" size={19} /></span>
              </button>
            </article>
          ))}</div>
        </section>

        <section className="about" id="about">
          <div className="wrap about-inner">
            <div><p className="eyebrow"><span /> WHY PRO BESTEN TOURS</p><h2>Travel on <em>your terms.</em></h2><p className="about-intro">Talk to our team in Rohini about the days you want to spend abroad and what you’d like included in your trip.</p><button className="btn" onClick={() => openQuote()}>Talk to an expert <Icon name="arrow" size={19} /></button></div>
            <div className="perks">
              <div><Icon name="compass" /><div><h3>Group and private holidays</h3><p>Choose a scheduled departure or plan your own route and pace.</p></div></div>
              <div><Icon name="globe" /><div><h3>Meals that suit your needs</h3><p>Ask about Indian, pure vegetarian and Jain meal arrangements.</p></div></div>
              <div><Icon name="chat" /><div><h3>Support while you travel</h3><p>Get 24/7 on-tour assistance via WhatsApp.</p></div></div>
            </div>
          </div>
        </section>
      </main>

      <footer><div className="wrap footer-inner"><a className="brand" href="#top"><img src={asset('brand.webp')} alt="Pro Besten Tours" /></a><div><strong>Pro Besten Tours Pvt. Ltd.</strong><a href={maps}>Sector 23/24, Rohini, New Delhi</a></div><div><a href="tel:+917011516551">+91 70115 16551</a><a href={whatsapp} target="_blank" rel="noreferrer">Message us on WhatsApp</a></div></div></footer>

      <dialog ref={dialog} className="travel-dialog" onClose={() => { if (!dialog.current.open) setPanel(null) }} onClick={(event) => { if (event.target === dialog.current) setPanel(null) }} aria-labelledby="dialog-title">
        <div className="dialog-content">
          <button className="dialog-close" aria-label="Close" onClick={() => setPanel(null)}><Icon name="close" /></button>
          {panel === 'quote' ? <>
            <h2 id="dialog-title">Plan your trip</h2><p>Share your preferences with our team on WhatsApp.</p>
            <form className="quote-form" onSubmit={sendQuote}>
              <label>Destination<input name="Destination" required defaultValue={request.Destination} maxLength={100} /></label>
              <label>Departure city<input name="Departure city" required maxLength={100} /></label>
              <label>Travel month<input name="Travel month" defaultValue={request['Travel month']} maxLength={50} /></label>
              <label>Travellers<input name="Travellers" placeholder="e.g. 2 adults, 1 child" defaultValue={request.Travellers} maxLength={80} /></label>
              <label className="full">Budget per person (₹)<input name="Budget per person (INR)" type="number" min="1" max="99999999" /></label>
              <button className="btn full">Continue to WhatsApp <Icon name="diagonal" size={18} /></button>
            </form>
          </> : panel && <>
            <p className="eyebrow">{panel.area}</p><h2 id="dialog-title">{panel.name}</h2>
            {panel.duration && <p><strong>{panel.duration}</strong></p>}<p>{panel.route}</p><p>{panel.note}</p>
            <button className="btn" onClick={() => openQuote({ Destination: panel.name })}>Get a quote <Icon name="arrow" size={18} /></button>
          </>}
        </div>
      </dialog>
    </div>
  )
}
