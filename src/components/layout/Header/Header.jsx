import React from 'react'
import SiteNavigation from '../../navigation/SiteNavigation'
import { planMyTourHref } from '../../../data/homeLandingData.js'
import Icon from '../../common/Icon/Icon'
export default function Header({ home, scrolled, whatsapp, maps, asset, pathname }) {
  return <header className={!home || scrolled ? 'site-header is-solid' : 'site-header'}>
        <div className="utility"><div className="wrap utility-inner">
          <a className="utility-phone" href="tel:+917011516551"><Icon name="phone" size={15} /> +91 70115 16551</a>
          <div className="utility-links">
            <a className="utility-about" href="/about-us/">About us</a>
            <a href={whatsapp} rel="noreferrer"><Icon name="chat" size={15} /> WhatsApp support</a>
            <a href={maps} aria-label="Office in Rohini, New Delhi"><Icon name="pin" size={15} /> <span>Our office</span></a>
          </div>
        </div></div>
        <div className="navigation"><div className="wrap nav-inner">
          <a className="brand header-brand" href="/" aria-label="Pro Besten Tours home">
            <img src={asset('brand.webp')} alt="" width="85" height="64" />
            <span className="brand-wordmark">Pro Besten <span>Tours</span></span>
          </a>
          <SiteNavigation Icon={Icon} pathname={pathname} />
          <a className="btn nav-cta" href={planMyTourHref()}>Plan My Tour <Icon name="diagonal" size={13} /></a>
        </div></div>
        <div className="scroll-progress" aria-hidden="true" />
      </header>
}
