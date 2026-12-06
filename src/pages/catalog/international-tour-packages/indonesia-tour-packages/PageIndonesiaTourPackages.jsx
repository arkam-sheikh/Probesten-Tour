import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/indonesia-tour-packages/content.js'

export default function PageIndonesiaTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
