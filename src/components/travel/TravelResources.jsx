import React, { useState } from 'react'
import { destinations, services } from '../../data/destinations'
import { destinationHref, serviceHref } from '../../data/homeLinks'
import HomeAction from './HomeAction'
import { InstagramMark, WhatsAppMark } from './TravelChat'
import { planMyTourHref } from '../../data/homeLandingData.js'

export const faq = [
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
  ['Plan a trip', [['Explore holidays', '/international-tour-packages/'], ['Europe itineraries', '/international-tour-packages/europe-tour-packages/'], ['Honeymoons', '/international-holidays/international-honeymoon-tour-packages/'], ['Travel services', '/travel-services/'], ['Featured offers', '/international-holidays/last-minute-deals-and-offers/'], ['India tours from the UK', '/uk-ppc/']]],
  ['Help and policies', [['FAQs', '/faqs/'], ['Traveller reviews', '/traveller-reviews/'], ['Privacy policy', '/privacy-policy/'], ['Terms and conditions', '/terms-and-conditions/'], ['Booking & refunds', '/terms-and-conditions/#cancellations-and-refunds']]],
]

export function TravelResources({ Icon, onQuote }) {
  const categories = Object.keys(destinations).concat('Travel services')
  const [category, setCategory] = useState(categories[0])
  const entries = category === 'Travel services'
    ? services.map((label) => ({ label, href: serviceHref[label], fields: { Service: label } }))
    : destinations[category].map(({ name }) => ({
      label: name, href: destinationHref(name, category), fields: { Destination: name, ...(category === 'Honeymoon' && { 'Trip type': category }) },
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
        <div className="travel-directory-results" id="directory-results" aria-label={category}>{entries.map(({ label, fields, href }) =>
          <HomeAction key={label} href={href} onAction={() => onQuote(fields)}>{label}<Icon name="diagonal" size={14} /></HomeAction>
        )}</div>
      </div>
    </div></section>
  </>
}

export function TravelFooter({ asset, Icon, maps, whatsapp, showImageSources }) {
  return <footer className="travel-footer">
    <div className="wrap">
      <section className="footer-updates" aria-labelledby="updates-heading">
        <div>
          <h2 id="updates-heading">Travel <em>updates</em></h2>
          <p>Request destination ideas and updates from our team on WhatsApp.</p>
        </div>
        <a className="btn" href="/travel-updates/">Request updates <Icon name="arrow" size={17} /></a>
      </section>
      <div className="travel-footer-grid">
        <div className="travel-footer-brand">
          <a className="brand" href="/"><img src={asset('brand.webp')} alt="Pro Besten Tours" width="85" height="64" /></a>
          <p><strong>Pro Besten Tours Pvt. Ltd.</strong></p>
          <address><a href={maps}>Sector 23/24, Rohini, New Delhi</a><a href="tel:+917011516551">+91 70115 16551</a></address>
          <p className="footer-social-label">Follow &amp; chat</p>
          <nav className="footer-social" aria-label="Social and chat">
            <a href={whatsapp}><WhatsAppMark size={17} />WhatsApp</a>
            <a href={instagram}><InstagramMark />Instagram</a>
          </nav>
        </div>
        {links.map(([title, items]) => <nav key={title} aria-label={title}><h3>{title}</h3><ul>{items.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul></nav>)}
      </div>
      <div className="footer-end">
        <span>© {new Date().getFullYear()} Pro Besten Tours Pvt. Ltd.</span>
        <span>Designed by <strong>Maventratech</strong></span>
        {showImageSources && <a href="/image-sources/">Image Sources</a>}
        <a className="btn" href={planMyTourHref()}>Plan My Tour <Icon name="diagonal" size={16} /></a>
        <a href="#top">Back to top</a>
      </div>
    </div>
  </footer>
}
