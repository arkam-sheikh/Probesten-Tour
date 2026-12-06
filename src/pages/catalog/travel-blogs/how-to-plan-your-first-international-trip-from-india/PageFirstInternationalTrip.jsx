import React from 'react'
import heroUpgrades from '../../../../data/heroUpgrades.json'
import { firstTripTitle } from '../../../../data/editorialRoutes'

const cover = heroUpgrades.Singapore

export default function PageFirstInternationalTrip({ onQuote }) {
  return <main id="main" className="travel-section destination-page">
    <header className="section-intro destination-intro has-banner">
      <picture className="destination-hero-picture">
        <source media="(max-width: 760px) and (max-resolution: 2dppx)" srcSet={cover.preview} />
        <img className="destination-hero-image" src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} fetchPriority="high" />
      </picture>
      <nav className="wrap travel-breadcrumb" aria-label="Breadcrumb">
        <a href="/">Home</a><a href="/travel-blogs/">Travel Blogs</a><span aria-current="page">First international trip</span>
      </nav>
      <div className="wrap destination-hero-inner"><div><h1>{firstTripTitle}</h1><p>A practical guide to choosing a route, checking entry rules and preparing for departure.</p></div></div>
    </header>
    <div className="wrap">
      <article className="destination-editorial">
        <p>Your first international holiday starts with a few decisions that affect almost everything else. How many nights can you actually spend away? Which airport can you reach comfortably? What do you want to do on an ordinary afternoon abroad? Answer those questions before opening a dozen flight tabs. Then check documents, sketch the trip and price each part in order. This guide walks through those choices using examples you can adapt, from a single-city break to a trip with an onward flight. Keep a shared note for dates, costs and questions so everyone can review the same plan before anything is confirmed.</p>
        <section>
          <h2>Choose a route that fits your actual holiday</h2>
          <p>Count usable days after flights and transfers. A five-night trip can have a late first arrival and an early return, leaving four full days. One base may be enough. For example, a first visit to Singapore could give you separate days for the waterfront, neighbourhood walks and a Sentosa outing, with one flexible day for rain or rest.</p>
          <p>When comparing a two-city trip, write down the time you have to leave the first hotel and when you can drop bags at the second. Add the station or airport journey, security where relevant and time at the other end. Move an attraction to another day if the transfer already takes most of the afternoon. If the group has different interests, put one shared activity and one flexible block on each full day.</p>
        </section>
        <section>
          <h2>Check passports, transit and entry requirements early</h2>
          <p>Check the spelling and order of names against every passport before entering them in a booking. Use the destination’s immigration authority, embassy or authorised application centre to confirm visa or entry permission, passport validity, documents and any arrival form. Check every transit point, especially when flights are on separate tickets or you have to collect baggage and check in again.</p>
          <p>Write down the official source and the date you checked. If you need an appointment or original documents, plan the order of steps before committing to bookings that are hard to change. Ask the airline what it needs to see at check-in. If you want help arranging a document review, our <a href="/visa-services/">visa services guide</a> explains what to include in the enquiry.</p>
        </section>
        <section>
          <h2>Build a budget for the whole trip</h2>
          <p>Price the flights with the bags you expect to carry. Add hotel costs, airport transfers, meals, local transport, entry tickets and optional activities. Record which costs are for the whole group and which apply per person. Keep the currency beside every amount and allow room for exchange fees or unexpected changes.</p>
          <p>Compare hotel locations using the journeys you would actually take. A room near a station may save a daily taxi ride, while a quieter location may suit an early start or family routine. Check room occupancy, breakfast, check-in time and cancellation conditions. For an early flight home, decide how you will reach the airport when your preferred public transport service may be unavailable.</p>
        </section>
        <section>
          <h2>Book around the fixed pieces</h2>
          <p>Put confirmed flights and time-specific activities on the calendar first. Group nearby visits together and leave space for delays, queues and slower meals. If you have separate flight tickets, check the consequences of missing the second flight and whether you must clear immigration to transfer. For tours, ask where pickup starts and how long the activity lasts.</p>
          <p>When reviewing a proposed package, ask for the hotel category, meal plan, airport and intercity transfers, guided visits and tickets in writing. Check which transport is shared, where you arrange your own onward journey and what changes can incur supplier charges. Keep the written quotation and the final confirmation together so you can compare them.</p>
        </section>
        <section>
          <h2>Prepare for an offline arrival</h2>
          <p>Save booking references, passport and visa details, the hotel address and pickup instructions where you can access them without mobile data. Check how you will get online, pay for your first transfer and contact your accommodation if the flight lands late. Give a trusted contact your itinerary and the details they would need to reach you.</p>
          <p>Review travel insurance against the actual route and activities. Ask the insurer about exclusions, limits, deductibles and the documents needed for assistance. Coverage depends on the policy wording. Save the assistance number and policy reference offline. The <a href="/travel-insurance/">travel insurance checklist</a> has questions to bring to the insurer.</p>
        </section>
        <section>
          <h2>Put a sample itinerary on paper</h2>
          <p>Suppose three friends are leaving from Bengaluru for five nights. Their flight arrives after dinner, so they set the first evening aside for getting to the hotel. One wants museums, another wants a day by the water, and the third has an early work call. They choose a hotel near transport, reserve one museum visit together and leave the morning of the work call free. That leaves enough room to move the outdoor day if the weather changes.</p>
          <p>Now imagine the same group connecting through another airport. Before buying the ticket, they check whether bags are transferred, whether the connection crosses terminals and which documents the transit authority requires. They compare the arrival time with hotel check-in and decide whether a private pickup is worth including in the quote.</p>
          <p>In the last few days before departure, one traveller checks the booking names and another checks flight terminals and transfer instructions. Everyone saves the itinerary. If a flight change arrives, they know which airport pickup and hotel booking to update first. Our <a href="/travel-safety-insurance/">travel preparation guide</a> covers what to keep within reach when arrangements change.</p>
        </section>
        <section>
          <h2>Frequently asked questions</h2>
          <h3>How many cities should I plan for a first trip?</h3>
          <p>Start with one main base and consider a second only if it adds an experience you care about. Compare the usable hours after travel, particularly if you are taking children, carrying several bags or coordinating with people who prefer a slower pace.</p>
          <h3>Should I book flights before a visa decision?</h3>
          <p>Check what the authority asks you to provide and what the fare rules say about changes and refunds. Some itineraries can be planned with flexible arrangements while paperwork is pending. Ask what happens to accommodation and other bookings if travel dates move.</p>
          <h3>What should I tell a travel planner?</h3>
          <p>Share your departure city, rough dates, group size, budget range and a short list of priorities. Mention mobility needs, room arrangements and any fixed event. If you have already booked a flight, include arrival and departure times so the route starts from what is confirmed.</p>
        </section>
        <section>
          <h2>Turn your shortlist into an itinerary</h2>
          <p>Put your preferred dates and the places you care about into the <a href="/international-tours/customized-tour-packages/">Custom Itinerary Builder</a>, or send us a brief when you are ready to talk through the route.</p>
          <button className="btn" type="button" onClick={() => onQuote({ 'Trip type': 'First international trip' })}>Plan my first international trip</button>
        </section>
      </article>
    </div>
  </main>
}
