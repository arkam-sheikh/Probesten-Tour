import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/germany-tour-packages/content.js'

export default function PageGermanyTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
