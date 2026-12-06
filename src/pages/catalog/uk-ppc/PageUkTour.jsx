import React, { useEffect, useRef } from 'react'
import markup from './content.html?raw'
import { mountUkTour } from './interactions'

export default function PageUkTour() {
  const page = useRef(null)

  useEffect(() => mountUkTour(page.current), [])

  return <>
    <link rel="stylesheet" href="/uk-ppc/campaign-integrated.css" precedence="uk-tour" />
    <main id="main" className="uk-campaign" ref={page} dangerouslySetInnerHTML={{ __html: markup }} />
  </>
}
