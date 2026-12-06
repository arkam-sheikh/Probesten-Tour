import React from 'react'
import styles from './QuickEnquiry.module.css'

export default function QuickEnquiry({ destination, places = [], onQuote }) {
  function proceed(event) {
    event.preventDefault()
    const fields = Object.fromEntries(new FormData(event.currentTarget))
    const { Place, Duration, ...details } = fields
    const preferences = [Place, Duration].filter(Boolean).join(' · ')
    onQuote({ Destination: destination, ...details, 'Trip preferences': preferences })
  }
  return <form className={styles.form} onSubmit={proceed}>
    <div><h2>Let’s plan your {destination} trip</h2><p>Start with a few details.</p></div>
    <label>Where to visit<select name="Place"><option value="">Help me choose</option>{places.map(place => <option key={place}>{place}</option>)}</select></label>
    <label>Travel month<input name="Travel month" type="month" /></label>
    <label>Travellers<input name="Travellers" type="number" min="1" max="100" defaultValue="2" required /></label>
    <label>Trip length<select name="Duration"><option value="">Flexible</option><option>Up to 5 days</option><option>6–9 days</option><option>10–14 days</option><option>15 days or more</option></select></label>
    <button className="btn">See my travel options <span aria-hidden="true">→</span></button>
  </form>
}
