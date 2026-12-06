// Motion is progressive enhancement: no element is hidden before JS or before it enters view.
const subjects = [
  '[data-reveal]', '[data-photo-card]', 'h2', '.trip-grid > *', '.money-topics > *',
  '.offer-grid > *', '.specials-grid > *', '.trust-review-rail > *',
  '.ideas-grid > *', '.service-grid > *', '.section-links li',
  '.faq-list details', '.home-landing section article', '.destination-quote-details article',
].join(',')

export function mountSiteMotion(root) {
  const main = root?.querySelector('main')
  if (!main || !window.IntersectionObserver || !Element.prototype.animate) return () => {}

  const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
  const effects = new Map()
  const seen = new WeakSet()
  let intersection
  let changes
  let frame = 0

  function cancelEffects() {
    for (const effect of effects.values()) effect.cancel()
    effects.clear()
  }

  function focusChanged(event) {
    for (const [element, effect] of effects) {
      if (element.contains(event.target)) effect.cancel()
    }
  }

  function enter(entries) {
    if (preference.matches) return
    const distance = window.matchMedia('(max-width: 680px)').matches ? 13 : 19
    const batches = new Map()
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue
      intersection.unobserve(target)
      seen.add(target)
      if (target.matches(':focus-within, :target') || target.querySelector(':target')) continue
      const parent = target.parentElement
      const order = batches.get(parent) || 0
      batches.set(parent, order + 1)
      const effect = target.animate([
        { opacity: 0.66, translate: '0 ' + distance + 'px' },
        { opacity: 1, translate: '0 0' },
      ], {
        duration: 420,
        fill: 'backwards',
        delay: Math.min(2, order) * 45,
        easing: 'cubic-bezier(.2,.75,.3,1)',
      })
      effects.set(target, effect)
      function done() { if (effects.get(target) === effect) effects.delete(target) }
      effect.onfinish = done
      effect.oncancel = done
    }
  }

  function scan() {
    frame = 0
    for (const element of main.querySelectorAll(subjects)) {
      if (seen.has(element) || element.parentElement?.closest(subjects)) continue
      if (element.closest('.hero,.destination-intro,.home-landing-intro,[hidden],[role="dialog"]')) continue
      const bounds = element.getBoundingClientRect()
      if (!bounds.width || !bounds.height) continue
      if (bounds.top <= window.innerHeight * .86) {
        seen.add(element)
        intersection.unobserve(element)
      } else intersection.observe(element)
    }
  }

  function start() {
    intersection?.disconnect()
    changes?.disconnect()
    cancelAnimationFrame(frame)
    cancelEffects()
    if (preference.matches) return
    intersection = new IntersectionObserver(enter, { rootMargin: '0px 0px -56px 0px' })
    scan()
    if (window.MutationObserver) {
      changes = new MutationObserver(() => {
        if (!frame) frame = requestAnimationFrame(scan)
      })
      changes.observe(main, { childList: true, subtree: true })
    }
  }

  start()
  preference.addEventListener('change', start)
  main.addEventListener('focusin', focusChanged)
  return () => {
    preference.removeEventListener('change', start)
    main.removeEventListener('focusin', focusChanged)
    intersection?.disconnect()
    changes?.disconnect()
    cancelAnimationFrame(frame)
    cancelEffects()
  }
}
