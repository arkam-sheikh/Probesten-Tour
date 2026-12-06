import React from 'react'
import TravelSection from '../../travel/TravelSection'
import content from '../../../data/catalog/domestic-cruise-packages/content.js'

export default function PageDomesticCruisePackages(props) {
  return <TravelSection {...props} content={content} />
}
