import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/denmark-tour-packages/content.js'

export default function PageDenmarkTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
