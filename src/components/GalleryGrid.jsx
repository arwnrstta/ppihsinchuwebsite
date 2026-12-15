import { useTranslation } from 'react-i18next'
import { responsiveImage } from '../utils/responsiveImage.js'
import './GalleryGrid.css'

/*
 * GALLERY GRID
 * ------------
 * A "masonry" wall of photos: columns of equal width where every photo
 * keeps its own shape, so landscape and portrait pictures mix naturally.
 *
 * Props:
 *   photos      - list of { src, alt, eventName, caption, albumTitle }. The texts have
 *                 already been put into the visitor's language by Gallery.jsx.
 *   onOpenPhoto - called with the photo's position in the list when clicked
 *
 * Photos load lazily: the browser only downloads a picture when the
 * visitor scrolls near it.
 */
export default function GalleryGrid({ photos, onOpenPhoto }) {
  const { t } = useTranslation()

  return (
    <ul className="gallery-grid">
      {photos.map((photo, index) => (
        <li key={photo.src} className="gallery-grid__item">
          <button
            type="button"
            className="gallery-grid__button"
            onClick={() => onOpenPhoto(index)}
            aria-label={t('gallery.openPhoto', { description: photo.alt })}
          >
            <img
              {...responsiveImage(photo.src, { sizes: '(max-width: 760px) 50vw, 33vw' })}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
            />
            <span className="gallery-grid__caption">
              {photo.eventName && <strong>{photo.eventName}</strong>}
              {photo.caption && <span>{photo.caption}</span>}
              <span>{photo.albumTitle}</span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  )
}
