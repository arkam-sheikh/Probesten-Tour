const whatsapp = 'https://wa.me/917011516551'
const fallback = 'Custom India itinerary / Not decided'

export function mountUkTour(root) {
  const controller = new AbortController()
  const listen = (el, name, run) => el?.addEventListener(name, run, { signal: controller.signal })
  const byId = (id) => root.querySelector('#' + id)
  const form = byId('leadForm')
  const tour = byId('leadTour')
  const year = byId('leadYear')
  const status = byId('formStatus')
  const review = byId('uk-enquiry-review')
  const cards = [...root.querySelectorAll('.uk-tour-card')]
  const filters = [...root.querySelectorAll('.uk-filter')]
  const tabs = [...root.querySelectorAll('#itineraries [role="tab"]')]
  const now = new Date().getFullYear()

  year.replaceChildren(new Option('Choose year', ''))
  for (let n = now; n <= now + 3; n++) year.add(new Option(String(n), String(n)))
  byId('formPrimary').disabled = false

  function updateFilter(active) {
    let count = 0
    for (const card of cards) {
      card.hidden = active.dataset.filter !== 'all' && !card.dataset.categories.split(' ').includes(active.dataset.filter)
      if (!card.hidden) count++
    }
    for (const item of filters) item.setAttribute('aria-pressed', String(item === active))
    byId('tourCount').textContent = count + ' tour idea' + (count === 1 ? '' : 's')
    byId('emptyTours').hidden = count > 0
  }

  function updateTab(active) {
    for (const item of tabs) {
      item.setAttribute('aria-selected', String(item === active))
      item.tabIndex = item === active ? 0 : -1
      byId(item.getAttribute('aria-controls')).hidden = item !== active
    }
  }

  for (const item of filters) listen(item, 'click', () => updateFilter(item))
  tabs.forEach((item, index) => {
    listen(item, 'click', () => updateTab(item))
    listen(item, 'keydown', (event) => {
      const changes = { ArrowRight: 1, ArrowLeft: -1, Home: -index, End: tabs.length - 1 - index }
      if (!Object.hasOwn(changes, event.key)) return
      event.preventDefault()
      const next = tabs[(index + changes[event.key] + tabs.length) % tabs.length]
      updateTab(next)
      next.focus()
    })
  })

  listen(root, 'click', (event) => {
    const quote = event.target.closest('[data-open-modal]')
    if (quote) {
      const name = quote.dataset.openModal
      tour.value = [...tour.options].some(option => option.value === name) ? name : fallback
      review.hidden = true
    }
    const packageLink = event.target.closest('a[href^="#pkg-"]')
    if (packageLink && byId(packageLink.hash.slice(1))?.hidden && filters[0]) updateFilter(filters[0])
  })

  listen(form, 'input', () => {
    review.hidden = true
    status.textContent = ''
  })

  listen(form, 'submit', (event) => {
    event.preventDefault()
    status.textContent = ''
    review.hidden = true
    const fields = new FormData(form)
    const get = (key) => String(fields.get(key) || '').trim()
    const phone = get('phone').replace(/[\s().-]/g, '')
    if (!get('name') || !/^\+?[0-9]{8,15}$/.test(phone)) {
      const missingName = !get('name')
      status.textContent = missingName ? 'Please enter your full name.' : 'Please enter a valid phone number with its country code.'
      byId(missingName ? 'leadName' : 'leadPhone').focus()
      return
    }

    const message = [
      'Hello ProBesten Tours, I would like a personalised India tour quote from the UK.',
      'Tour: ' + get('tour'), 'Travel date: ' + get('month') + ' ' + get('year'),
      'Travellers: ' + get('travellers'), 'Trip length: ' + get('duration'),
      'Budget per person: ' + get('budget'), 'UK departure: ' + get('airport'),
      'Flights: ' + get('flights'), 'Travel style: ' + get('style'),
      'Name: ' + get('name'), 'Email: ' + get('email'), 'Phone: ' + phone,
      'Notes: ' + (get('notes') || 'None'),
      'Marketing opt-in: ' + (fields.has('marketing') ? 'Yes' : 'No'),
    ].join('\n')
    byId('uk-whatsapp-enquiry').href = whatsapp + '?text=' + encodeURIComponent(message)
    byId('uk-email-enquiry').href = 'mailto:info@probestentours.com?subject=' + encodeURIComponent('UK India holiday enquiry') + '&body=' + encodeURIComponent(message)
    review.hidden = false
    status.textContent = 'Your enquiry is ready. Choose WhatsApp or email to send it.'
    byId('uk-whatsapp-enquiry').focus()
  })

  return () => controller.abort()
}
