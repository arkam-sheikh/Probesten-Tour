import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/americas-tour-packages/content.js'

export default function PageAmericasTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
