import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-holidays/more-honeymoon-destinations/content.js'

export default function PageMoreHoneymoonDestinations(props) {
  return <TravelSection {...props} content={content} />
}
