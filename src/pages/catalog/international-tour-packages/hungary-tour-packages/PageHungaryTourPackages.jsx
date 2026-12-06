import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/hungary-tour-packages/content.js'

export default function PageHungaryTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
