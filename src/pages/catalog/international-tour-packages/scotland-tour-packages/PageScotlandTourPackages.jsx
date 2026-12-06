import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/scotland-tour-packages/content.js'

export default function PageScotlandTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
