import React from 'react'
import TravelSection from '../../../../travel/TravelSection'
import content from '../../../../../data/catalog/international-tour-packages/usa-tour-packages/miami-tour-packages/content.js'

export default function PageMiamiTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
