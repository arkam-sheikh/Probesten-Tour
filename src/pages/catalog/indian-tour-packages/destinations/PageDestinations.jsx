import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/indian-tour-packages/destinations/content.js'

export default function PageDestinations(props) {
  return <TravelSection {...props} content={content} />
}
