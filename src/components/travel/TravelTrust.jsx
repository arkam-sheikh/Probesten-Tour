import React, { useEffect, useRef, useState } from 'react'

const publishedReviews = [
  { name: 'Vishal Mahajan', trip: 'Europe holiday', text: 'Vishal travelled to Paris, Switzerland, Brussels and Amsterdam. He appreciated the team’s visa assistance and how easy it was to reach them throughout the trip. The holiday went smoothly, and he said he would book with the team again.' },
  { name: 'Manish Juneja', trip: 'First international trip', text: 'Manish described his first international trip as smooth and fun. He especially appreciated the planning and how well the arrangements came together once he was travelling.' },
  { name: 'Raunak Satpathy', trip: 'Trip planning', text: 'Raunak appreciated the team’s responsiveness, attention to detail and willingness to accommodate his requests. He also mentioned that Manoj checked in during the trip and shared suggestions along the way.' },
]
const reasons = [
  ['compass', 'Destination expertise', 'Talk through routes and practical details with the team in Rohini.'],
  ['people', 'Private and group trips', 'Join a scheduled departure or choose the route and pace for your group.'],
  ['globe', 'Local guides', 'Ask about a private guide for the places you want to explore.'],
  ['luggage', 'Meals and stays', 'Tell us about your room preferences and Indian, vegetarian or Jain meal needs.'],
  ['chat', 'Support on the road', 'Reach the team on WhatsApp while you travel.'],
]
const moments = [
  ['venice-moment.webp', '/international-tour-packages/italy-tour-packages/#places-to-visit', 'Canal-side days in Venice'],
  ['jaipur-moment.webp', '/indian-tour-packages/rajasthan-tour-packages/', 'Exploring Rajasthan'],
  ['seychelles-moment.webp', '/international-tour-packages/seychelles-tour-packages/', 'The coast of Seychelles'],
  ['bali-moment.webp', '/international-tour-packages/bali-tour-packages/#places-to-visit', 'Temple visits in Bali'],
]
const reviewKey = 'probesten-local-reviews'

function readReviews() {
  try {
    const saved = JSON.parse(localStorage.getItem(reviewKey) || '[]')
    return Array.isArray(saved) ? saved.filter((item) => typeof item.name === 'string' && typeof item.text === 'string') : []
  } catch {
    return []
  }
}

function Count({ value, suffix = '', digits = 0, label }) {
  const element = useRef(null)
  const [amount, setAmount] = useState(0)
  useEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setAmount(value)
      return
    }
    let frame
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      function draw(now) {
        const progress = Math.min(1, (now - start) / 1000)
        setAmount(value * (1 - (1 - progress) ** 3))
        if (progress < 1) frame = requestAnimationFrame(draw)
      }
      frame = requestAnimationFrame(draw)
    }, { threshold: .3 })
    observer.observe(element.current)
    return () => { observer.disconnect(); cancelAnimationFrame(frame) }
  }, [value])
  return <div ref={element} className="trust-stat">
    <strong aria-hidden="true">{amount.toLocaleString('en-IN', { minimumFractionDigits: digits, maximumFractionDigits: digits })}{suffix}</strong>
    <span aria-label={value + suffix + ' ' + label}>{label}</span>
  </div>
}

