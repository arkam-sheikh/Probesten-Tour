import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/thailand-tour-packages/content.js'

export default function PageThailandTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
