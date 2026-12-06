import React from 'react'
import TravelSection from '../../../../travel/TravelSection'
import content from '../../../../../data/catalog/international-tour-packages/canada-tour-packages/toronto-tour-packages/content.js'

export default function PageTorontoTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
