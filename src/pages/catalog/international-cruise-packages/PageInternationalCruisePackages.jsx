import React from 'react'
import TravelSection from '../../travel/TravelSection'
import content from '../../../data/catalog/international-cruise-packages/content.js'

export default function PageInternationalCruisePackages(props) {
  return <TravelSection {...props} content={content} />
}
