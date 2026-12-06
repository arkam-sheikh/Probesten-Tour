import React from 'react'
import TravelSection from '../../travel/TravelSection'
import content from '../../../data/catalog/visa-services/content.js'

export default function PageVisaServices(props) {
  return <TravelSection {...props} content={content} />
}
