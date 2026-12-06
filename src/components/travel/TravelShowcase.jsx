import React, { useState } from 'react'
import { destinationHref, serviceHref } from '../../data/homeLinks'
import HomeAction from './HomeAction'

export const moneyTopics = [
  ['Travel cash', 'Check which currency your destination uses and confirm the final cash rate and fees with your provider.', 'money-notes.webp'],
  ['Travel cards', 'Compare supported currencies, ATM fees and replacement options before choosing a card.', 'money-card.webp'],
  ['Card reloads', 'Check your card issuer’s reload process and processing times before you leave.', 'money-reload.webp'],
  ['Overseas payments', 'Ask your bank or payment provider about fees, delivery times and documents for your transfer.', 'money-transfer.webp'],
  ['Leftover currency', 'Ask an exchange provider which notes they accept and what rate applies when you return.', 'money-leftover.webp'],
]

const offers = {
  Holidays: [
    ['Europe', 'Two bases, one week', 'Spend three nights each in Paris and Lucerne on the 7-day Europe Highlights route.', 'lucerne-chapel.webp', { Destination: 'Europe', Package: 'Europe Highlights' }],
    ['Bali', 'A Bali honeymoon', 'Build your trip around a quieter stay, temple visits and time by the coast.', 'bali-rice.webp', { Destination: 'Bali', 'Trip type': 'Honeymoon' }],
    ['Andaman & Nicobar', 'An island escape', 'Share your travel dates and the island experiences you want to build into the itinerary.', 'andaman-offer.webp', { Destination: 'Andaman & Nicobar' }],
  ],
  Flights: [
    ['Europe', 'Flights for your Europe route', 'Share your departure city and preferred dates to request flight options for your itinerary.', 'airport-luggage.webp', { Destination: 'Europe', Service: 'Flights' }],
    ['Dubai', 'Fly to Dubai', 'Tell us your departure city and dates so we can include flights in your Dubai quote.', 'dubai-sunset.webp', { Destination: 'Dubai', Service: 'Flights' }],
  ],
  'Travel services': [
    ['Hotels', 'A stay that suits your plans', 'Tell us your destination, preferred area and room requirements.', 'hotel-stay.webp', { Service: 'Hotels' }],
    ['Sightseeing', 'Make time for your must-sees', 'Share the places you want to visit and the pace you prefer.', 'safari-sights.webp', { Service: 'Sightseeing' }],
  ],
}

const spotlights = [
  ['Switzerland', 'Lakeside days in Lucerne', 'Use Lucerne as a base for lake walks and an excursion into the Alps.', 'spotlight-switzerland.webp'],
  ['Bali', 'Temples and time on the coast', 'Ask for a Bali itinerary with room for temple visits, beach days and unhurried mornings.', 'spotlight-bali.webp'],
  ['Andaman & Nicobar', 'Days by the water', 'Tell us which island experiences you want to include in your Andaman holiday.', 'spotlight-andaman.webp'],
]

export default function TravelShowcase({ asset, Icon, onQuote }) {
  const [topic, setTopic] = useState(0)
  const [offerGroup, setOfferGroup] = useState('Holidays')
  const [slide, setSlide] = useState(0)
  const [place, headline, description, photo] = spotlights[slide]

  function move(direction) {
    setSlide((current) => (current + direction + spotlights.length) % spotlights.length)
  }

  return <>
    <section className="travel-money" id="travel-money" aria-labelledby="money-title">
      <div className="wrap">
        <div data-reveal><p className="eyebrow"><span /> BEFORE YOU DEPART</p><h2 id="money-title">Travel <em>money</em></h2></div>
        <div className="money-topics" role="group" aria-label="Travel money topics">
          {moneyTopics.map(([label, , image], index) => (
            <button type="button" key={label} aria-pressed={topic === index} aria-controls="money-advice" onClick={() => setTopic(index)}>
              <img src={asset(image)} alt="" loading="lazy" /><span>{label}<Icon name="diagonal" size={16} /></span>
            </button>
          ))}
        </div>
        <div className="money-advice" id="money-advice">
          <div aria-live="polite"><strong>{moneyTopics[topic][0]}</strong><p>{moneyTopics[topic][1]}</p></div>
          <a className="btn" href="https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html" rel="noreferrer">ECB reference rates <Icon name="diagonal" size={17} /></a>
        </div>
      </div>
    </section>

    <section id="offers" className="wrap travel-offers" aria-labelledby="offers-title">
      <div className="showcase-heading" data-reveal>
        <div><h2 id="offers-title">Featured <em>offers</em></h2><p>Explore trip ideas and request a quote for your dates.</p></div>
        <div className="destination-tabs" role="group" aria-label="Offer categories">
          {Object.keys(offers).map((group) => <button key={group} type="button" aria-pressed={offerGroup === group} onClick={() => setOfferGroup(group)}>{group}</button>)}
        </div>
      </div>
      <div className="offer-grid">
        {offers[offerGroup].map(([label, title, summary, image, fields]) => (
          <article className="offer-card" key={title}>
            <HomeAction href={destinationHref(fields.Destination, fields['Trip type']) || serviceHref[fields.Service]} onAction={() => onQuote(fields)}>
              <div className="offer-photo"><img src={asset(image)} alt="" loading="lazy" /></div>
              <div className="offer-copy"><p className="eyebrow">{label}</p><h3>{title}</h3><p>{summary}</p>
                <span>{destinationHref(fields.Destination, fields['Trip type']) || serviceHref[fields.Service] ? 'View details' : 'Request a quote'} <Icon name="diagonal" size={16} /></span></div>
            </HomeAction>
          </article>
        ))}
      </div>
    </section>

    <section id="spotlights" className="travel-spotlight" aria-labelledby="spotlight-title">
      <div className="wrap">
        <div data-reveal><p className="eyebrow"><span /> THE PRO BESTEN EDIT</p><h2 id="spotlight-title">Destination <em>spotlight</em></h2></div>
        <div className="spotlight-content" aria-roledescription="carousel" aria-label="Destination spotlights"
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1) }
            if (event.key === 'ArrowRight') { event.preventDefault(); move(1) }
          }}>
          <img key={photo} className="spotlight-photo" src={asset(photo)} alt="" loading="lazy" />
          <div className="spotlight-copy" aria-live="polite">
            <p className="eyebrow">{place}</p><h3>{headline}</h3><p>{description}</p>
            <HomeAction className="btn" href={destinationHref(place)} onAction={() => onQuote({ Destination: place })}>Plan this trip <Icon name="diagonal" size={17} /></HomeAction>
          </div>
          <div className="spotlight-controls">
            <button type="button" onClick={() => move(-1)} aria-label="Previous spotlight"><Icon name="left" size={19} /></button>
            <span aria-hidden="true">{slide + 1} / {spotlights.length}</span>
            <button type="button" onClick={() => move(1)} aria-label="Next spotlight"><Icon name="right" size={19} /></button>
          </div>
        </div>
      </div>
    </section>
  </>
}