function RailButtons({ rail, Icon, label, count }) {
  const [position, setPosition] = useState({ left: true, right: true })
  useEffect(() => {
    const node = rail.current
    function update() {
      setPosition({ left: node.scrollLeft < 2, right: node.scrollWidth - node.clientWidth - node.scrollLeft < 2 })
    }
    const observer = new ResizeObserver(update)
    node.addEventListener('scroll', update, { passive: true })
    observer.observe(node)
    update()
    return () => { observer.disconnect(); node.removeEventListener('scroll', update) }
  }, [rail, count])
  function move(direction) {
    const node = rail.current
    const distance = (node.firstElementChild?.getBoundingClientRect().width || node.clientWidth) + 16
    node.scrollBy({ left: direction * distance, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }
  return <div className="trust-rail-controls">
    <button type="button" aria-label={'Previous ' + label} disabled={position?.left} onClick={() => move(-1)}><Icon name="left" size={20} /></button>
    <button type="button" aria-label={'Next ' + label} disabled={position?.right} onClick={() => move(1)}><Icon name="right" size={20} /></button>
  </div>
}

export default function TravelTrust({ asset, Icon, maps, onQuote, serviceCount }) {
  const [localReviews, setLocalReviews] = useState(readReviews)
  const [showForm, setShowForm] = useState(false)
  const [status, setStatus] = useState('')
  const [reels, setReels] = useState([])
  const reviewRail = useRef(null)
  const momentsRail = useRef(null)
  const form = useRef(null)
  const reviewToggle = useRef(null)

  useEffect(() => {
    if (showForm) form.current.elements.Name.focus()
  }, [showForm])

  useEffect(() => {
    if (!window.fetch) return
    const controller = new AbortController()
    async function loadReels() {
      try {
        const response = await fetch('/api/instagram-reels', { signal: controller.signal })
        if (!response.ok) return
        const result = await response.json()
        if (!controller.signal.aborted && result.connected && Array.isArray(result.reels)) setReels(result.reels)
      } catch {
        // Keep the travel gallery and Instagram link available when the feed is offline.
      }
    }
    loadReels()
    const interval = window.setInterval(() => { if (!document.hidden) loadReels() }, 300_000)
    return () => { controller.abort(); window.clearInterval(interval) }
  }, [])

  function addReview(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const name = fields.get('Name').trim()
    const text = fields.get('Review').trim()
    const rating = Number(fields.get('Rating'))
    if (!name || text.length < 10 || !Number.isInteger(rating) || rating < 1 || rating > 5) {
      setStatus('Enter your name, a rating and at least ten characters for your review.')
      return
    }
    const next = [{ id: crypto.randomUUID(), name, text, rating, trip: 'Saved on this device' }, ...localReviews].slice(0, 30)
    try {
      localStorage.setItem(reviewKey, JSON.stringify(next))
    } catch {
      setStatus('This browser could not save your review. You can still post it on Google.')
      return
    }
    setLocalReviews(next)
    event.currentTarget.reset()
    setShowForm(false)
    setStatus('Review saved on this device.')
    reviewRail.current.scrollLeft = 0
    reviewToggle.current.focus()
  }

  return <>
    <section className="trust-why" id="about" aria-labelledby="why-title">
      <div className="wrap">
        <h2 id="why-title" data-reveal>Why <em>Pro Besten Tours?</em></h2>
        <div className="trust-scene">
          <img src={asset('family-shore.jpg')} alt="" loading="lazy" decoding="async" />
          <div className="travel-globe" aria-hidden="true" />
          <div className="trust-scene-copy" data-reveal><p>Plan your holiday with our team in Rohini, New Delhi.</p>
            <button className="btn" onClick={() => onQuote()}>Talk to a travel expert <Icon name="arrow" size={18} /></button></div>
          <div className="trust-reasons">{reasons.map(([icon, title, description]) => (
            <article key={title} data-reveal><Icon name={icon} size={22} /><h3>{title}</h3><p>{description}</p></article>
          ))}</div>
        </div>
      </div>
    </section>

    <section className="trust-testimonials" id="testimonials" aria-labelledby="reviews-title">
      <div className="wrap">
        <h2 id="reviews-title" data-reveal>What travellers <em>say</em></h2>
        <div className="trust-stats">
          <Count value={4.7} digits={1} suffix="/5" label="Google rating in our Europe guide" />
          <Count value={365} suffix="+" label="Google reviews in our Europe guide" />
          <Count value={serviceCount} label="Travel services you can enquire about" />
          <Count value={24} suffix="/7" label="On-tour support" />
        </div>
        <div className="trust-review-actions">
          <button ref={reviewToggle} type="button" className="btn" aria-expanded={showForm} aria-controls="new-review" onClick={() => { setShowForm(!showForm); setStatus('') }}>Add a review</button>
          <a href={maps} target="_blank" rel="noreferrer">Read or post a public review on Google <Icon name="diagonal" size={16} /></a>
        </div>
        {status && <p className="trust-review-status" role="status">{status}</p>}
        <form ref={form} id="new-review" className="trust-review-form" hidden={!showForm} onSubmit={addReview}>
          <p>Your review is saved in this browser. To share it publicly, use the Google listing.</p>
          <label>Name<input name="Name" required maxLength={70} /></label>
          <label>Rating<select name="Rating" required defaultValue=""><option value="" disabled>Choose a rating</option>{[5,4,3,2,1].map((rating) => <option key={rating}>{rating}</option>)}</select></label>
          <label className="trust-review-text">Your experience<textarea name="Review" required minLength={10} maxLength={650} rows={4} /></label>
          <button className="btn" type="submit">Save review</button>
        </form>
        <div className="trust-review-rail" ref={reviewRail} aria-label="Traveller reviews">
          {[...localReviews, ...publishedReviews].map(({ id, name, text, trip, rating }) => (
            <article className="trust-review-card" key={id || name}>
              <span className="trust-quote-mark" aria-hidden="true">“</span>
              {id ? <blockquote>{text}</blockquote> : <p className="trust-review-summary">{text}</p>}
              <div className="trust-review-author"><span aria-hidden="true">{name.split(/\s+/).slice(0, 2).map((word) => word[0]).join('')}</span><div><strong>{name}</strong><small>{trip}{rating && ' · ' + rating + '/5'}</small></div></div>
            </article>
          ))}
        </div>
        <div className="trust-review-foot"><a href={maps} target="_blank" rel="noreferrer">Read the original traveller reviews</a><RailButtons rail={reviewRail} Icon={Icon} label="reviews" count={publishedReviews.length + localReviews.length} /></div>
      </div>
    </section>

    <section className="wrap trust-moments" id="travel-moments" aria-labelledby="moments-title">
      <div data-reveal><h2 id="moments-title">Travel <em>moments</em></h2><p>{reels.length ? 'Watch the latest Reels from @probestentours.' : 'Explore our travel gallery and follow @probestentours for videos.'}</p>
        <a href="https://www.instagram.com/probestentours/" target="_blank" rel="noreferrer" className="btn">Follow on Instagram <Icon name="diagonal" size={16} /></a>
        <RailButtons rail={momentsRail} Icon={Icon} label="travel moments" count={reels.length} />
      </div>
      <div className="trust-moments-rail" ref={momentsRail}>
        {reels.length ? reels.map(({ id, video, poster, caption, permalink }) => (
          <article className="trust-reel" key={id}>
            <video controls playsInline preload="none" src={video} poster={poster || undefined} aria-label={caption || 'Pro Besten Tours Instagram Reel'} />
            {permalink && <a href={permalink} target="_blank" rel="noreferrer">View on Instagram <Icon name="diagonal" size={13} /></a>}
          </article>
        )) : moments.map(([image, href, caption]) => <a key={caption} href={href}><img src={asset(image)} alt="" loading="lazy" decoding="async" /><span>{caption} <Icon name="diagonal" size={16} /></span></a>)}
      </div>
    </section>
  </>
}
