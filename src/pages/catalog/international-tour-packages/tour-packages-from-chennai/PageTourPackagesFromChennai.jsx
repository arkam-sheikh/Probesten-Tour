import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/tour-packages-from-chennai/content.js'

export default function PageTourPackagesFromChennai(props) {
  return <TravelSection {...props} content={content} />
}
