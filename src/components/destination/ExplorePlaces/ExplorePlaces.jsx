import React from 'react'

import styles from './ExplorePlaces.module.css'

export default function ExplorePlaces({ id, title, intro, places, onSelect }) {
  if (!places.length) return null
  return <section id={id} className={styles.section} aria-label={title}>
    <header className={styles.heading}><h2>{title}</h2>{intro && <p>{intro}</p>}</header>
    <div className={styles.grid}>{places.map(place => {
      const image = place.image
      return <article key={place.href || place.name} className={styles.card} data-photo-card="">
        {image && <img src={image.src} alt={image.alt} width={image.width || 640} height={image.height || 360} loading="lazy" decoding="async" />}
        <div className={styles.body}>
          <h3>{place.name}</h3>
          {image?.relatedCaption && <small className={styles.photoCaption}>Related photo: {image.relatedCaption}</small>}
          {place.description && <p>{place.description}</p>}
          {place.href ? <a className={styles.action} href={place.href}>Explore {place.name} <span aria-hidden="true">→</span></a>
            : <button className={styles.action} onClick={() => onSelect(place.name)}>Include in my trip <span aria-hidden="true">→</span></button>}
        </div>
      </article>
    })}</div>
  </section>
}
