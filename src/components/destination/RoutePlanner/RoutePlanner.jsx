import React, { useState } from 'react'
import styles from './RoutePlanner.module.css'

export default function RoutePlanner({ content, onQuote }) {
  const [pace, setPace] = useState('Highlights')
  const stops = pace === 'At leisure' ? content.stops.slice(0, 2) : content.stops
  const request = () => onQuote({ Destination: content.title, Package: stops.join(' · ') })
  return <section id="sample-itinerary" className={styles.planner} aria-label="Itinerary planner">
    <div>
      <h2>Suggested {content.title} itinerary</h2>
      <p>Choose the stops you would like to include. Your quotation will confirm the route, travel times and overnight stays.</p>
      <div className={styles.filters} aria-label="Itinerary pace">
        {['Highlights', 'At leisure'].map(option => <button type="button" key={option} aria-pressed={pace === option} onClick={() => setPace(option)}>{option}</button>)}
      </div>
      <ol className={styles.stops}>{stops.map(stop => <li key={stop}>{stop}</li>)}</ol>
      <button className="btn" onClick={request}>Request this itinerary</button>
    </div>
    <aside>
      <h2>Before you book</h2>
      <details open><summary>Which stops can I combine?</summary><p>Start with {content.stops[0]} and {content.stops[1] || content.title}. Share your arrival city and dates so the team can check connections.</p></details>
      <details><summary>What will my quote include?</summary><p>Your written quotation lists accommodation, transfers, activities and exclusions. Ask for entry fees and optional excursions to be itemised.</p><a href="/terms-and-conditions/#travel-services">Package terms</a></details>
    </aside>
  </section>
}
