import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-holidays/international-seasonal-tour-packages/content.js'

export default function PageInternationalSeasonalTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
