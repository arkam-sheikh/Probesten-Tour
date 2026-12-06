import React from 'react'
import layout from '../about-us/PageAboutUs.module.css'
import styles from './ContactUs.module.css'

const contact = [
  { name: 'Call our office', value: '+91 70115 16551', href: 'tel:+917011516551' },
  { name: 'Message on WhatsApp', value: '+91 70115 16551', href: 'https://wa.me/917011516551' },
  { name: 'Email our team', value: 'info@probestentours.com', href: 'mailto:info@probestentours.com' },
]
const maps = 'https://www.google.com/maps/search/?api=1&query=ProBesten+Tours+Plot+72+Sector+23+Rohini+New+Delhi'
const imageSource = 'https://commons.wikimedia.org/wiki/File:IndiaGate,_delhi.jpg'

export default function ContactUs({ onQuote }) {
  return <main id="main" className={layout.page}>
    <section className={layout.hero}>
      <div className="wrap">
        <nav className={layout.breadcrumb} aria-label="Breadcrumb">
          <a href="/">Home</a><span aria-hidden="true">›</span><span aria-current="page">Contact Us</span>
        </nav>
        <div className={layout.heroGrid}>
          <div>
            <p className={layout.eyebrow}>Rohini, New Delhi</p>
            <h1>Contact ProBesten Tours</h1>
            <p className={layout.lead}>Speak to our travel team about international or domestic holidays, tailor-made itineraries, cruises, tourist visa assistance or travel insurance.</p>
            <div className={layout.actions}>
              <button className="btn" type="button" onClick={() => onQuote()}>Plan my trip <span aria-hidden="true">→</span></button>
              <a href={maps}>Get directions</a>
            </div>
          </div>
          <img className={layout.heroPhoto} src="/images/contact/india-gate.jpg" width="1280" height="720" fetchPriority="high" alt="India Gate in New Delhi" />
        </div>
      </div>
    </section>
    <div className={`wrap ${styles.body}`}>
      <section aria-labelledby="contact-options">
        <h2 id="contact-options">Speak with our travel team</h2>
        <ul className={styles.cards}>
          {contact.map(({ name, value, href }) => <li key={href}><a href={href}>
            <span>{name} <span aria-hidden="true">↗</span></span><strong>{value}</strong>
          </a></li>)}
        </ul>
      </section>
      <section className={styles.office}>
        <div>
          <h2>Visit our Rohini office</h2>
          <address><strong>ProBesten Tours Pvt. Ltd.</strong><br />
            Plot No. 72, 3rd Floor, Pocket 4 &amp; 5<br />
            Opposite Maxfort School, Sector 23, Rohini<br />
            New Delhi, Delhi 110085, India
          </address>
          <a className="btn" href={maps}>Open in Google Maps</a>
        </div>
        <div>
          <h2>Get help with a booking</h2>
          <p>For a new trip, share your destination, dates and number of travellers. For an existing trip, include your quotation or booking reference.</p>
          <a className={styles.profile} href="https://share.google/tZm3FCVHcJsOxjZOs">View our Google Business Profile</a>
        </div>
      </section>
      <details className={layout.credits}><summary>Photo credits</summary><p><a href={imageSource}>IndiaGate, delhi</a> by HussainNellikkal, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Resized and cropped in the display.</p></details>
    </div>
  </main>
}
