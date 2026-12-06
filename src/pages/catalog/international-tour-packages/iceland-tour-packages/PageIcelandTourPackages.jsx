import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/iceland-tour-packages/content.js'

export default function PageIcelandTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
