import React from 'react'
import './policy-page.css'

export default function PolicyPage({ title, intro, sections, quickLinks }) {
  return (
    <main id="main" className="policy-page">
      <header className="policy-intro">
        <div className="wrap">
          <h1>{title}</h1>
          <p className="policy-company">ProBesten Tours Private Limited</p>
          {intro && <p className="policy-summary">{intro}</p>}
          {quickLinks && <nav className="destination-page-links" aria-label="Booking topics">
            {quickLinks.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>}
        </div>
      </header>
      <div className="policy-layout wrap">
        <nav className="policy-contents" aria-labelledby="policy-contents-title">
          <p id="policy-contents-title">On this page</p>
          <ol>
            {sections.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}
          </ol>
        </nav>
        <article className="policy-copy">
          {sections.map(({ id, title, content }, index) => (
            <section key={id} id={id} aria-labelledby={`${id}-heading`}>
              <h2 id={`${id}-heading`}>{index + 1}. {title}</h2>
              {content}
            </section>
          ))}
        </article>
      </div>
    </main>
  )
}
