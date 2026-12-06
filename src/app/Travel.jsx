import React, { useEffect, useRef, useState } from 'react'
import { TravelFooter } from '../components/travel/TravelResources'
import Icon from '../components/common/Icon/Icon'
import Header from '../components/layout/Header/Header'
import Home from '../pages/Home/Home'
import EnquiryDialog from '../components/forms/EnquiryDialog/EnquiryDialog'
import { routePages } from '../routes/publicRoutes'
import { navAliases, navItems } from '../data/siteNavigationData'
import { editorialRoutes } from '../data/editorialRoutes'
import TravelSection, { findSection } from '../pages/travel/TravelSection'
import PrivacyPolicy from '../pages/legal/PrivacyPolicy'
import TermsAndConditions from '../pages/legal/TermsAndConditions'

const asset = (file) => '/travel/' + file
const whatsapp = 'https://wa.me/917011516551'
const maps = 'https://share.google/P1wa2DTN5YTwk07Ut'
export default function Travel({ url = globalThis.location?.pathname || '/' }) {
  const requestedPath = url.toLowerCase().replace(/\/$/, '')
  const pathname = (navAliases[requestedPath + '/'] || requestedPath).replace(/\/$/, '')
  const home = ['', '/travel', '/index.html'].includes(pathname)
  const privacy = pathname === '/privacy-policy'
  const terms = pathname === '/terms-and-conditions'
  const trail = home ? null : findSection(navItems, pathname) || findSection(editorialRoutes, pathname)
  const RoutePage = routePages[trail?.at(-1).href] || TravelSection
  const [introVisible, setIntroVisible] = useState(home && typeof window !== 'undefined' && !window.location.hash)
  const [finder, setFinder] = useState({})
  const [scrolled, setScrolled] = useState((globalThis.scrollY || 0) > 25)
  const [review, setReview] = useState(null)
  const [panel, setPanel] = useState(null)
  const [request, setRequest] = useState({})
  const page = useRef(null)
  const dialog = useRef(null)
  const reviewHeading = useRef(null)
  useEffect(() => {
    if (!home || window.location.hash) return
    const timer = window.setTimeout(() => setIntroVisible(false), 2000)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (panel && !dialog.current.open) dialog.current.showModal()
    if (!panel && dialog.current.open) dialog.current.close()
  }, [panel])

  useEffect(() => {
    if (review) reviewHeading.current?.focus()
  }, [review])

  useEffect(() => {
    if (!home) return
    const root = page.current
    const pointer = root.querySelector('.travel-pointer')
    const hero = root.querySelector('.hero')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    function resetHero() {
      hero.style.removeProperty('--hero-pointer-x')
      hero.style.removeProperty('--hero-pointer-y')
    }

    function hidePointer() {
      pointer.removeAttribute('data-active')
      resetHero()
    }

    function movePointer(event) {
      if (reducedMotion.matches || event.pointerType === 'touch') return
      const { clientX, clientY, target } = event
      pointer.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`
      pointer.toggleAttribute('data-interactive', Boolean(target.closest('a, button, input, select, textarea, summary')))
      pointer.setAttribute('data-active', '')
      if (hero.contains(target)) {
        const bounds = hero.getBoundingClientRect()
        hero.style.setProperty('--hero-pointer-x', `${(0.5 - (clientX - bounds.left) / bounds.width) * 64}px`)
        hero.style.setProperty('--hero-pointer-y', `${(0.5 - (clientY - bounds.top) / bounds.height) * 36}px`)
      }
    }

    root.addEventListener('pointermove', movePointer, { passive: true })
    root.addEventListener('pointerleave', hidePointer)
    hero.addEventListener('pointerleave', resetHero)
    window.addEventListener('blur', hidePointer)
    reducedMotion.addEventListener('change', hidePointer)
    return () => {
      root.removeEventListener('pointermove', movePointer)
      root.removeEventListener('pointerleave', hidePointer)
      hero.removeEventListener('pointerleave', resetHero)
      window.removeEventListener('blur', hidePointer)
      reducedMotion.removeEventListener('change', hidePointer)
      hidePointer()
    }
  }, [])

  useEffect(() => {
    if (!home || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let stopped = false
    let cleanup
    import('../animations/travelMotion').then(({ mountTravelMotion }) => {
      if (!stopped) cleanup = mountTravelMotion(page.current)
    }).catch(() => {
      // The travel site remains usable without scroll effects.
    })
    return () => { stopped = true; cleanup?.() }
  }, [])

  useEffect(() => {
    const root = document.documentElement
    let frame = 0
    function update() {
      setScrolled(window.scrollY > 25)
      const distance = root.scrollHeight - window.innerHeight
      root.style.setProperty('--scroll', distance > 0 ? Math.min(1, window.scrollY / distance) : 0)
    }
    function onScroll() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!window.location.hash) return
    const target = document.getElementById(window.location.hash.slice(1))
    target?.scrollIntoView({ behavior: 'instant' })
  }, [])

  function openQuote(fields = {}) {
    setReview(null)
    setRequest({ ...finder, ...fields })
    setPanel('quote')
  }

  function sendQuote(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const message = ['Hi Pro Besten Tours! I’d like a holiday quote.', ...[...fields].filter(([, value]) => value.trim()).map(([label, value]) => label + ': ' + value.trim())].join('\n')
    setReview(message)
  }

  return (
    <>
    {home && <div className="travel-intro" data-visible={introVisible} role="status" aria-hidden={!introVisible}>
      <img src={asset('brand.webp')} alt="Loading Pro Besten Tours" fetchPriority="high" />
    </div>}
    <div className={home ? 'travel travel-home' : 'travel'} id="top" ref={page} inert={introVisible}>
      {home && <div className="travel-pointer" aria-hidden="true"><Icon name="compass" size={26} /></div>}
      <a className="skip" href="#main">Skip to content</a>
      <Header {...{ home, scrolled, whatsapp, maps, asset, pathname, openQuote }} />

      {home ? <Home {...{ Icon, asset, introVisible, openQuote, setFinder, setPanel, maps }} /> : privacy ? <PrivacyPolicy /> : terms ? <TermsAndConditions /> : <RoutePage trail={trail} Icon={Icon} onQuote={openQuote} />}

      <TravelFooter asset={asset} Icon={Icon} maps={maps} whatsapp={whatsapp} onQuote={openQuote}
        showImageSources={Boolean(trail && !['/about-us', '/contact-us', '/image-sources'].includes(pathname))} />

      <EnquiryDialog {...{ dialog, setPanel, panel, request, review, reviewHeading, setReview, whatsapp, sendQuote, openQuote }} />
    </div>
    </>
  )
}
