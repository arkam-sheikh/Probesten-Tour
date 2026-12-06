import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/peru-tour-packages/content.js'

export default function PagePeruTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
