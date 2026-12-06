import React, { useState } from 'react'
import { HeroSlider, TrendingDestinations } from '../../components/travel/TravelCarousels'
import HomeAction from '../../components/travel/HomeAction'
import { planMyTourHref } from '../../data/homeLandingData.js'
import { destinationHref, europeDestinations, honeymoonHref, packageHref, serviceHref } from '../../data/homeLinks'
import TravelShowcase from '../../components/travel/TravelShowcase'
import TravelIdeas from '../../components/travel/TravelIdeas'
import TravelTrust from '../../components/travel/TravelTrust'
import { TravelResources } from '../../components/travel/TravelResources'
import { destinations, honeymoonPlaces, services } from '../../data/destinations'
import { all, categories, europeFeatureImages, trips } from '../../data/homeTrips'

export default function Home({ Icon, asset, introVisible, openQuote, setFinder, maps }) {
  const [group, setGroup] = useState('International')
  const [search, setSearch] = useState('')

  const [itinerary, setItinerary] = useState(0)

  const [category, setCategory] = useState(all)
  const [expanded, setExpanded] = useState(false)

  const available = trips.filter((trip) => category === all || trip.groups.includes(category))
  const visible = expanded ? available : available.slice(0, 3)


  function selectCategory(next) {
    setCategory(next)
    setExpanded(false)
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
    const href = destinationHref(name, match)
    if (href) { window.location.assign(href); return }
    setGroup(match || 'International')
    setSearch(name)
    document.getElementById('destinations').scrollIntoView()
  }

  return <main id="main">
        <HeroSlider Icon={Icon} asset={asset} ready={!introVisible} />
        <div className="wrap finder-wrap" id="finder">
          <form className="finder" onSubmit={readFinder} aria-label="Find your holiday">
            <label><Icon name="pin" /><span><strong>Destination</strong><input name="Destination" list="destination-options" placeholder="Where would you like to go?" maxLength={100} /></span></label>
            <datalist id="destination-options">{[...new Set(Object.values(destinations).flatMap((items) => items.map(({ name }) => name)))].map((name) => <option key={name} value={name} />)}</datalist>
            <label><Icon name="calendar" /><span><strong>Travel month</strong><input type="month" name="Travel month" /></span></label>
            <label><Icon name="people" /><span><strong>Travellers</strong><input type="number" name="Travellers" placeholder="How many?" min="1" max="100" /></span></label>
            <div className="finder-actions"><button type="submit" className="btn">Explore Holidays <Icon name="arrow" size={17} /></button><button type="submit" value="quote" className="text-button">Request a quote</button></div>
          </form>
        </div>
        <TrendingDestinations Icon={Icon} asset={asset} onQuote={openQuote}
          group={group} search={search} setGroup={(next) => { setGroup(next); setSearch('') }} />

        <section className="europe-feature" id="europe">
          <div className="wrap europe-layout">
            <div className="europe-photo">{trips.slice(0, 3).map((trip, index) => <img className={index === itinerary ? 'active' : ''} key={trip.name} src={asset(europeFeatureImages[index])} alt="" loading="lazy" />)}</div>
            <div className="europe-copy" data-reveal>
              <p className="eyebrow"><span /> EUROPE FROM INDIA</p><h2>Three ways to <em>see Europe.</em></h2>
              {trips.slice(0, 3).map((trip, index) => <HomeAction key={trip.name} href={packageHref[trip.name] || planMyTourHref({ Package: trip.name, Destination: trip.route })} className="europe-route"
                onMouseEnter={() => setItinerary(index)} onFocus={() => setItinerary(index)}>
                <span><strong>{trip.name}</strong><small>{trip.duration} · {trip.route}</small></span><Icon name="diagonal" size={19} />
              </HomeAction>)}
            </div>
          </div>
          <nav className="wrap europe-country-nav" aria-label="Europe tour destinations">
            <h3>Explore Europe by destination</h3>
            <ul>{europeDestinations.map(({ label, href }) => <li key={href}><a href={href}>{label} <Icon name="diagonal" size={14} /></a></li>)}</ul>
          </nav>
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
              <HomeAction href={packageHref[trip.name] || planMyTourHref({ Package: trip.name, Destination: trip.route })} aria-label={'View ' + trip.name}>
                <img src={asset(trip.image)} alt="" loading="lazy" />
                <div className="trip-information">
                  <p>{trip.area}</p><h3>{trip.name}</h3><span>{trip.duration || trip.route}</span>
                </div>
                <span className="trip-action" aria-hidden="true">
                  <span className="trip-action-label">View package</span>
                  <span className="trip-arrow"><Icon name="diagonal" size={19} /></span>
                </span>
              </HomeAction>
            </article>
          ))}</div>
        </section>

        <section id="honeymoon" className="wrap honeymoon-feature">
          <img src={asset('maldives-feature.webp')} alt="Turquoise water off the Maldives coast" loading="lazy" />
          <div data-reveal><p className="eyebrow"><span /> HONEYMOON COLLECTION</p><h2>Time <em>for two.</em></h2>
            <p>Choose a place you’d love to wake up together.</p>
            <div className="destination-picks">{honeymoonPlaces.map((name) => <HomeAction key={name} href={destinationHref(name, 'Honeymoon')} onAction={() => openQuote({ Destination: name, 'Trip type': 'Honeymoon' })}>{name}</HomeAction>)}</div>
            <a className="btn" href={honeymoonHref}>Plan our honeymoon <Icon name="arrow" size={18} /></a>
          </div>
        </section>
        <section id="services" className="travel-services"><div className="wrap">
          <h2>Travel <em>services</em></h2><p>Tell us what you’d like help arranging.</p>
          <div className="service-grid">{services.map((service) => <HomeAction key={service} href={serviceHref[service]} onAction={() => openQuote({ Service: service })}>{service} <Icon name="diagonal" size={17} /></HomeAction>)}</div>
        </div></section>

        <TravelShowcase asset={asset} Icon={Icon} onQuote={openQuote} />
        <TravelIdeas asset={asset} Icon={Icon} onQuote={openQuote} />

        <TravelTrust asset={asset} Icon={Icon} maps={maps} onQuote={openQuote} serviceCount={services.length} />
        <TravelResources Icon={Icon} onQuote={openQuote} />
      </main>
}
