import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/bali-tour-packages/content.js'

export default function PageBaliTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
