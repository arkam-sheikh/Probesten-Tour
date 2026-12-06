import React from 'react'
import TravelSection from '../../travel/TravelSection'
import content from '../../../data/catalog/travel-insurance/content.js'

export default function PageTravelInsurance(props) {
  return <TravelSection {...props} content={content} />
}
