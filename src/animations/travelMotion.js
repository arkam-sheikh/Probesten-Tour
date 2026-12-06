import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function mountTravelMotion(root) {
  gsap.registerPlugin(ScrollTrigger)
  const media = gsap.matchMedia()
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const hero = root.querySelector('.hero')
    const cardRows = '.trip-grid,.money-topics,.offer-grid,.specials-grid,.trust-review-rail,.ideas-grid'
    const elements = root.querySelectorAll('[data-reveal],' + cardRows)
    gsap.to(root, {
      '--drift': '105px',
      ease: 'none',
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.55 },
    })

    elements.forEach((element) => {
      if (element.getBoundingClientRect().top < window.innerHeight) return
      const cards = element.matches(cardRows)
        ? [...element.children]
        : [element]
      gsap.fromTo(cards, { y: 18, opacity: 0.68 }, {
        y: 0, opacity: 1, duration: 0.7, stagger: 0.065, ease: 'power2.out',
        clearProps: 'transform,opacity', immediateRender: false,
        scrollTrigger: { trigger: element, start: 'top 92%', once: true },
      })
    })

    const host = root.querySelector('.travel-globe')
    if (!host || !window.WebGL2RenderingContext) return
    let disposed = false
    let scheduled = false
    let disposeGlobe
    const trigger = ScrollTrigger.create({
      trigger: host, start: 'top bottom', end: 'bottom top',
      onEnter: load, onEnterBack: load,
    })

    async function load() {
      if (scheduled || !host.clientWidth) return
      scheduled = true
      try {
        const { mountGlobe } = await import('./travelGlobe')
        if (!disposed) disposeGlobe = mountGlobe(host, ScrollTrigger)
      } catch {
        // The background stays visible when WebGL is unavailable.
      }
    }

    if (trigger.isActive) load()
    return () => { disposed = true; disposeGlobe?.() }
  }, root)
  return () => media.revert()
}
