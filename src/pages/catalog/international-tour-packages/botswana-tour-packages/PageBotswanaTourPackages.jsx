import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/botswana-tour-packages/content.js'

export default function PageBotswanaTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
