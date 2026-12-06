import React from 'react'
import TravelSection from '../../travel/TravelSection'
import content from '../../../data/catalog/blogs/content.js'

export default function PageBlogs(props) {
  return <TravelSection {...props} content={content} />
}
