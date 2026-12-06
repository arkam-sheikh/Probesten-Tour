import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/tour-packages-from-hyderabad/content.js'

export default function PageTourPackagesFromHyderabad(props) {
  return <TravelSection {...props} content={content} />
}
