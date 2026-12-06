import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-holidays/last-minute-deals-and-offers/content.js'

export default function PageLastMinuteDealsAndOffers(props) {
  return <TravelSection {...props} content={content} />
}
