import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/tour-packages-from-mumbai/content.js'

export default function PageTourPackagesFromMumbai(props) {
  return <TravelSection {...props} content={content} />
}
