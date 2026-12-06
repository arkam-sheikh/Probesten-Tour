import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/tour-packages-from-ahmedabad/content.js'

export default function PageTourPackagesFromAhmedabad(props) {
  return <TravelSection {...props} content={content} />
}
