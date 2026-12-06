import React from 'react'
import TravelSection from '../../../../travel/TravelSection'
import content from '../../../../../data/catalog/international-tour-packages/usa-tour-packages/las-vegas-tour-packages/content.js'

export default function PageLasVegasTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
