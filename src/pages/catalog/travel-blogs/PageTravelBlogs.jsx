import React from 'react'
import TravelSection from '../../travel/TravelSection'
import content from '../../../data/catalog/travel-blogs/content.js'

export default function PageTravelBlogs(props) {
  return <TravelSection {...props} content={content} />
}
