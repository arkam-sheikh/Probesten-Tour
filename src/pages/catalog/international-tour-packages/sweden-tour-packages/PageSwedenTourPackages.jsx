import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/sweden-tour-packages/content.js'

export default function PageSwedenTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
