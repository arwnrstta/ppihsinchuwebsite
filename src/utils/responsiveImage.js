import manifest from '../data/imageManifest.json'
import { assetPath } from './assetPath.js'

/*
 * Turns an image path from a data file into the attributes of a fast,
 * responsive <img>: small WebP copies for phones, larger ones for big
 * screens. Use it like this:
 *
 *     <img {...responsiveImage(photo.src, { sizes: '(max-width: 600px) 50vw, 25vw' })}
 *          alt="..." loading="lazy" decoding="async" />
 *
 * The WebP copies are made by "npm run images" (scripts/optimize-images.mjs)
 * and listed in src/data/imageManifest.json. A photo without copies (for
 * example one added since the script last ran) keeps its original file,
 * so nothing ever breaks.
 *
 * Options:
 *   sizes    - how wide the image is shown, as the HTML "sizes" attribute.
 *              Without it the browser assumes the full screen width.
 *   maxWidth - the largest copy to use (default 1200 px; the homepage
 *              image uses 1600).
 */
export function responsiveImage(path, { sizes, maxWidth = 1200 } = {}) {
  const key = (path ?? '').replace(/^\//, '')
  const sizesMade = manifest[key]
  if (!sizesMade) return { src: assetPath(path) }

  const base = `optimized/${key.replace(/\.(jpe?g|png)$/i, '')}`
  const usable = sizesMade.filter((width) => width <= maxWidth)
  const widths = usable.length > 0 ? usable : [sizesMade[0]]
  const largest = widths[widths.length - 1]

  return {
    src: assetPath(`${base}-${largest}.webp`),
    srcSet: widths.map((width) => `${assetPath(`${base}-${width}.webp`)} ${width}w`).join(', '),
    ...(sizes ? { sizes } : {}),
  }
}
