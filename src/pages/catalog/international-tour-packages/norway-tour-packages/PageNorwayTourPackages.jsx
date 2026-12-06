import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/norway-tour-packages/content.js'

export default function PageNorwayTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
