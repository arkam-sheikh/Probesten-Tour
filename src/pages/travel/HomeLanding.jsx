
import React, { useEffect, useState } from 'react'
import { bestAsset } from '../../data/imageQuality'
import { planMyTourHref, quoteKeys } from '../../data/homeLandingData.js'
import { serviceHref } from '../../data/homeLinks.js'
import { faq } from '../../components/travel/TravelResources'
import { publishedReviews } from '../../components/travel/TravelTrust'
import { moneyTopics } from '../../components/travel/TravelShowcase'

function Enquiry({ whatsapp, Icon }) {
  const [prefill, setPrefill] = useState({})
  const [review, setReview] = useState('')
  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    setPrefill(Object.fromEntries(Object.entries(quoteKeys).map(([label, key]) => [label, (q.get(key) || '').slice(0, 250)])))
  }, [])
  function prepare(event) {
    event.preventDefault()
    const details = [...new FormData(event.currentTarget)].map(([key, value]) => [key, value.trim()]).filter(([, value]) => value)
    setReview(["Hi Pro Besten Tours! I'd like a holiday quote.", ...details.map(([key, value]) => key + ': ' + value)].join('\n'))
  }
  return <div className="home-landing-form">
    {review && <div role="status" className="quote-review">
      <h2>Review your enquiry</h2><pre>{review}</pre>
      <button type="button" className="text-button" onClick={() => setReview('')}>Edit details</button>
      <a className="btn" href={whatsapp + '?text=' + encodeURIComponent(review)}>Continue to WhatsApp <Icon name="diagonal" size={17} /></a>
    </div>}
    <form className="quote-form" key={JSON.stringify(prefill)} onSubmit={prepare} hidden={Boolean(review)}>
      {['Service', 'Trip type', 'Package'].map(label => prefill[label] ? <input type="hidden" key={label} name={label} value={prefill[label]} /> : null)}
      <label>Full name<input name="Name" autoComplete="name" required maxLength={100} /></label>
      <label>Email<input name="Email" type="email" autoComplete="email" maxLength={160} /></label>
      <label>Phone with country code<input name="Phone" type="tel" autoComplete="tel" maxLength={25} /></label>
      <label>Destination<input name="Destination" required={!prefill.Service} defaultValue={prefill.Destination} maxLength={100} /></label>
      <label>Departure city<input name="Departure city" required={!prefill.Service} maxLength={100} /></label>
      <label>Travel month<input name="Travel month" defaultValue={prefill['Travel month']} maxLength={50} /></label>
      <label>Travellers<input name="Travellers" defaultValue={prefill.Travellers} maxLength={80} /></label>
      <label>Budget per person (INR)<input name="Budget per person (INR)" type="number" min="1" max="99999999" /></label>
      <label className="full">Trip preferences<input name="Trip preferences" defaultValue={prefill['Trip preferences']} maxLength={250} /></label>
      <button className="btn full" type="submit">Review enquiry <Icon name="arrow" size={16} /></button>
    </form>
  </div>
}

function Updates({ whatsapp, Icon }) {
  const [email, setEmail] = useState('')
  const [ready, setReady] = useState(false)
  return <div className="home-landing-form">
    <form className="quote-form" onSubmit={event => { event.preventDefault(); setReady(true) }}>
      <label className="full">Email address<input value={email} onChange={event => {setEmail(event.target.value);setReady(false)}} required type="email" autoComplete="email" maxLength={160} /></label>
      <button className="btn full" type="submit">Review request</button>
    </form>
    {ready && <a className="btn" href={whatsapp + '?text=' + encodeURIComponent('Hi Pro Besten Tours! I would like travel updates by email. My email address is ' + email.trim() + '.')}>Continue to WhatsApp <Icon name="diagonal" size={17} /></a>}
  </div>
}

export default function HomeLanding({ page, whatsapp, maps, Icon }) {
  const isDestination = page.kind === 'destination'
  const title = isDestination ? page.label + ' tour packages' : page.label
  const quote = planMyTourHref(isDestination ? { Destination: page.label } : { Service: page.label })
  return <main id="main" className="wrap travel-section home-landing">
    <nav aria-label="Breadcrumb"><a href="/">Home</a> / <span aria-current="page">{page.label}</span></nav>
    <div className="home-landing-intro">
      <div>
        <p className="eyebrow">{isDestination ? 'India holidays' : 'Pro Besten Tours'}</p>
        <h1>{title}</h1><p>{page.description}</p>
        {page.points && <><h2>What you can plan</h2><ul>{page.points.map(point => <li key={point}>{point}</li>)}</ul>
          <a className="btn" href={quote}>Request a quote <Icon name="diagonal" size={16} /></a>
        </>}
      </div>
      {page.image && <img src={bestAsset('/travel/' + page.image)} alt={isDestination ? page.label + ' travel landscape' : ''} width="720" height="420" fetchPriority="high" />}
    </div>
    {page.kind === 'enquiry' && <Enquiry whatsapp={whatsapp} Icon={Icon} />}
    {page.kind === 'updates' && <Updates whatsapp={whatsapp} Icon={Icon} />}
    {page.kind === 'services' && <nav aria-label="Travel services" className="service-grid">{Object.entries(serviceHref).map(([service,href]) => <a key={href} href={href}>{service} <Icon name="diagonal" size={16} /></a>)}</nav>}
    {page.kind === 'faq' && <div className="faq-list">{faq.map(([q,a],i) => <details key={q} open={i===0}><summary>{q}<Icon name="chevron" size={17} /></summary><p>{a}</p></details>)}</div>}
    {page.kind === 'money' && <section>{moneyTopics.map(([label, text]) => <article key={label}><h2>{label}</h2><p>{text}</p></article>)}<a className="btn" href="https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html">ECB reference rates <Icon name="diagonal" size={17} /></a></section>}
    {page.kind === 'reviews' && <section>{publishedReviews.map(review => <article key={review.name}><h2>{review.name}</h2><p>{review.trip}</p><p>{review.text}</p></article>)}<a className="btn" href={maps}>Read or post a public review on Google <Icon name="diagonal" size={17} /></a></section>}
  </main>
}
