import { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BandCard } from '../components/BandCard'
import { BandModal } from '../components/BandModal'
import { AuthContext } from '../context/AuthContext'
import "../styles/home.css"

const API_URL = 'https://www.theaudiodb.com/api/v1/json/123/search.php?s='
const INITIAL_BANDS = [
  'Queen', 'Pink Floyd', 'Nirvana', 'Radiohead',
  'Soda Stereo', 'Coldplay', 'Arctic Monkeys', 'Daft Punk', 'Paramore'
]

const fetchBand = async (nombre) => {
  const res = await fetch(`${API_URL}${nombre}`)
  const data = await res.json()
  return data.artists ? data.artists[0] : null
}

const Home = () => {
  const { user } = useContext(AuthContext)
  const [bands, setBands] = useState(() => JSON.parse(localStorage.getItem('bands')) || [])
  const [selectedBand, setSelectedBand] = useState(null)
  const [search, setSearch] = useState('')

  const term = search.trim().toLowerCase()
  const filteredBands = bands.filter((band) =>
    `${band.strArtist} ${band.strGenre} ${band.intFormedYear} ${band.strCountry} ${band.strLocation}`
      .toLowerCase()
      .includes(term)
  )

  const traerBandasIniciales = async () => {
    const resultados = await Promise.all(INITIAL_BANDS.map(fetchBand))
    const bandasValidas = resultados.filter((banda) => banda !== null)

    setBands(bandasValidas)
    localStorage.setItem('bands', JSON.stringify(bandasValidas))
  }

  useEffect(() => {
    if (bands.length === 0) {
      traerBandasIniciales()
    }
  }, [])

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
          // canEdit={Boolean(user)}
          // onEdit={setEditingBand}
          // onDelete={deleteBand}
        />
        ))}
      </section>
      {selectedBand && (
      <BandModal
        band={selectedBand}
        onClose={() => setSelectedBand(null)}
      />
      )}  
    </main>
  </>
}

export { Home }