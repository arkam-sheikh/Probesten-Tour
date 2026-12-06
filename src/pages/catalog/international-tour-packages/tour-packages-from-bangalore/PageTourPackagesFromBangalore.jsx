import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/tour-packages-from-bangalore/content.js'

export default function PageTourPackagesFromBangalore(props) {
  return <TravelSection {...props} content={content} />
}
