import React, { useEffect, useRef, useState } from 'react'
import { navItems } from '../../data/siteNavigationData'
import './siteNavigation.css'

const menuPhotos = {
  '/international-tour-packages/': 'venice.jpg',
  '/international-tour-packages/asia-tour-packages/': 'japan-blossom.webp',
  '/international-tour-packages/europe-tour-packages/': 'alps.webp',
  '/international-tour-packages/africa-tour-packages/': 'safari.jpg',
  '/international-holidays-tour-packages/': 'maldives-feature.webp',
  '/indian-tour-packages/': 'rajasthan.jpg',
  '/indian-tour-packages/destinations/': 'kerala.jpg',
  '/uk-ppc/': '/images/destinations/agra/taj-mahal-uk-mobile.webp',
}

export function childrenOf(node) {
  return node?.groups || node?.items || []
}

function isInSection(node, pathname) {
  return node.href?.replace(/\/$/, '') === pathname || childrenOf(node).some((child) => isInSection(child, pathname))
}

function LinkList({ items, Icon, onNavigate }) {
  return <ul className="menu-destinations">
    {items.map((item) => <li key={item.href}>
      <a href={item.href} onClick={onNavigate}>{item.icon && <Icon name={item.icon} size={17} />}<span>{item.label}</span><Icon name="right" size={15} /></a>
    </li>)}
  </ul>
}

function MenuContents({ items, Icon }) {
  const direct = items.filter((item) => !childrenOf(item).length)
  return <>
    {direct.length > 0 && <LinkList items={direct} Icon={Icon} />}
    {items.filter((item) => childrenOf(item).length).map((item) => <section className="menu-subgroup" key={item.href}>
      <h3><a href={item.href}>{item.label} <Icon name="right" size={15} /></a></h3>
      <MenuContents items={childrenOf(item)} Icon={Icon} />
    </section>)}
  </>
}

