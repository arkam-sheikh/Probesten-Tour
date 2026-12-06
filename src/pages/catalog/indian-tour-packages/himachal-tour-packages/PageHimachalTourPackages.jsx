import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/indian-tour-packages/himachal-tour-packages/content.js'

export default function PageHimachalTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
