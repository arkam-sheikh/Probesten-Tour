import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/south-africa-tour-packages/content.js'

export default function PageSouthAfricaTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
