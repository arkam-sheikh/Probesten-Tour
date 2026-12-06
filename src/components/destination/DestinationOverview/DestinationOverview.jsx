import React from 'react'
import styles from './DestinationOverview.module.css'

export default function DestinationOverview({ title, guide }) {
  return <section className={styles.overview}>
    <div>
      <h2>Planning your time in {title}</h2>
      <p>{guide.overview}</p>
      <h3>When to go</h3>
      <p>{guide.timing}</p>
      {guide.entry && <><h3>Entry requirements</h3><p>Check the official guidance for your passport and itinerary before making non-refundable bookings.</p><p><a href={guide.entry[1]}>{guide.entry[0]}</a></p></>}
      {guide.reference && <a href={guide.reference[1]}>{guide.reference[0]} visitor guide</a>}
    </div>
    <div className={styles.gallery}>{guide.images.map(([file,alt]) =>
      <img key={file} src={file.startsWith('/') ? file : '/travel/' + file} alt={alt} width="500" height="340" loading="lazy" />)}</div>
  </section>
}
