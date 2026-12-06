import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/indian-tour-packages/rajasthan-tour-packages/content.js'

export default function PageRajasthanTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
