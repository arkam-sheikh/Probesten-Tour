const byId = (id) => document.getElementById(id)
const modal = byId('quoteModal')
const form = byId('leadForm')
const tourSelect = byId('leadTour')
const status = byId('formStatus')
const nav = byId('navMenu')
const menuToggle = byId('menuToggle')
const cards = [...document.querySelectorAll('.tour-card')]
const tours = new Map(cards.map((card) => [card.id, card.dataset.tour]))
const customTour = 'Custom India itinerary / Not decided'
const quickRoutes = {
  'Golden Triangle': 'golden-triangle',
  Rajasthan: 'royal-rajasthan',
  Kerala: 'kerala-backwaters',
  Goa: 'goa-beach',
  'Wildlife & Tigers': 'golden-triangle-ranthambore',
  'Varanasi & North India': 'varanasi-heritage',
  'South India': 'south-india-temples',
  'Luxury India': 'luxury-india',
  'Golden Triangle & Tigers': 'golden-triangle-ranthambore',
  'Golden Triangle + Varanasi': 'taj-rajasthan-varanasi',
  'Andaman Islands': 'andaman-havelock',
  'Buddhist Circuit': 'buddhist-heritage',
  'Amritsar & North India': 'amritsar-golden-triangle',
  'Mumbai & Goa': 'mumbai-goa',
  'Kerala & Goa': 'kerala-goa',
  'Family India': 'family-india',
  'Honeymoon in India': 'rajasthan-honeymoon',
}

function setStatus(message = '', state = '') {
  status.textContent = message
  status.className = message ? `form-status show ${state}` : 'form-status'
}

function setMenu(open) {
  nav.classList.toggle('is-open', open)
  menuToggle.setAttribute('aria-expanded', String(open))
  document.body.classList.toggle('nav-open', open)
}

let previousFocus = null

function openModal(tour = customTour) {
  previousFocus = document.activeElement
  setMenu(false)
  tourSelect.value = [...tourSelect.options].some((option) => option.value === tour) ? tour : customTour
  setStatus()
  modal.classList.add('is-open')
  modal.setAttribute('aria-hidden', 'false')
  document.body.classList.add('modal-open')
  tourSelect.focus()
}

function closeModal() {
  modal.classList.remove('is-open')
  modal.setAttribute('aria-hidden', 'true')
  document.body.classList.remove('modal-open')
  if (previousFocus?.getClientRects().length) previousFocus.focus()
  else menuToggle.focus()
}

document.querySelectorAll('[data-open-modal]').forEach((button) => {
  button.addEventListener('click', () => openModal(button.dataset.openModal))
})
byId('modalClose').addEventListener('click', closeModal)
modal.addEventListener('click', (event) => {
  if (event.target === modal) closeModal()
})

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (modal.classList.contains('is-open')) {
      closeModal()
    } else if (nav.classList.contains('is-open')) {
      setMenu(false)
      menuToggle.focus()
    }
  }

  if (event.key !== 'Tab' || !modal.classList.contains('is-open')) return
  const focusable = [...modal.querySelectorAll('button, [href], input, select, textarea')].filter(
    (element) => !element.disabled && element.getClientRects().length,
  )
  const first = focusable[0]
  const last = focusable.at(-1)
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
})

menuToggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')))
nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false))
})

byId('quickForm').addEventListener('submit', (event) => {
  event.preventDefault()
  const route = quickRoutes[byId('quickDestination').value]
  openModal(tours.get(`pkg-${route}`) ?? customTour)
  byId('leadMonth').value =
    byId('quickMonth').value === 'Flexible' ? 'Flexible / unsure' : byId('quickMonth').value
  byId('leadTravellers').value = byId('quickPeople').value
  byId('leadDuration').value = byId('quickDuration').value
})

const filters = [...document.querySelectorAll('.filter')]

