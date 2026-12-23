const BandCard = ({ band, canEdit, onEdit, onDelete, onReadMore }) => {
  return <>
    <article className="band-card">
      {band.strArtistThumb
        ? <img className="band-image" src={band.strArtistThumb} alt={band.strArtist} loading="lazy" />
        : <div className="band-image band-image-placeholder">🎸</div>}

      <div className="band-card-body">
        <span className="badge">{band.strGenre}</span>
        <h2>{band.strArtist}</h2>
        <p className="band-meta">
          {band.intFormedYear && <span>📅 {band.intFormedYear}</span>}
          {band.strCountry && <span>🌍 {band.strCountry}</span>}
        </p>
        {band.strBiographyES && <p className="band-bio">{band.strBiographyES.slice(0, 130)}...</p>}

        {canEdit && (
          <div className="card-actions">
            <button type="button" className="btn btn-sm" onClick={() => onEdit(band)}>Editar</button>
            <button type="button" className="btn btn-danger btn-sm" onClick={() => onDelete(band)}>Borrar</button>
          </div>
        )}
        <button type="button" className="btn" onClick={() => onReadMore(band)}>Leer más</button>
      </div>
    </article>
  </>
}

export { BandCard }
