import React from 'react'
import TravelSection from '../../travel/TravelSection'
import content from '../../../data/catalog/indian-tour-packages/content.js'

export default function PageIndianTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
