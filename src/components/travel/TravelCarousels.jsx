import React, { useEffect, useRef, useState } from 'react'
import { destinations, heroSlides } from '../../data/destinations'
import { destinationHref, holidayHref } from '../../data/homeLinks'
import HomeAction from './HomeAction'
import { planMyTourHref } from '../../data/homeLandingData.js'

export function HeroSlider({ Icon, asset, ready }) {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(() => typeof matchMedia !== 'undefined' && !matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [focused, setFocused] = useState(false)
  const touchStart = useRef(null)
  const slide = heroSlides[index]

  useEffect(() => {
    if (!ready || !playing || focused) return
    const timer = window.setTimeout(() => setIndex((index + 1) % heroSlides.length), 5000)
    return () => window.clearTimeout(timer)
  }, [index, ready, playing, focused])

  function changeSlide(next) {
    setIndex((next + heroSlides.length) % heroSlides.length)
  }

  return (
    <section className="hero" aria-label="Featured holidays" aria-roledescription="carousel"
      onTouchStart={(event) => { touchStart.current = event.touches[0].clientX }}
      onTouchEnd={(event) => {
        if (touchStart.current === null) return
        const distance = event.changedTouches[0].clientX - touchStart.current
        touchStart.current = null
        if (Math.abs(distance) > 60) changeSlide(index + (distance > 0 ? -1 : 1))
      }}>
      {heroSlides.map((item, position) => (
        <picture key={item.image}>
          <source media="(max-width: 820px)" srcSet={asset(item.compactImage)} />
          <img className={position === index ? 'hero-photo active' : 'hero-photo'}
            src={asset(item.image)} alt="" fetchPriority={position === 0 ? 'high' : 'low'} />
        </picture>
      ))}
      <div className="wrap hero-content" aria-live={playing && !focused ? 'off' : 'polite'}
        onFocus={() => setFocused(true)} onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
        }}>
        <p className="eyebrow hero-eyebrow"><span /> {slide.collection}</p>
        <h1>{slide.title}<br /> <em>{slide.accent}</em></h1>
        <p className="hero-description">{slide.description}</p>
        <div className="hero-actions">
          <a className="btn hero-button" href={slide.href}>Explore Holidays <Icon name="arrow" size={19} /></a>
          <a className="btn hero-secondary" href={planMyTourHref({ Destination: slide.destination })}>Plan My Tour</a>
        </div>
      </div>
      <div className="wrap hero-location">
        <div className="hero-controls" aria-label="Slide controls">
          <button type="button" aria-label="Previous slide" onClick={() => changeSlide(index - 1)}><Icon name="left" size={17} /></button>
          <div className="slide-dots">{heroSlides.map((item, position) => (
            <button key={item.image} type="button" aria-label={'Show ' + item.destination + ' slide'} aria-current={position === index ? 'true' : undefined} onClick={() => changeSlide(position)} />
          ))}</div>
          <button type="button" aria-label="Next slide" onClick={() => changeSlide(index + 1)}><Icon name="right" size={17} /></button>
          <button type="button" aria-label={playing ? 'Pause slideshow' : 'Play slideshow'} onClick={() => setPlaying(!playing)}><Icon name={playing ? 'pause' : 'play'} size={15} /></button>
        </div>
        <span className="location-label"><Icon name="pin" size={15} /> {slide.location}</span>
      </div>
    </section>
  )
}

export function TrendingDestinations({ Icon, asset, onQuote, group, setGroup, search }) {
  const [edges, setEdges] = useState({ left: true, right: false })
  const rail = useRef(null)
  const matches = destinations[group].filter(({ name }) => !search || name.toLowerCase().includes(search.toLowerCase()))

  useEffect(() => {
    const element = rail.current
    function updateEdges() {
      setEdges({
        left: element.scrollLeft < 2,
        right: element.scrollWidth - element.clientWidth - element.scrollLeft < 2,
      })
    }
    const observer = new ResizeObserver(updateEdges)
    observer.observe(element)
    element.addEventListener('scroll', updateEdges, { passive: true })
    updateEdges()
    return () => {
      observer.disconnect()
      element.removeEventListener('scroll', updateEdges)
    }
  }, [group, search])

  function selectGroup(next) {
    if (next === group) return
    setGroup(next)
    rail.current.scrollLeft = 0
  }

  function move(direction) {
    const element = rail.current
    const first = element.firstElementChild
    if (!first) return
    const offsets = Array.from(element.children, (card) => card.offsetLeft - first.offsetLeft)
    const current = element.scrollLeft
    const limit = element.scrollWidth - element.clientWidth
    const left = direction > 0
      ? Math.min(limit, offsets.find((offset) => offset > current + 1) ?? limit)
      : offsets.findLast((offset) => offset < current - 1) ?? 0
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    element.scrollTo({ left, behavior: reduced ? 'instant' : 'smooth' })
  }

  return (
    <section className="trending" id="destinations" aria-labelledby="trending-title">
      <div className="wrap">
        <div className="trending-head" data-reveal>
          <h2 id="trending-title">Explore <em>destinations</em></h2>
          <div className="destination-tabs" role="group" aria-label="Destination region">
            {Object.keys(destinations).map((region) => (
              <button key={region} aria-pressed={group === region} onClick={() => selectGroup(region)}>{region}</button>
            ))}
          </div>
        </div>
        {search && <p role="status">{matches.length ? 'Showing destinations for ' + search : 'No catalogue matches for ' + search}</p>}
        {!matches.length && <button className="btn" onClick={() => onQuote({ Destination: search })}>Request a quote <Icon name="diagonal" size={17} /></button>}
        <div className="destination-carousel">
          <div className="destination-rail" id="destination-rail" ref={rail}>
            {matches.map(({ name, image }) => {
              const href = destinationHref(name, group)
              return (
              <article className="destination-card" key={name} data-reveal>
                <HomeAction className="destination-tile" href={href} onAction={() => onQuote({ Destination: name, ...(group === 'Honeymoon' && { 'Trip type': group }) })}>
                  {image && <img src={asset(image)} alt="" loading="lazy" decoding="async" />}
                  <span className="destination-label">{name}</span>
                  <span className="destination-quote">{href ? 'View tour packages' : 'Request a quote'} <Icon name="diagonal" size={16} /></span>
                </HomeAction>
              </article>
            ) })}
          </div>
          <button className="rail-arrow rail-prev" type="button" disabled={edges.left} aria-label="Previous destinations" aria-controls="destination-rail" onClick={() => move(-1)}><Icon name="left" size={20} /></button>
          <button className="rail-arrow rail-next" type="button" disabled={edges.right} aria-label="More destinations" aria-controls="destination-rail" onClick={() => move(1)}><Icon name="right" size={20} /></button>
        </div>
        <div className="trending-footer">
          <a className="btn" href={holidayHref[group]}>Explore packages <Icon name="diagonal" size={17} /></a>
        </div>
      </div>
    </section>
  )
}
