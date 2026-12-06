import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/south-america-tour-packages/content.js'

export default function PageSouthAmericaTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
