import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/europe-tour-packages/content.js'

export default function PageEuropeTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
