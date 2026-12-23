import { useEffect } from 'react'

const BandModal = ({ band, onClose }) => {
  const banner = band.strArtistFanart || band.strArtistThumb
  const wikipediaUrl = `https://es.wikipedia.org/wiki/${encodeURIComponent(band.strArtist)}`
  const websiteUrl = band.strWebsite
    ? `https://${band.strWebsite.replace(/^https?:\/\//, '')}`
    : null

  // Bloquea el scroll de la página mientras el modal está abierto
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  return <>
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Cerrar">✕</button>

        <article className="modal-card">
          {banner && (
            <img className="modal-image" src={banner} alt={band.strArtist} />
          )}

          <div className="modal-body">
            <div className="modal-header">
              <span className="badge">{band.strGenre}</span>
              <h2>{band.strArtist}</h2>
              <p className="band-meta">
                {band.intFormedYear && <span>📅 {band.intFormedYear}</span>}
                {band.strCountry && <span>🌍 {band.strCountry}</span>}
              </p>
            </div>

            <section className="modal-section">
              <h3>Información general</h3>
              <div className="modal-info-grid">
                {band.strStyle && (
                  <p><strong>Estilo:</strong> {band.strStyle}</p>
                )}
                {band.intMembers && (
                  <p><strong>Integrantes:</strong> {band.intMembers}</p>
                )}
                {band.strLabel && (
                  <p><strong>Sello:</strong> {band.strLabel}</p>
                )}
                <p><strong>Estado:</strong> {band.strDisbanded ? 'Separada' : 'Activa'}</p>
              </div>
            </section>

            <section className="modal-section">
              <h3>Biografía</h3>
              <p className="modal-bio">
                {band.strBiographyES || band.strBiographyEN || 'Sin descripción disponible.'}
              </p>
            </section>

            <section className="modal-section">
              <h3>Más información</h3>
              <div className="modal-links">
                <a href={wikipediaUrl} target="_blank" rel="noreferrer" className="btn">
                  Ver en Wikipedia
                </a>
                {websiteUrl && (
                  <a href={websiteUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
                    Sitio oficial
                  </a>
                )}
              </div>
            </section>
          </div>
        </article>
      </div>
    </div>
  </>
}

export { BandModal }