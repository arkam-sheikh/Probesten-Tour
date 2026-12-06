import React from 'react'
import photographs from '../../../data/photographs.json'
import banners from '../../../data/bannerPhotographs.json'
import upgrades from '../../../data/heroUpgrades.json'
import verified from '../../../data/verifiedPhotographs.json'
import { imageQualityCredits } from '../../../data/imageQuality'
import cardPhotoLibrary from '../../../data/cardPhotoLibrary.json'
import dubai from '../../../data/catalog/international-tour-packages/dubai-tour-packages/content'

const campaign = Object.fromEntries([
  ['Golden Temple in Amritsar', 'Golden_Temple_Amritsar_Gurudwara_(cropped).jpg', 'Shubhashish', '4.0'],
  ['Dhamek Stupa in Sarnath', 'Dhamek_Stupa,_Sarnath.jpg', 'GONG JIE', '3.0'],
  ['Gateway of India from Mumbai Harbour', 'Gateway_of_India,_Mumbai,_India.jpg', 'ShadesofIndia', '4.0'],
  ['City Palace on Lake Pichola in Udaipur', 'City_Palace_by_lake_Pichola,_Udaipur.jpg', 'tommy', '2.0'],
  ['Brihadeeswara Temple in Thanjavur', 'Thanjavur_Brihadeeswara_Temple.JPG', 'Aravindreddy.d', '3.0'],
].map(([label, file, artist, version]) => [label, {
  source: 'https://commons.wikimedia.org/wiki/File:' + file,
  artist,
  license: 'CC BY-SA ' + version,
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/' + version + '/',
  changes: 'Resized or cropped for display on the UK campaign page.',
}]))

const assigned = {
  'Dubai skyline at sunset': { ...dubai.heroPhoto, changes: 'Cropped to fit the tour banner.' },
  'Bada Gumbad at Lodi Gardens': { source: 'https://commons.wikimedia.org/wiki/File:Bada_Gumbad_Lodi_Garden_Delhi.jpg', artist: 'Indranigart', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', changes: 'Cropped in the display.' },
  'India Gate, Delhi': { source: 'https://commons.wikimedia.org/wiki/File:IndiaGate,_delhi.jpg', artist: 'HussainNellikkal', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', changes: 'Resized and cropped in the display.' },
}

const credits = [...new Map([photographs, banners, upgrades, campaign, verified, assigned, imageQualityCredits, Object.fromEntries(Object.values(cardPhotoLibrary).flat().map(photo => [photo.src, photo]))]
  .flatMap(Object.entries)
  .filter(([, photo]) => photo.source && photo.licenseUrl)
  .map(([label, photo]) => [photo.source, { ...photo, label: photo.alt || label }])).values()]
  .sort((a, b) => a.label.localeCompare(b.label))

export default function PageImageSources() {
  return <main id="main" className="wrap travel-section">
    <h1>Image Sources</h1>
    <p>Photography credits and licenses for destination and travel guide images.</p>
    <div className="destination-editorial">
      <ul>{credits.map(photo => <li key={photo.source}>
        <a href={photo.source}>{photo.label}</a> {photo.artist ? <> by {photo.artist}</> : null}
        {' · '}<a href={photo.licenseUrl}>{photo.license}</a>
        {' · '}{photo.changes || 'The local copy may have been cropped, resized or converted.'}
      </li>)}</ul>
    </div>
  </main>
}
