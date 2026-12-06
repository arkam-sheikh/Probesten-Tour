import React from 'react'
import TravelSection from '../../travel/TravelSection'
import content from '../../../data/catalog/travel-news/content.js'

export default function PageTravelNews(props) {
  return <TravelSection {...props} content={content} />
}
