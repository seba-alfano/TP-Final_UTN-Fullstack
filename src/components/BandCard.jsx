import { LuBookOpen, LuPencil, LuTrash2 } from 'react-icons/lu'

const BandCard = ({ band, canEdit, onEdit, onDelete, onReadMore }) => {
  const bio = band.strBiographyES || band.strBiographyEN

  return <>
    <article className="band-card">
      {band.strArtistThumb
        ? <img className="band-image" src={band.strArtistThumb} alt={band.strArtist} loading="lazy" />
        : <div className="band-image band-image-placeholder">🎸</div>}

      <div className="band-card-body">
        <span className="badge">{band.strGenre || 'Sin género'}</span>
        <h2>{band.strArtist}</h2>
        <p className="band-meta">
          {band.intFormedYear && <span>📅 {band.intFormedYear}</span>}
          {band.strCountry && <span>🌍 {band.strCountry}</span>}
        </p>
        {bio && <p className="band-bio">{bio.slice(0, 130)}...</p>}

        {canEdit && (
          <div className="card-actions">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onEdit(band)}
              aria-label={`Editar ${band.strArtist}`}
              title="Editar"
            >
              <LuPencil aria-hidden="true" />
              Editar
            </button>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={() => onDelete(band)}
              aria-label={`Borrar ${band.strArtist}`}
              title="Borrar"
            >
              <LuTrash2 aria-hidden="true" />
              Borrar
            </button>
          </div>
        )}
        <button type="button" className="btn btn-sm" onClick={() => onReadMore(band)}>
          <LuBookOpen aria-hidden="true" />
          Leer más
        </button>
      </div>
    </article>
  </>
}

export { BandCard }
