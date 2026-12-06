import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/indian-tour/festive-tours/content.js'

export default function PageFestiveTours(props) {
  return <TravelSection {...props} content={content} />
}