function filterTours(activeFilter) {
  const category = activeFilter.dataset.filter
  let count = 0
  cards.forEach((card) => {
    card.hidden = category !== 'all' && !card.dataset.categories.split(' ').includes(category)
    if (!card.hidden) count += 1
  })
  filters.forEach((filter) => filter.setAttribute('aria-pressed', String(filter === activeFilter)))
  byId('tourCount').textContent = `${count} tour idea${count === 1 ? '' : 's'}`
  byId('emptyTours').hidden = count > 0
}

filters.forEach((filter) => filter.addEventListener('click', () => filterTours(filter)))
document.querySelectorAll('a[href^="#pkg-"]').forEach((link) => {
  link.addEventListener('click', () => {
    const target = byId(link.hash.slice(1))
    if (target.hidden) filterTours(filters[0])
  })
})

const tabs = [...document.querySelectorAll('#itineraries [role="tab"]')]

function selectTab(activeTab) {
  tabs.forEach((tab) => {
    const active = tab === activeTab
    tab.setAttribute('aria-selected', String(active))
    tab.tabIndex = active ? 0 : -1
    byId(tab.getAttribute('aria-controls')).hidden = !active
  })
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTab(tab))
  tab.addEventListener('keydown', (event) => {
    const offsets = { ArrowRight: 1, ArrowLeft: -1, Home: -index, End: tabs.length - index - 1 }
    if (!Object.hasOwn(offsets, event.key)) return
    event.preventDefault()
    const next = tabs[(index + offsets[event.key] + tabs.length) % tabs.length]
    selectTab(next)
    next.focus()
  })
})

const thisYear = new Date().getFullYear()
const yearSelect = byId('leadYear')
yearSelect.add(new Option('Choose year', ''))
for (let year = thisYear; year < thisYear + 4; year += 1) {
  yearSelect.add(new Option(String(year), String(year)))
}
byId('currentYear').textContent = thisYear

function prepareEnquiry() {
  setStatus()
  if (!form.reportValidity()) return null

  const fields = new FormData(form)
  const name = String(fields.get('name')).trim()
  if (!name) {
    setStatus('Please enter your name.', 'error')
    byId('leadName').focus()
    return null
  }
  const phone = String(fields.get('phone')).replace(/[\s().-]/g, '')
  if (!/^\+?[0-9]{8,15}$/.test(phone)) {
    setStatus('Please enter a valid phone number with its country code.', 'error')
    byId('leadPhone').focus()
    return null
  }

  const tour = fields.get('tour')
  const message = [
    'Hello ProBesten Tours, I would like a tailor-made India holiday quote from the UK.',
    '',
    `Name: ${name}`,
    `Email: ${fields.get('email')}`,
    `Phone: ${phone}`,
    `Tour: ${tour}`,
    `Travel: ${fields.get('month')} ${fields.get('year')}`,
    `Travellers: ${fields.get('travellers')}`,
    `Duration: ${fields.get('duration')}`,
    `Budget per person: ${fields.get('budget')}`,
    `UK departure: ${fields.get('airport')}`,
    `Flights: ${fields.get('flights')}`,
    `Travel style: ${fields.get('style')}`,
    `Additional notes: ${String(fields.get('notes')).trim() || 'None'}`,
    `Travel offers and marketing: ${fields.has('marketing') ? 'Yes' : 'No'}`,
  ].join('\n')
  return { tour, message }
}

form.addEventListener('submit', (event) => {
  event.preventDefault()
  const enquiry = prepareEnquiry()
  if (!enquiry) return
  const url = `https://wa.me/917011516551?text=${encodeURIComponent(enquiry.message)}`
  window.open(url, '_blank', 'noopener,noreferrer')
  setStatus('Press Send in WhatsApp to complete your enquiry.', 'success')
})

byId('emailLead').addEventListener('click', () => {
  const enquiry = prepareEnquiry()
  if (!enquiry) return
  const subject = encodeURIComponent(`UK India holiday enquiry – ${enquiry.tour}`)
  const body = encodeURIComponent(enquiry.message)
  window.location.href = `mailto:info@probestentours.com?subject=${subject}&body=${body}`
  setStatus('Send the prepared message from your email app to complete your enquiry.', 'success')
})
