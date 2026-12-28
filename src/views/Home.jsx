import { useCallback, useContext, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { LuCheck, LuPlus, LuSearch, LuX } from 'react-icons/lu'
import { BandCard } from '../components/BandCard'
import { BandFormModal } from '../components/BandFormModal'
import { BandModal } from '../components/BandModal'
import { AuthContext } from '../context/AuthContext'
import '../styles/home.css'

const API_URL = 'https://www.theaudiodb.com/api/v1/json/123/search.php?s='
const STORAGE_KEY = 'bands'
const INITIAL_BANDS = [
  'Queen', 'Pink Floyd', 'Nirvana', 'Radiohead',
  'Soda Stereo', 'Coldplay', 'Arctic Monkeys', 'Daft Punk', 'Paramore'
]

const fetchBand = async (nombre) => {
  const res = await fetch(`${API_URL}${encodeURIComponent(nombre)}`)
  if (!res.ok) throw new Error('Error al consultar TheAudioDB')
  const data = await res.json()
  return data.artists ? data.artists[0] : null
}

const sameBand = (a, b) => {
  if (a.idArtist && b.idArtist) return String(a.idArtist) === String(b.idArtist)
  return String(a.strArtist).trim().toLowerCase() === String(b.strArtist).trim().toLowerCase()
}

const loadBands = () => {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(stored) ? stored : []
  } catch {
    return []
  }
}

