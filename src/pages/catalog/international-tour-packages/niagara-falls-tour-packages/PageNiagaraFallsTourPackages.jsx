import React from 'react'
import TravelSection from '../../../travel/TravelSection'
import content from '../../../../data/catalog/international-tour-packages/niagara-falls-tour-packages/content.js'

export default function PageNiagaraFallsTourPackages(props) {
  return <TravelSection {...props} content={content} />
}
