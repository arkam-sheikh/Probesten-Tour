import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/turkey-tour-packages/content.js'

export default function PageTurkeyTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
