import React from 'react'

const ideas = [
  { title: 'Europe group tours', description: 'Explore Paris, Lucerne and Italy on a shared departure.', image: 'venice-ideas.webp', action: 'Explore itineraries', href: '/international-holidays/group-tour/europe-group-tour-packages/' },
  { title: 'Rann of Kutch', description: 'Plan a Gujarat trip around the White Rann.', image: 'kutch.jpg', action: 'Request a quote', fields: { Destination: 'Rann of Kutch, Gujarat' } },
  { title: 'Travel cash and cards', description: 'Compare currency options before you leave.', image: 'travel-money.webp', action: 'Explore travel money', href: '#travel-money' },
  { title: 'Find flights for your trip', description: 'Share your departure city, destination and dates.', image: 'flight.jpg', action: 'Enquire about flights', fields: { Service: 'Flights' } },
  { title: 'Check exchange rates', description: 'Use the ECB’s reference rates to plan your travel budget.', image: 'rate-planning.webp', action: 'View reference rates', href: 'https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html', external: true },
  { title: 'Singapore holidays', description: 'Build a city break around the waterfront, gardens and sights you want to see.', image: 'singapore-gardens.webp', action: 'Plan Singapore', fields: { Destination: 'Singapore' } },
]

const specials = [
  { title: 'Japan in blossom', description: 'Plan a spring itinerary around blossom walks, gardens and time in Tokyo or Kyoto.', image: 'japan-blossom.webp', destination: 'Japan' },
  { title: 'By the lake in Switzerland', description: 'Build a holiday around Lucerne, lakeside walks and mountain excursions.', image: 'swiss-special.webp', destination: 'Switzerland' },
]

export default function TravelIdeas({ asset, Icon, onQuote }) {
  const [active, setActive] = React.useState(0)
  const special = specials[active]

  return (
    <section className="travel-ideas" id="travel-ideas" aria-labelledby="travel-ideas-title">
      <div className="wrap">
        <h2 id="travel-specials-title" data-reveal>Pro Besten <em>specials</em></h2>
        <div className="specials-grid" aria-labelledby="travel-specials-title">
          <button type="button" className="idea-card" onClick={() => onQuote({ Destination: 'Varanasi', 'Trip type': 'Spiritual holiday' })}>
            <img src={asset('varanasi.webp')} alt="" loading="lazy" decoding="async" />
            <div className="idea-copy"><h3>Spiritual journeys in India</h3><p>Explore Varanasi’s ghats and plan temple visits at your own pace.</p><span>Plan your journey <Icon name="diagonal" size={16} /></span></div>
          </button>
          <div className="specials-carousel" aria-roledescription="carousel" aria-label="Seasonal journeys">
            <article className="idea-card" key={special.title} aria-live="polite">
              <img src={asset(special.image)} alt="" loading="lazy" decoding="async" />
              <div className="idea-copy"><h3>{special.title}</h3><p>{special.description}</p>
                <button type="button" className="special-quote" onClick={() => onQuote({ Destination: special.destination })}>Request a quote <Icon name="diagonal" size={16} /></button>
              </div>
            </article>
            <div className="specials-dots">{specials.map(({ title }, index) => (
              <button type="button" key={title} aria-label={'Show ' + title} aria-pressed={index === active} onClick={() => setActive(index)} />
            ))}</div>
          </div>
        </div>
        <h2 id="travel-ideas-title" data-reveal>More ways <em>to travel</em></h2>
        <div className="ideas-grid">
          {ideas.map(({ title, description, image, action, href, external, fields }) => {
            const content = <>
              <img src={asset(image)} alt="" loading="lazy" decoding="async" />
              <div className="idea-copy">
                <h3>{title}</h3><p>{description}</p>
                <span>{action} <Icon name="diagonal" size={16} /></span>
              </div>
            </>
            return <article key={title}>
              {href
                ? <a className="idea-card" href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>{content}</a>
                : <button type="button" className="idea-card" onClick={() => onQuote(fields)}>{content}</button>}
            </article>
          })}
        </div>
      </div>
    </section>
  )
}
