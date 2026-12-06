import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/italy-tour-packages/content.js'

export default function PageItalyTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
