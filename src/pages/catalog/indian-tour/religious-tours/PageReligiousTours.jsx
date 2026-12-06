import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/indian-tour/religious-tours/content.js'

export default function PageReligiousTours(props) {
  return <TravelSection {...props} content={content} />
}