const Home = () => {
  const { user } = useContext(AuthContext)
  const [bands, setBands] = useState(loadBands)
  const [selectedBand, setSelectedBand] = useState(null)
  const [formOpen, setFormOpen] = useState(false)
  const [formBand, setFormBand] = useState(null)
  const [search, setSearch] = useState('')
  const [apiQuery, setApiQuery] = useState('')
  const [apiLoading, setApiLoading] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const inicializando = useRef(false)

  const term = search.trim().toLowerCase()
  const filteredBands = bands.filter((band) =>
    `${band.strArtist} ${band.strGenre} ${band.intFormedYear} ${band.strCountry} ${band.strLocation}`
      .toLowerCase()
      .includes(term)
  )

  useEffect(() => {
    // Si ya se guardó una lista (incluso vacía), respetamos los cambios locales.
    if (inicializando.current || localStorage.getItem(STORAGE_KEY) !== null) return
    inicializando.current = true

    const traerBandasIniciales = async () => {
      try {
        const resultados = await Promise.all(INITIAL_BANDS.map(fetchBand))
        const bandasValidas = resultados.filter(Boolean)
        setBands(bandasValidas)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(bandasValidas))
      } catch {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([]))
      }
    }

    traerBandasIniciales()
  }, [])

  useEffect(() => {
    if (!feedback) return
    const timer = setTimeout(() => setFeedback(null), 4000)
    return () => clearTimeout(timer)
  }, [feedback])

  const saveBands = (nextBands) => {
    setBands(nextBands)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextBands))
  }

  const showFeedback = (type, text) => setFeedback({ type, text })
  const closeForm = useCallback(() => setFormOpen(false), [])

  const openCreate = () => {
    setFormBand(null)
    setFeedback(null)
    setFormOpen(true)
  }

  const openEdit = (band) => {
    setFormBand(band)
    setFeedback(null)
    setFormOpen(true)
  }

  const handleSaveForm = (data) => {
    if (formBand) {
      const actualizadas = bands.map((band) =>
        sameBand(band, formBand)
          ? { ...band, ...data, idArtist: band.idArtist }
          : band
      )
      saveBands(actualizadas)
      showFeedback('success', `"${data.strArtist}" se actualizó correctamente.`)
    } else {
      const nuevaBanda = {
        ...data,
        idArtist: `manual-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
      }
      saveBands([nuevaBanda, ...bands])
      showFeedback('success', `"${data.strArtist}" se agregó a tu colección.`)
    }
    setFormOpen(false)
    setFormBand(null)
  }

  const handleDelete = (band) => {
    if (!window.confirm(`¿Borrar "${band.strArtist}" de tu colección?`)) return
    saveBands(bands.filter((item) => !sameBand(item, band)))
    showFeedback('success', `"${band.strArtist}" se borró de tu colección.`)
  }

  const handleApiSearch = async (e) => {
    e.preventDefault()
    const nombre = apiQuery.trim()
    if (!nombre) return

    setApiLoading(true)
    setFeedback(null)

    try {
      const banda = await fetchBand(nombre)
      if (!banda) {
        showFeedback('info', `No se encontró "${nombre}" en TheAudioDB.`)
      } else if (bands.some((item) => sameBand(item, banda))) {
        showFeedback('info', `"${banda.strArtist}" ya está en tu colección.`)
      } else {
        saveBands([banda, ...bands])
        showFeedback('success', `"${banda.strArtist}" se agregó a tu colección.`)
        setApiQuery('')
      }
    } catch {
      showFeedback('error', 'No se pudo consultar TheAudioDB. Intentá nuevamente.')
    } finally {
      setApiLoading(false)
    }
  }

  return <>
    <main>
      <section className="hero">
        <div className="hero-text">
          <h1>Explorá las bandas que desees</h1>
          <p> Descubrí artistas, conocé su historia, año de formación y armá tu propia colección. </p>
        </div>
      </section>

      {!user && (
        <p className="login-hint">
          <Link to="/ingresa">Ingresá</Link> para crear, editar y borrar bandas.
        </p>
      )}

      {user && (
        <section className="admin-bar" aria-label="Gestión de bandas">
          <div className="admin-create">
            <span className="admin-label">Agregar banda manual</span>
            <button type="button" className="btn btn-primary" onClick={openCreate}>
              <LuPlus aria-hidden="true" />
              Ingresar banda
            </button>
          </div>

          <form className="api-search" onSubmit={handleApiSearch}>
            <label htmlFor="api-query" className="admin-label">Buscar en TheAudioDB</label>
            <div className="api-search-row">
              <input
                id="api-query"
                type="text"
                className="api-input"
                placeholder="Buscar banda en la API (ej: Aerosmith)"
                value={apiQuery}
                onChange={(e) => setApiQuery(e.target.value)}
              />
              <button type="submit" className="btn btn-api" disabled={apiLoading}>
                <LuSearch aria-hidden="true" />
                {apiLoading ? 'Buscando...' : 'Buscar en API'}
              </button>
            </div>
          </form>
        </section>
      )}

      {feedback && (
        <p className={`action-feedback action-feedback-${feedback.type}`} role="status">
          {feedback.type === 'success' && <LuCheck aria-hidden="true" />}
          <span>{feedback.text}</span>
          <button
            type="button"
            className="feedback-close"
            onClick={() => setFeedback(null)}
            aria-label="Cerrar aviso"
          >
            <LuX aria-hidden="true" />
          </button>
        </p>
      )}

      <section className="filter-bar">
        <div className="filter-input-wrapper">
          <input
            type="text"
            className="filter-input"
            placeholder="Filtrar por nombre, género, fecha, país o ciudad..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button type="button" className="filter-clear" onClick={() => setSearch('')} aria-label="Limpiar filtro">✕</button>
          )}
        </div>
        <span className="filter-count">{filteredBands.length} banda(s)</span>
      </section>

      <section className="band-grid">
        {filteredBands.map((band) => (
          <BandCard
            key={band.idArtist}
            band={band}
            onReadMore={setSelectedBand}
            canEdit={Boolean(user)}
            onEdit={openEdit}
            onDelete={handleDelete}
          />
        ))}
      </section>

      {selectedBand && (
        <BandModal
          band={selectedBand}
          onClose={() => setSelectedBand(null)}
        />
      )}

      {formOpen && (
        <BandFormModal
          band={formBand}
          onSave={handleSaveForm}
          onClose={closeForm}
        />
      )}
    </main>
  </>
}

export { Home }
