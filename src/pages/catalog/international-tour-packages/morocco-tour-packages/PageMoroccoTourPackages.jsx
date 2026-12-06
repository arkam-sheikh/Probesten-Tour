import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/morocco-tour-packages/content.js'

export default function PageMoroccoTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
