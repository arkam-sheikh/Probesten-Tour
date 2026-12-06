import React, { useState } from 'react'
import { destinations, services } from '../../data/destinations'

const faq = [
  ['What trips does Pro Besten Tours arrange?', 'We plan international and India holidays, honeymoons, private trips and group tours. You can also enquire about flights, hotels, cruises, sightseeing, car rental, rail and bus travel, travel insurance or visa assistance.'],
  ['Can I customise a holiday package?', 'Yes. Tell us where you want to go, how long you have and what pace works for you. You can also share your preferred hotels, sightseeing and meal requirements.'],
  ['How do I request a quote?', 'Choose Plan My Tour and enter your destination, departure city, travel dates and group size. Review the enquiry and continue to WhatsApp to send it to our team.'],
  ['Can I choose between group and private Europe tours?', 'Yes. Ask about scheduled group departures or a private itinerary. The sample Europe trips on this home page run for 7, 10 or 15 days.'],
  ['How can I contact you about a booking or refund?', 'Call or message our Rohini team with your booking reference. Check the Booking & Refunds page and the terms that apply to your booking.'],
]

const instagram = 'https://www.instagram.com/probestentours/'
const links = [
  ['Company', [['About us', '/about-us/'], ['Contact us', '/contact-us/'], ['Travel blog', '/travel-blogs/']]],
  ['Destinations', [['Dubai', '/international-tour-packages/dubai-tour-packages/'], ['Switzerland', '/international-tour-packages/switzerland-tour-packages/'], ['Rajasthan', '/indian-tour-packages/rajasthan-tour-packages/'], ['Kerala', '/indian-tour-packages/kerala-tour-packages/']]],
  ['Plan a trip', [['Explore holidays', '/#destinations'], ['Europe itineraries', '/#europe'], ['Honeymoons', '/#honeymoon'], ['Travel services', '/#services'], ['Featured offers', '/#offers'], ['India tours from the UK', '/uk-ppc/']]],
  ['Help and policies', [['FAQs', '/#faq'], ['Traveller reviews', '/#testimonials'], ['Privacy policy', '/privacy-policy/'], ['Terms and conditions', '/terms-and-conditions/'], ['Booking & refunds', '/terms-and-conditions/#cancellations-and-refunds']]],
]

export function TravelResources({ Icon, onQuote }) {
  const categories = Object.keys(destinations).concat('Travel services')
  const [category, setCategory] = useState(categories[0])
  const entries = category === 'Travel services'
    ? services.map((label) => ({ label, fields: { Service: label } }))
    : destinations[category].map(({ name }) => ({
      label: name, fields: { Destination: name, ...(category === 'Honeymoon' && { 'Trip type': category }) },
    }))

  return <>
    <section className="wrap travel-faq" id="faq" aria-labelledby="faq-heading">
      <h2 id="faq-heading" data-reveal>Frequently asked <em>questions</em></h2>
      <div className="faq-list">{faq.map(([question, answer], index) => (
        <details key={question} name="travel-faq" open={index === 0}>
          <summary>{question}<Icon name="chevron" size={19} /></summary><p>{answer}</p>
        </details>
      ))}</div>
    </section>

    <section className="travel-directory" id="travel-directory" aria-labelledby="directory-heading"><div className="wrap">
      <div data-reveal><h2 id="directory-heading">Tours and travel <em>from India</em></h2>
        <p>Pro Besten Tours plans international and domestic holidays from Rohini, New Delhi. Browse by destination or tell us what you need for your next trip.</p>
        <details><summary>More about Pro Besten Tours</summary><p>Choose a scheduled group departure or ask for a private itinerary around your dates, hotel preferences and interests. Our team also handles enquiries for the individual services that go into a trip.</p><a href="/about-us/">Visit our About page <Icon name="diagonal" size={15} /></a></details>
      </div>
      <div className="travel-directory-layout">
        <div className="travel-directory-nav" role="group" aria-label="Explore trip categories">{categories.map((item) =>
          <button key={item} type="button" aria-pressed={category === item} aria-controls="directory-results" onClick={() => setCategory(item)}>{item}</button>
        )}</div>
        <div className="travel-directory-results" id="directory-results" aria-label={category}>{entries.map(({ label, fields }) =>
          <button key={label} type="button" onClick={() => onQuote(fields)}>{label}<Icon name="diagonal" size={14} /></button>
        )}</div>
      </div>
    </div></section>
  </>
}

export function TravelFooter({ asset, Icon, maps, whatsapp, onQuote, showImageSources }) {
  function requestUpdates(event) {
    event.preventDefault()
    const email = new FormData(event.currentTarget).get('Email').trim()
    if (!email) return
    const message = 'Hi Pro Besten Tours! I would like to receive travel updates by email. My email address is ' + email + '.'
    window.open(whatsapp + '?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer')
  }

  return <footer className="travel-footer">
    <div className="wrap">
      <section className="footer-updates" aria-labelledby="updates-heading">
        <div>
          <h2 id="updates-heading">Travel <em>updates</em></h2>
          <p>Request destination ideas and updates from our team on WhatsApp.</p>
        </div>
        <form onSubmit={requestUpdates}>
          <label htmlFor="updates-email">Email address</label>
          <div><input id="updates-email" name="Email" type="email" placeholder="you@example.com" maxLength={254} required /><button className="btn" type="submit">Request updates <Icon name="arrow" size={17} /></button></div>
        </form>
      </section>
      <div className="travel-footer-grid">
        <div className="travel-footer-brand">
          <a className="brand" href="/"><img src={asset('brand.webp')} alt="Pro Besten Tours" width="85" height="64" /></a>
          <p><strong>Pro Besten Tours Pvt. Ltd.</strong></p>
          <address><a href={maps}>Sector 23/24, Rohini, New Delhi</a><a href="tel:+917011516551">+91 70115 16551</a></address>
          <div className="footer-social"><a href={whatsapp}>WhatsApp</a><a href={instagram}>Instagram</a></div>
        </div>
        {links.map(([title, items]) => <nav key={title} aria-label={title}><h3>{title}</h3><ul>{items.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul></nav>)}
      </div>
      <div className="footer-end">
        <span>© {new Date().getFullYear()} Pro Besten Tours Pvt. Ltd.</span>
        <span>Designed by <strong>Maventratech</strong></span>
        {showImageSources && <a href="/image-sources/">Image Sources</a>}
        <button className="btn" type="button" onClick={() => onQuote()}>Plan My Tour <Icon name="diagonal" size={16} /></button>
        <a href="#top">Back to top</a>
      </div>
    </div>
  </footer>
}
