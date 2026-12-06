import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/departure-cities/content.js'

export default function PageDepartureCities(props) {
  return <TravelSection {...props} content={content} />
}
