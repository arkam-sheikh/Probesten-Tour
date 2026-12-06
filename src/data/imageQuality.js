import data from './imageQualityUpgrades.json'

const smallPreviews = new Set(data.lowHeroPreviews)
export const imageQualityCredits = Object.fromEntries(Object.entries(data.replacements).map(([original, image]) => [image.alt || original, image]))
export const bestAsset = path => data.replacements[path]?.src || path

export function bestPhoto(photo, hero = false) {
  if (!photo) return photo
  const replacement = data.replacements[photo.src]
  const image = replacement ? { ...photo, ...replacement, preview: replacement.preview, banner: photo.banner } : photo
  if (!hero || !image.preview || !smallPreviews.has(image.preview)) return image
  return { ...image, preview: undefined }
}
