import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tours/customized-tour-packages/content.js'

export default function PageCustomizedTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
