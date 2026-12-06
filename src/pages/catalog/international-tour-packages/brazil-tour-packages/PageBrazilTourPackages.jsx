import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/brazil-tour-packages/content.js'

export default function PageBrazilTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
