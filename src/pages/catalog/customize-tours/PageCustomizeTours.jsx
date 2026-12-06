import React from 'react'
import TravelSection from '../../travel/TravelSection'
import content from '../../../data/catalog/customize-tours/content.js'

export default function PageCustomizeTours(props) {
  return <TravelSection {...props} content={content} />
}
