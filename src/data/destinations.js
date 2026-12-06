export const heroSlides = [
  {
    image: 'hero-switzerland-4k.webp', compactImage: 'hero-switzerland-compact.webp', location: 'Switzerland, Europe', collection: 'The Europe Collection',
    title: 'Your next journey', accent: 'starts here.',
    description: 'From Parisian streets to quiet Swiss lakes. Explore group tours and tailor-made holidays from India.',
    action: 'Explore Holidays', destination: 'Europe', href: '/international-tour-packages/europe-tour-packages/',
  },
  {
    image: 'hero-bali-4k.webp', compactImage: 'hero-bali-compact.webp', location: 'Bali, Indonesia', collection: 'Island Holidays',
    title: 'A little closer', accent: 'to paradise.',
    description: 'Plan a Bali escape around temple visits, seaside stays and time together.',
    action: 'Plan a Bali trip', destination: 'Bali', href: '/international-tour-packages/bali-tour-packages/',
  },
  {
    image: 'hero-andaman-4k.webp', compactImage: 'hero-andaman-compact.webp', location: 'Andaman & Nicobar, India', collection: 'Holidays in India',
    title: 'Find your', accent: 'island escape.',
    description: 'Discover the Andaman Islands with a holiday planned around your dates and interests.',
    action: 'Plan an Andaman trip', destination: 'Andaman & Nicobar', href: '/indian-tour-packages/andaman-tour-packages/',
  },
  {
    image: 'hero-dubai-4k.webp', compactImage: 'hero-dubai-compact.webp', location: 'Dubai, United Arab Emirates', collection: 'Dubai Holidays',
    title: 'See the skyline', accent: 'light up.',
    description: 'Make time for Dubai’s skyline, a desert evening and a stroll through the old souks.',
    destination: 'Dubai', href: '/international-tour-packages/dubai-tour-packages/',
  },
]

export const honeymoonPlaces = ['Maldives', 'Bali', 'Greece', 'Switzerland', 'Thailand', 'Mauritius', 'Seychelles']
export const services = ['Flights', 'Hotels', 'Cruises', 'Sightseeing', 'Car rental', 'Travel insurance', 'Bus / train', 'Visa assistance']

export const destinations = {
  International: [
    { name: 'Europe', image: 'venice.jpg' },
    { name: 'Australia', image: 'australia.jpg' },
    { name: 'Japan', image: 'japan.jpg' },
    { name: 'Vietnam', image: 'vietnam.jpg' },
    { name: 'Thailand', image: 'thailand.jpg' },
    { name: 'Bali', image: 'bali-temple.webp' },
    { name: 'Singapore', image: 'singapore.jpg' },
    { name: 'Dubai', image: 'dubai.jpg' },
    { name: 'South Africa', image: 'safari.jpg' },
    { name: 'Maldives', image: 'maldives.jpg' },
    { name: 'Mauritius', image: 'mauritius.webp' },
    { name: 'Seychelles', image: 'seychelles.webp' },
    { name: 'Switzerland', image: 'lucerne.webp' },
    { name: 'Greece', image: 'santorini.jpg' },
    { name: 'Spain', image: 'barcelona.webp' },
    { name: 'Hong Kong', image: 'hong-kong.webp' },
    { name: 'New Zealand', image: 'milford-sound.webp' },

  ],
  'India & Around': [
    { name: 'North East', image: 'north-east.jpg' },
    { name: 'Andaman & Nicobar', image: 'havelock.webp' },
    { name: 'Kerala', image: 'kerala.jpg' },
    { name: 'Sri Lanka', image: 'sri-lanka.jpg' },
    { name: 'Rajasthan', image: 'rajasthan.jpg' },
    { name: 'Lakshadweep', image: 'agatti.webp' },
    { name: 'Himachal Pradesh', image: 'himachal.jpg' },
    { name: 'Kashmir', image: 'dal-lake.webp' },
    { name: 'Goa', image: 'goa.webp' }, { name: 'Gujarat', image: 'gujarat.webp' },
  ],
  Honeymoon: honeymoonPlaces.map((name) => ({
    name, image: { Maldives: 'maldives-honeymoon.webp', Bali: 'bali-honeymoon.webp', Greece: 'greece-honeymoon.webp', Switzerland: 'lucerne-honeymoon.webp', Thailand: 'thai-honeymoon.webp', Mauritius: 'mauritius-honeymoon.webp', Seychelles: 'seychelles-honeymoon.webp' }[name],
  })),
}
