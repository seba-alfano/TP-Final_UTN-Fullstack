import { useEffect, useState } from 'react'
import { LuX } from 'react-icons/lu'

const toFormValues = (band) => ({
  strArtist: band?.strArtist || '',
  strGenre: band?.strGenre || '',
  intFormedYear: String(band?.intFormedYear || ''),
  strCountry: band?.strCountry || '',
  strLocation: band?.strLocation || '',
  strStyle: band?.strStyle || '',
  intMembers: String(band?.intMembers || ''),
  strLabel: band?.strLabel || '',
  strArtistThumb: band?.strArtistThumb || '',
  strBiographyES: band?.strBiographyES || band?.strBiographyEN || '',
  strDisbanded: ['yes', 'true', '1'].includes(String(band?.strDisbanded).toLowerCase())
})

const BandFormModal = ({ band, onSave, onClose }) => {
  const isEditing = Boolean(band)
  const [form, setForm] = useState(() => toFormValues(band))

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nombre = form.strArtist.trim()
    if (!nombre) return

    onSave({
      ...form,
      strArtist: nombre,
      strGenre: form.strGenre.trim(),
      intFormedYear: form.intFormedYear.trim(),
      strCountry: form.strCountry.trim(),
      strLocation: form.strLocation.trim(),
      strStyle: form.strStyle.trim(),
      intMembers: form.intMembers.trim(),
      strLabel: form.strLabel.trim(),
      strArtistThumb: form.strArtistThumb.trim(),
      strBiographyES: form.strBiographyES.trim(),
      strDisbanded: form.strDisbanded ? true : null
    })
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Cerrar formulario">
          <LuX aria-hidden="true" />
        </button>

        <div className="modal-card form-modal">
          <div className="form-modal-header">
            <h2>{isEditing ? 'Editar banda' : 'Agregar banda'}</h2>
            <p>
              {isEditing
                ? 'Modificá los datos y guardá los cambios en tu colección.'
                : 'Completá los datos para sumar una banda a tu colección.'}
            </p>
          </div>

          <form className="band-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-field form-field-full">
                <label htmlFor="band-artist">Nombre *</label>
                <input
                  id="band-artist"
                  name="strArtist"
                  type="text"
                  placeholder="Ej: Queen"
                  value={form.strArtist}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="band-genre">Género</label>
                <input
                  id="band-genre"
                  name="strGenre"
                  type="text"
                  placeholder="Ej: Rock"
                  value={form.strGenre}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="band-year">Año de formación</label>
                <input
                  id="band-year"
                  name="intFormedYear"
                  type="number"
                  min="1900"
                  max="2100"
                  placeholder="Ej: 1970"
                  value={form.intFormedYear}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="band-country">País</label>
                <input
                  id="band-country"
                  name="strCountry"
                  type="text"
                  placeholder="Ej: England"
                  value={form.strCountry}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="band-location">Ciudad</label>
                <input
                  id="band-location"
                  name="strLocation"
                  type="text"
                  placeholder="Ej: London"
                  value={form.strLocation}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="band-style">Estilo</label>
                <input
                  id="band-style"
                  name="strStyle"
                  type="text"
                  placeholder="Ej: Classic Rock"
                  value={form.strStyle}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="band-members">Integrantes</label>
                <input
                  id="band-members"
                  name="intMembers"
                  type="number"
                  min="1"
                  placeholder="Ej: 4"
                  value={form.intMembers}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field form-field-full">
                <label htmlFor="band-label">Sello discográfico</label>
                <input
                  id="band-label"
                  name="strLabel"
                  type="text"
                  placeholder="Ej: EMI Records"
                  value={form.strLabel}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field form-field-full">
                <label htmlFor="band-thumb">URL de la imagen</label>
                <input
                  id="band-thumb"
                  name="strArtistThumb"
                  type="url"
                  placeholder="https://..."
                  value={form.strArtistThumb}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field form-field-full">
                <label htmlFor="band-bio">Biografía</label>
                <textarea
                  id="band-bio"
                  name="strBiographyES"
                  rows="4"
                  placeholder="Contá un poco sobre la historia de la banda..."
                  value={form.strBiographyES}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field form-field-full form-checkbox">
                <label>
                  <input
                    name="strDisbanded"
                    type="checkbox"
                    checked={form.strDisbanded}
                    onChange={handleChange}
                  />
                  La banda está separada
                </label>
              </div>
            </div>

            <div className="form-actions">
              <button type="button" className="btn btn-outline" onClick={onClose}>
                Cancelar
              </button>
              <button type="submit" className="btn btn-primary">
                {isEditing ? 'Guardar cambios' : 'Guardar banda'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export { BandFormModal }
