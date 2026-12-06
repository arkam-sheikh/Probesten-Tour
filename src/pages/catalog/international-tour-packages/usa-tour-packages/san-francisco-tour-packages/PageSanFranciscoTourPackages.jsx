import React from 'react'
import TravelSection from '../../../../travel/TravelSection'
import content from '../../../../../data/catalog/international-tour-packages/usa-tour-packages/san-francisco-tour-packages/content.js'

export default function PageSanFranciscoTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
