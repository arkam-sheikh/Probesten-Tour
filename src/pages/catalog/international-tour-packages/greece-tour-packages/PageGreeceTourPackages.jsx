import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/greece-tour-packages/content.js'

export default function PageGreeceTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
