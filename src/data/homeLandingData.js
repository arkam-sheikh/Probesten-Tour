export const homepageLandings = [
  {
    "kind": "destination",
    "label": "Andaman & Nicobar",
    "href": "/indian-tour-packages/andaman-tour-packages/",
    "image": "havelock.webp",
    "description": "Plan an island holiday around Port Blair, Havelock and quieter beach time.",
    "points": [
      "Compare ferry timings and island stays.",
      "Choose beaches, snorkelling or a slower itinerary."
    ]
  },
  {
    "kind": "destination",
    "label": "Lakshadweep",
    "href": "/indian-tour-packages/lakshadweep-tour-packages/",
    "image": "agatti.webp",
    "description": "Plan a Lakshadweep trip around island stays, transfers and beach time.",
    "points": [
      "Ask which islands and transport options fit your dates.",
      "Confirm permits and activity availability before you book."
    ]
  },
  {
    "kind": "destination",
    "label": "Goa",
    "href": "/indian-tour-packages/goa-tour-packages/",
    "image": "goa.webp",
    "description": "Plan a Goa holiday with time for beaches, neighbourhoods and local food.",
    "points": [
      "Choose a base in North or South Goa.",
      "Ask about airport transfers and day trips."
    ]
  },
  {
    "kind": "destination",
    "label": "Gujarat",
    "href": "/indian-tour-packages/gujarat-tour-packages/",
    "image": "gujarat.webp",
    "description": "Build a Gujarat itinerary around heritage, wildlife or the salt flats of Kutch.",
    "points": [
      "Choose which region you want to explore.",
      "Ask about transfer times and seasonal availability."
    ]
  },
  {
    "kind": "destination",
    "label": "North East",
    "href": "/indian-tour-packages/north-east-tour-packages/",
    "image": "north-east.jpg",
    "description": "Plan a North East India trip around the places and travel pace that suit you.",
    "points": [
      "Pick the states or cities you would like to visit.",
      "Discuss road transfers, season and any permit requirements."
    ]
  },
  {
    "kind": "destination",
    "label": "Rann of Kutch",
    "href": "/indian-tour-packages/rann-of-kutch-tour-packages/",
    "image": "kutch.jpg",
    "description": "Plan a Gujarat trip around the White Rann and nearby villages.",
    "points": [
      "Ask about the right season for your visit.",
      "Compare stays, transfers and time at the salt flats."
    ]
  },
  {
    "kind": "service",
    "label": "Flights",
    "href": "/travel-services/flights/",
    "image": "airport-luggage.webp",
    "description": "Request flight options for the route and dates you have in mind.",
    "points": [
      "Share departure and arrival cities, dates and flexibility.",
      "Ask about baggage and fare conditions before confirming."
    ]
  },
  {
    "kind": "service",
    "label": "Hotels",
    "href": "/travel-services/hotels/",
    "image": "hotel-stay.webp",
    "description": "Ask for accommodation options that fit your location and budget.",
    "points": [
      "Share your dates, traveller count and room preferences.",
      "Compare location, meal plan and cancellation terms."
    ]
  },
  {
    "kind": "service",
    "label": "Sightseeing",
    "href": "/travel-services/sightseeing/",
    "image": "safari-sights.webp",
    "description": "Plan private or shared sightseeing around the places you want to visit.",
    "points": [
      "List the sights and experiences that matter most to you.",
      "Check vehicle, guide, timing and admission arrangements."
    ]
  },
  {
    "kind": "service",
    "label": "Car rental",
    "href": "/travel-services/car-rental/",
    "image": null,
    "description": "Ask for a vehicle or transfer that fits your route and group size.",
    "points": [
      "Share pickup and drop-off points, dates and luggage needs.",
      "Confirm the vehicle type and what charges are included."
    ]
  },
  {
    "kind": "service",
    "label": "Bus / train",
    "href": "/travel-services/bus-train/",
    "image": null,
    "description": "Get help planning bus or rail transfers for your itinerary.",
    "points": [
      "Share departure and arrival locations and travel dates.",
      "Confirm class, schedules and availability before booking."
    ]
  },
  {
    "kind": "enquiry",
    "label": "Plan My Tour",
    "href": "/plan-my-tour/",
    "description": "Share your trip details and review your enquiry before sending it to Pro Besten Tours."
  },
  {
    "kind": "updates",
    "label": "Travel Updates",
    "href": "/travel-updates/",
    "description": "Request destination ideas and travel updates from Pro Besten Tours."
  },
  {
    "kind": "money",
    "label": "Travel Money",
    "href": "/travel-money/",
    "description": "Prepare the right mix of cash and cards before travelling."
  },
  {
    "kind": "faq",
    "label": "Frequently Asked Questions",
    "href": "/faqs/",
    "description": "Find practical answers before you plan a trip with Pro Besten Tours."
  },
  {
    "kind": "reviews",
    "label": "Traveller Reviews",
    "href": "/traveller-reviews/",
    "description": "Read traveller experiences and find the original reviews on Google."
  },
  {
    "kind": "services",
    "label": "Travel Services",
    "href": "/travel-services/",
    "description": "Explore the individual services available for your itinerary."
  }
]

export const destinationLanding = Object.fromEntries(homepageLandings.filter(page => page.kind === 'destination').map(page => [page.label, page.href]))
export const serviceLanding = Object.fromEntries(homepageLandings.filter(page => page.kind === 'service').map(page => [page.label, page.href]))
export const quoteKeys = { Destination: 'destination', Service: 'service', 'Trip type': 'type', Package: 'package', 'Travel month': 'month', Travellers: 'travellers', 'Trip preferences': 'preferences' }
export function planMyTourHref(fields = {}) {
  const query = new URLSearchParams()
  for (const [label, key] of Object.entries(quoteKeys)) {
    const value = String(fields[label] || '').trim().slice(0, 250)
    if (value) query.set(key, value)
  }
  return '/plan-my-tour/' + (query.size ? '?' + query.toString() : '')
}
