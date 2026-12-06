import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/indian-tour/adventure-tour/content.js'

export default function PageAdventureTour(props) {
  return <TravelSection {...props} content={content} />
}
