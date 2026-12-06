import React from 'react'
import content from '../../../data/catalog/about-us/content.js'
import styles from './PageAboutUs.module.css'

const services = [
  ['International tours', '/international-tour-packages/'],
  ['Domestic tours', '/indian-tour-packages/'],
  ['Customized holidays', '/customize-tours/'],
  ['Cruises', '/cruise/'],
  ['Tourist visa assistance', '/tourist-visa-consultants-agents/'],
  ['Travel insurance', '/travel-insurance/'],
]
const highlights = [['2014', 'Established'], ['12+ years', 'Travel experience'], ['60+', 'Team members'], ['Across India', 'Service coverage']]
const businessProfile = 'https://share.google/tZm3FCVHcJsOxjZOs'
const photoSource = 'https://commons.wikimedia.org/wiki/File:Bada_Gumbad_Lodi_Garden_Delhi.jpg'

function Copy({ blocks }) {
  return blocks.map(({ level, text }, index) => {
    if (level) {
      const Heading = 'h' + level
      return <Heading key={index}>{text}</Heading>
    }
    if (/^(Read genuine ProBesten Tours customer reviews on Google|View our Google Business Profile)$/.test(text)) {
      return <p key={index}><a href={businessProfile}>{text}</a></p>
    }
    if (text.startsWith('Contact:')) return <p key={index}><a href="tel:+917011516551">{text.slice(9)}</a></p>
    if (text.startsWith('Email:')) return <p key={index}><a href="mailto:info@probestentours.com">{text.slice(7)}</a></p>
    if (text.startsWith('Website:')) return <p key={index}><a href="/">{text.slice(9)}</a></p>
    return <p key={index}>{text}</p>
  })
}

export default function PageAboutUs({ onQuote }) {
  return <main id="main" className={styles.page}>
    <section className={styles.hero}>
      <div className="wrap">
        <nav className={styles.breadcrumb} aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">›</span> <span aria-current="page">About Us</span></nav>
        <div className={styles.heroGrid}>
          <div>
            <p className={styles.eyebrow}>{content.tagline}</p>
            <h1>{content.heading}</h1>
            <p className={styles.lead}>{content.introduction[1]}</p>
            <div className={styles.actions}>
              <button className="btn" type="button" onClick={() => onQuote()}>{content.cta.action} <span aria-hidden="true">→</span></button>
              <a href="/contact-us/">Contact our team</a>
            </div>
          </div>
          <img className={styles.heroPhoto} src="/images/about/lodi-gardens.jpg" width="1920" height="1080" fetchPriority="high" alt="Bara Gumbad and the surrounding gardens at Lodi Gardens in New Delhi" />
        </div>
        <dl className={styles.highlights}>{highlights.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </div>
    </section>

    <div className={`wrap ${styles.layout}`}>
      <nav className={styles.contents} aria-label="On this page">
        <a href="#who-we-are">Who we are</a><a href="#our-story">Our story</a><a href="#travel-services">Travel services</a>
        <a href="#our-team">Our team</a><a href="#visit-us">Delhi office</a><a href="#about-faq">FAQs</a>
      </nav>
      <div className={styles.copy}>
        {content.sections.map(({ id, title, blocks }) => <section id={id} key={id}>
          <h2>{title}</h2>
          {id === 'who-we-are' && [0, 2, 3].map(index => <p key={index}>{content.introduction[index]}</p>)}
          {id === 'travel-services' && <ul className={styles.serviceLinks}>{services.map(([label, href]) => <li key={href}><a href={href}>{label} <span aria-hidden="true">↗</span></a></li>)}</ul>}
          <Copy blocks={blocks} />
        </section>)}
        <section>
          <h2>ProBesten Tours at a glance</h2>
          <dl className={styles.facts}>{content.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        </section>
        <section id="about-faq">
          <h2>Frequently asked questions</h2>
          {content.faq.map(({ question, answer }) => <details className={styles.faq} key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        </section>
        <section className={styles.cta}>
          <h2>{content.cta.title}</h2><p>{content.cta.description}</p>
          <button className="btn" type="button" onClick={() => onQuote()}>{content.cta.action} <span aria-hidden="true">→</span></button>
        </section>
        <details className={styles.credits}><summary>Photo credits</summary><p><a href={photoSource}>Bada Gumbad Lodi Garden Delhi</a> by Indranigart, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Display cropped.</p></details>
      </div>
    </div>
  </main>
}
