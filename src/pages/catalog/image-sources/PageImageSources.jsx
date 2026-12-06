import React from 'react'
import photographs from '../../../data/photographs.json'
import banners from '../../../data/bannerPhotographs.json'
import upgrades from '../../../data/heroUpgrades.json'
import verified from '../../../data/verifiedPhotographs.json'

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

const credits = [...new Map([photographs, banners, upgrades, campaign, verified]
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
        <a href={photo.source}>{photo.label}</a> by {photo.artist}
        {' · '}<a href={photo.licenseUrl}>{photo.license}</a>
        {' · '}{photo.changes || 'The local copy may have been cropped, resized or converted.'}
      </li>)}</ul>
    </div>
  </main>
}
