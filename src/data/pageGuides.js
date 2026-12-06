import { firstTripPath, firstTripTitle } from './editorialRoutes.js'

const tripLinks = [['Custom Itinerary Builder', '/international-tours/customized-tour-packages/'], ['Request a free callback', '/request-a-free-callback/']]
const blogLinks = [[firstTripTitle, firstTripPath], ...tripLinks]

export const pageGuides = {
  '/careers-in-pro-besten-tours': {
    sections: [
      ['Join the team or work with us locally', 'We welcome introductions from people looking for travel-industry roles and independent contractors who support trips on the ground. Local guides, drivers, activity operators and small accommodation providers can introduce their services even if they work in one city or region.'],
      ['What to include', 'Tell us your city and the areas you cover, the role or service you are interested in, your relevant experience and when you are available. Include a CV or portfolio, or a link to examples of your work, where relevant. Guides can mention their languages and specialties. Accommodation partners can share room types and group capacity.'],
      ['Send your introduction', 'Use WhatsApp to start with a short introduction or email your details and relevant attachments. Tell us how to reach you if we need to learn more about your experience or services.'],
    ],
  },
  '/travel-safety-insurance': {
    description: 'Prepare an itinerary, keep essential details available offline and know who to contact if plans change while you travel.',
    sections: [
      ['Prepare for each leg', 'Record arrival addresses, pickup instructions, transfer times and check-in cutoffs. Identify connections that depend on weather or limited services and leave time before flights, ferry departures and other fixed bookings. Share a copy with someone you trust.'],
      ['Keep documents and contacts offline', 'Save your itinerary, booking references, travel documents, policy number and insurer assistance contact where you can reach them without data. Keep the tour contact, carrier number and local emergency details with them.'],
      ['If a booking changes', 'Ask the relevant supplier for written confirmation and check the effect on onward journeys. Contact your insurer for instructions before incurring expenses where practical. Keep receipts and messages, and seek local emergency assistance when needed. Any cover depends on the policy wording.'],
    ],
    links: [['Read the travel insurance checklist', '/travel-insurance/']],
  },
  '/travel-insurance': {
    description: 'Compare travel insurance wording, limits, exclusions and assistance procedures against the itinerary you plan to book.',
    sections: [
      ['Match the policy to your trip', 'Ask the insurer which destinations and transit stops are included and whether the policy covers your full dates, traveller ages and planned activities. Flag cruises, high-altitude excursions or sports in advance. Ask how existing medical conditions and declarations are treated.'],
      ['Check limits and exclusions', 'Ask for the wording on cancellation, delays, baggage and emergency assistance. Compare limits, deductibles and eligibility for each benefit. Ask whether the insurer requires pre-authorisation or specific evidence and confirm the answers in writing. Coverage depends on the policy wording.'],
      ['Use assistance and keep records', 'Save the assistance number and policy reference offline. If plans change, ask the insurer what evidence to collect, when to report the incident and whether you must contact a supplier first. Keep booking records, written delay notices and receipts together.'],
    ],
    links: [['Prepare an offline travel plan', '/travel-safety-insurance/']],
  },
  '/why-choose-us': {
    description: 'See how ProBesten Tours turns a travel brief into an itinerary and a written quotation you can review before booking.',
    sections: [
      ['Start with your priorities', 'Tell us where you want to go, how many nights you have and what everyone in your group wants from the trip. A family balancing school holidays and rest days needs a different route from a couple combining several cities by train. We can discuss which stops fit the time you have.'],
      ['Review the itinerary and quotation together', 'Look at the order of stops, transfer arrangements, hotel locations and free time. Use the written quotation to check meal plans, room categories, baggage, sightseeing tickets and any separately payable items. Ask which services are shared and which are private.'],
      ['Ask before confirming', 'Confirm which services depend on availability, how amendments work, when payments are due and whether visas or insurance are included. If one part of the route is important to you, tell us before accepting the quotation so it can be checked explicitly.'],
    ],
    links: [...tripLinks, ['Read booking terms', '/terms-and-conditions/#booking-confirmation']],
  },
  '/visa-services': {
    description: 'Find out what tourist visa assistance can include, from an initial trip brief to a review of supporting documents.',
    sections: [
      ['Share your proposed itinerary', 'Start with passport nationality, country of residence, destination, transit points, travel purpose and intended dates. Include who is travelling and whether someone is sponsoring the trip. These details help identify the official instructions to check.'],
      ['Prepare documents for review', 'We can point you toward published checklists, discuss supporting documents and review the consistency of dates, names and itinerary information. Ask which parts of appointment booking, form preparation or submission are included in your service quotation.'],
      ['Check the official instructions', 'Use the destination authority or its authorised application centre to confirm the visa category, document format, fees, appointments and submission steps. Decisions and processing schedules are set by the relevant authorities.'],
    ],
    links: [['Read the tourist visa checklist', '/tourist-visa-consultants-agents/'], ['Read the visa terms', '/terms-and-conditions/#passports-and-visas']],
  },
  '/tourist-visa-consultants-agents': {
    description: 'Prepare a tourist visa enquiry and review the application requirements with the relevant official authority.',
    sections: [
      ['Before the document review', 'Bring the official checklist for your nationality and destination, a draft itinerary and any appointment instructions you already have. Mention where you live, your transit airports and any earlier application decisions relevant to the current form.'],
      ['Review a consistent application', 'Check that passport names match bookings, travel dates line up across the form and itinerary, and sponsorship or employment details are supported where requested. Ask about acceptable evidence, translations, originals and copies.'],
      ['Confirm submission and follow-up', 'Verify appointment availability, biometrics, fees and passport handling using the official authority or its authorised centre. The relevant authority decides the application. Use its status channel to track progress and check booking terms before committing to expenses.'],
    ],
    links: [['Explore visa services', '/visa-services/'], ['Plan document access and insurance', '/travel-safety-insurance/']],
  },
  '/cruise': {
    description: 'Compare cruise styles, departure ports and cabin options, then request a quote for the itinerary that fits your trip.',
    sections: [
      ['Choose your time on the water', 'Compare a sailing with several port calls against a ship-led holiday with more sea days. Look at departure and arrival ports, time available ashore, entertainment, dining format and how easily your group can board.'],
      ['Choose cabin and embarkation plans', 'Ask about bed setup, accessible features, cabin position and what an obstructed view means for your category. Check embarkation deadlines, terminal location, luggage instructions and connections to your flight or hotel.'],
      ['Read the cruise quote', 'Ask which meals, port charges, gratuities and transfers are included, and which shore excursions, drinks or activities have a separate charge. Confirm the cancellation rules and any travel documents needed for port calls.'],
    ],
    links: [['Explore international cruises', '/international-cruise-packages/'], ['Explore domestic cruises', '/domestic-cruise-packages/']],
    action: 'Enquire about a cruise',
  },
  '/international-cruise-packages': {
    description: 'Plan an international cruise around flight connections, port days, preferred cabin type and time ashore.',
    sections: [
      ['Read the sailing day by day', 'Check which ports have long calls, which use a tender and how much time is allocated to sea days. A one-way itinerary may need flights into and out of different cities. Build in time between flights and embarkation or disembarkation.'],
      ['Choose the cabin and excursions', 'Compare interior, ocean-view and balcony categories based on cabin position, sleeping arrangements and how much time you expect to spend inside. For shore days ask about walking distance, mobility requirements, return time and what happens if an excursion is cancelled.'],
      ['Check the quote and travel documents', 'Review cabin occupancy, taxes and fees, onboard extras, baggage, hotel nights, transfers and payment deadlines. Confirm visa and transit requirements for the full itinerary, including stops where you might stay aboard, with the relevant authorities and cruise operator.'],
    ],
    links: [['Read the cruise planning guide', '/cruise/'], ['Prepare travel documents', '/travel-safety-insurance/']],
    action: 'Enquire about an international cruise',
  },
  '/indian-tour-packages/jammu-kashmir-tour-packages': {
    sections: [
      ['Start in Srinagar', 'Use Srinagar as a base for Dal Lake, gardens and time in the old city. Check where the hotel or houseboat is, how transfers work and how much time to allow on your arrival day.'],
      ['Choose days for Gulmarg and Pahalgam', 'Gulmarg suits a day focused on mountain scenery, with activities dependent on access and weather. For Pahalgam, consider a separate overnight stay if you want time around the Lidder River. Ask about local vehicle arrangements for side trips before finalising the itinerary.'],
      ['Keep Sonamarg flexible', 'Allow room to move this day if road access or weather changes. Review driving time, vehicle access, activity arrangements and the return journey before adding it to a short trip. Use the itinerary planner below to choose the stops you want us to check.'],
    ],
  },
  '/request-a-free-callback': {
    description: 'Share your number and a convenient time to discuss your trip with the ProBesten Tours team.',
    sections: [
      ['Tell us what you want to discuss', 'Include your name, a reachable phone number, your time zone and preferred calling window. Add the destination, departure city and rough dates if you know them. If you are choosing between options, tell us what you want to decide first.'],
      ['Request the call', 'Open the WhatsApp draft, add your details and send it when ready. The team can use your details to follow up and discuss your itinerary or service. You can also use the phone link to call directly.'],
    ],
  },
  '/customize-tours': {
    description: 'Start with a travel brief and build a route around your dates, budget and the people travelling.',
    sections: [
      ['Set the starting points', 'Tell us your destination or shortlist, departure city, dates or travel month, group size and budget range. Mention children’s ages, room requirements and whether you have already booked flights.'],
      ['Describe your preferred pace', 'List the places you most want to see and any experiences you would like to leave optional. Tell us if you prefer fewer hotel changes, more free time, private transfers or a guide for specific visits.'],
      ['Review your request and discuss a quote', 'The itinerary builder lets you review your answers before continuing to WhatsApp. Use the written quotation to verify accommodation, transport, meals, tickets and services paid separately.'],
    ],
    links: tripLinks,
  },
  '/international-tours/customized-tour-packages': {
    description: 'Use the Custom Itinerary Builder to share your destination, departure city, dates, group, budget and travel preferences.',
    sections: [
      ['Put together your brief', 'Enter where you want to travel, your departure city and dates, how many people are going and the budget range you have in mind. In preferences, add must-see places, pace, accessibility needs, meals or room arrangements that matter to your group.'],
      ['Review before continuing to WhatsApp', 'Check your entries in the enquiry preview. Edit details if needed, then open the prepared WhatsApp message and send it to our team when you are ready.'],
      ['Work through the proposed route', 'Ask what is included for each day and which services have to be confirmed with suppliers. Review airport transfers, intercity journeys, room categories, flights, meals and entrance fees before deciding whether the quote fits your plans.'],
    ],
    action: 'Build my itinerary',
  },
  '/blogs': {
    description: 'Read travel planning guides and find practical ideas for your next holiday from India.',
    photoKey: 'Singapore',
    sections: [['Start with your first overseas trip', 'Use our step-by-step guide to choose a manageable route, check official entry requirements and build a budget that includes the costs outside your package quote.']],
    links: [...blogLinks, ['Browse Travel Blogs', '/travel-blogs/']],
  },
  '/travel-blogs': {
    description: 'Find practical guides to planning a trip, from the first shortlist to the documents you carry on departure day.',
    photoKey: 'Singapore',
    sections: [['Plan your first international holiday', 'Find out how to pace a first trip, compare transport and stay options, save essentials offline and decide what you want included in a tailor-made itinerary.']],
    links: blogLinks,
  },
}
