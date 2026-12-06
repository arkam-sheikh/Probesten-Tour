import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/tour-packages-from-kolkata/content.js'

export default function PageTourPackagesFromKolkata(props) {
  return <TravelSection {...props} content={content} />
}
