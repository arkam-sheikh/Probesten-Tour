import React from 'react'
import TravelSection from '../../../../travel/TravelSection'
import content from '../../../../../data/catalog/international-tour-packages/usa-tour-packages/washington-dc-tour-packages/content.js'

export default function PageWashingtonDcTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
