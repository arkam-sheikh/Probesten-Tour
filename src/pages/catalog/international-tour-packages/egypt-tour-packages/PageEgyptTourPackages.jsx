import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/egypt-tour-packages/content.js'

export default function PageEgyptTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
