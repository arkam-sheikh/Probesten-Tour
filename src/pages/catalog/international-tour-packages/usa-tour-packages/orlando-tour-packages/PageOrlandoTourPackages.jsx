import React from 'react'
import TravelSection from '../../../../travel/TravelSection'
import content from '../../../../../data/catalog/international-tour-packages/usa-tour-packages/orlando-tour-packages/content.js'

export default function PageOrlandoTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