export default function SiteNavigation({ Icon, pathname }) {
  const root = useRef(null)
  const panel = useRef(null)
  const toggle = useRef(null)
  const drawer = useRef(null)
  const buttons = useRef([])
  const closeTimer = useRef(null)
  const [open, setOpen] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [section, setSection] = useState(null)
  const active = navItems.findIndex((item) => isInSection(item, pathname))
  const item = navItems[open?.index]
  const groups = childrenOf(item)
  const hasPanel = (group) => childrenOf(group).length || group.menuLinks?.length
  const hasCategories = groups.some(hasPanel)
  const category = hasCategories ? groups[section] : null
  const overview = category || item
  const showGuide = hasCategories && !category
  const overviewHref = overview?.href
  const photo = menuPhotos[overviewHref]

  useEffect(() => {
    if (overviewHref) {
      panel.current.scrollTop = 0
      if (mobileOpen) drawer.current.scrollTop = 0
    }
  }, [overviewHref, mobileOpen])

  useEffect(() => {
    if (open?.mode === 'activation') panel.current?.focus({ preventScroll: true })
  }, [open])

  const openIndex = open?.index
  useEffect(() => {
    if (openIndex === undefined && !mobileOpen) return
    function closeNavigation() {
      setOpen(null)
      setMobileOpen(false)
    }
    function dismiss(event) {
      if (!root.current.contains(event.target)) closeNavigation()
    }
    function escape(event) {
      if (event.key !== 'Escape') return
      if (root.current.contains(document.activeElement)) {
        event.preventDefault()
        const trigger = mobileOpen ? toggle.current : buttons.current[openIndex]
        trigger?.focus({ preventScroll: true })
      }
      closeNavigation()
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [openIndex, mobileOpen])

  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  useEffect(() => {
    const inline = window.matchMedia('(min-width: 1180px)')
    function resetNavigation() {
      setOpen(null)
      setMobileOpen(false)
    }
    inline.addEventListener('change', resetNavigation)
    return () => inline.removeEventListener('change', resetNavigation)
  }, [])

  function reveal(index, mode) {
    window.clearTimeout(closeTimer.current)
    if (index !== open?.index) setSection(null)
    setOpen({ index, mode })
  }

  return <nav ref={root} className="site-menu" aria-label="Main navigation"
    onPointerEnter={() => window.clearTimeout(closeTimer.current)}
    onPointerLeave={(event) => {
      if (event.pointerType !== 'mouse') return
      closeTimer.current = window.setTimeout(() => {
        setOpen((current) => current?.mode === 'hover' ? null : current)
      }, 150)
    }}
    onBlur={(event) => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
        setOpen(null)
        setMobileOpen(false)
      }
    }}>
    <button type="button" className="site-menu-toggle" ref={toggle} aria-controls="site-menu-content"
      aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen}
      onClick={() => {
        setOpen(null)
        setMobileOpen(!mobileOpen)
      }}>
      <Icon name={mobileOpen ? 'close' : 'menu'} size={19} />
    </button>
    <div id="site-menu-content" className="site-menu-drawer" ref={drawer} data-open={mobileOpen} data-section={Boolean(item)}>
      <button type="button" className="site-menu-back" onClick={() => {
        const previousButton = buttons.current[openIndex]
        setOpen(null)
        requestAnimationFrame(() => previousButton?.focus())
      }}><Icon name="left" size={16} /> All menus</button>
    <div className="site-menu-rail">
      <ul className="site-menu-tabs">
        {navItems.map((entry, index) => <li key={entry.href}>
          <button type="button" className="site-menu-tab" ref={(element) => { buttons.current[index] = element }}
            aria-controls="site-menu-panel" aria-expanded={open?.index === index}
            data-highlight={active === index}
            onPointerEnter={(event) => {
              if (!mobileOpen && event.pointerType === 'mouse' && open?.index !== index) reveal(index, 'hover')
            }}
            onClick={() => {
              if (open?.index === index && open.mode === 'activation') setOpen(null)
              else reveal(index, 'activation')
            }}
            onKeyDown={(event) => {
              if (event.key !== 'ArrowDown') return
              event.preventDefault()
              reveal(index, 'activation')
            }}>
            {entry.label}<span className="site-menu-caret" aria-hidden="true" />
          </button>
        </li>)}
      </ul>
    </div>
    <div ref={panel} id="site-menu-panel" className="site-menu-panel" tabIndex={-1} hidden={!item}
      aria-label={item?.label}>
      {item && <div className={hasCategories ? 'site-menu-layout has-categories' : 'site-menu-layout'}>
        {hasCategories && <ul className="menu-categories" aria-label={item.label}>
          {groups.map((group, index) => <li key={group.href}>
            {hasPanel(group)
              ? <button type="button" aria-pressed={section === index}
                  onPointerEnter={(event) => { if (event.pointerType === 'mouse') setSection(index) }}
                  onClick={() => setSection(index)}>
                  <Icon name={group.icon || item.icon} size={18} /><span>{group.label}</span><Icon name="right" size={16} />
                </button>
              : <a href={group.href}><Icon name={group.icon || item.icon} size={18} /><span>{group.label}</span><Icon name="diagonal" size={15} /></a>}
          </li>)}
        </ul>}
        <div className="site-menu-content" key={overview.href}>
          <div className="site-menu-heading">
            <h2><Icon name={overview.icon || item.icon} size={21} />{overview.label}</h2>
            <a href={overview.href}>View all <Icon name="right" size={16} /></a>
          </div>
          <div className="site-menu-body" data-photo={Boolean(photo)} data-guide={showGuide}>
            <div>
              {showGuide
                ? <p className="site-menu-guide">{item === navItems[0] ? 'Choose a region to see its destinations.' : 'Choose a category to browse its tours.'}</p>
                : overview.menuLinks
                  ? <LinkList items={overview.menuLinks} Icon={Icon} onNavigate={() => { setOpen(null); setMobileOpen(false) }} />
                  : <MenuContents items={childrenOf(overview)} Icon={Icon} />}
            </div>
            {photo && <div className="site-menu-photo" aria-hidden="true" style={{ backgroundImage: `url("${photo.startsWith('/') ? photo : '/travel/' + photo}")` }} />}
          </div>
        </div>
      </div>}
    </div>
    </div>
  </nav>
}
