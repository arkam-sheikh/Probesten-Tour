import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/scandinavia-tour-packages/content.js'

export default function PageScandinaviaTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
