import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/usa-tour-packages/content.js'

export default function PageUsaTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
