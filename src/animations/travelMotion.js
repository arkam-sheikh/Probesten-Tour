import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function mountTravelMotion(root) {
  gsap.registerPlugin(ScrollTrigger)
  const media = gsap.matchMedia()
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const hero = root.querySelector('.hero')
    gsap.to(root, {
      '--drift': '26px',
      ease: 'none',
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.55 },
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
