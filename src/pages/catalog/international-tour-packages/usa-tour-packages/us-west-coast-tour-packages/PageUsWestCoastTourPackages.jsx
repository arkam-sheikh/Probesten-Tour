import React from 'react'
import TravelSection from '../../../../travel/TravelSection'
import content from '../../../../../data/catalog/international-tour-packages/usa-tour-packages/us-west-coast-tour-packages/content.js'

export default function PageUsWestCoastTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
