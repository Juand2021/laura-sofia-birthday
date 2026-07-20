import { config } from '../config'

export default function ScreenGallery({ gallery, onNext, onBack }) {
  return (
    <section className="screen screen-gallery">
      <h2 className="screen-title">{gallery.titulo}</h2>
      <p className="gallery-subtitle">{gallery.subtitulo}</p>

      <div className="photo-grid">
        {gallery.fotos.map((photo, index) => (
          <figure
            key={photo.src}
            className="photo-card"
            style={{ '--delay': `${index * 0.15}s` }}
          >
            <div className="photo-frame">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = `/images/placeholder.svg`
                  e.currentTarget.classList.add('placeholder-img')
                }}
              />
              <div className="photo-shine" aria-hidden="true" />
            </div>
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>

      <div className="btn-row">
        <button type="button" className="btn btn-secondary" onClick={onBack}>
          Volver
        </button>
        <button type="button" className="btn btn-primary" onClick={onNext}>
          Continuar
        </button>
      </div>
    </section>
  )
}
