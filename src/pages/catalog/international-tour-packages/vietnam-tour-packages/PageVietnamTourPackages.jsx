import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/vietnam-tour-packages/content.js'

export default function PageVietnamTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
