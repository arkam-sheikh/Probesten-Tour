import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/georgia-tour-packages/content.js'

export default function PageGeorgiaTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
