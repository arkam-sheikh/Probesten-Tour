import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/spain-tour-packages/content.js'

export default function PageSpainTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
