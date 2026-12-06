import React from 'react'
import TravelSection from '../../travel/TravelSection'
import content from '../../../data/catalog/cruise/content.js'

export default function PageCruise(props) {
  return <TravelSection {...props} content={content} />
}
