import React from 'react'
import TravelSection from '../../travel/TravelSection'
import content from '../../../data/catalog/travel-safety-insurance/content.js'

export default function PageTravelSafetyInsurance(props) {
  return <TravelSection {...props} content={content} />
}
