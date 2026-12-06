import React from 'react'
import TravelSection from '../../../../travel/TravelSection'
import content from '../../../../../data/catalog/international-tour-packages/usa-tour-packages/us-east-coast-tour-packages/content.js'

export default function PageUsEastCoastTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
