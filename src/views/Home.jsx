import { useEffect, useState } from 'react'

const API_URL = 'https://www.theaudiodb.com/api/v1/json/123/search.php?s='
const INITIAL_BANDS = [
  'Queen', 'Pink Floyd', 'Nirvana', 'Radiohead',
  'Soda Stereo', 'Coldplay', 'Arctic Monkeys', 'Daft Punk'
]

const fetchBand = async (nombre) => {
  const res = await fetch(`${API_URL}${nombre}`)
  const data = await res.json()
  return data.artists ? data.artists[0] : null
}

const Home = () => {
  const [bands, setBands] = useState(() => JSON.parse(localStorage.getItem('bands')) || [])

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
    <main className="container">
      <section className="hero">
        <div className="hero-text">
          <h1>Explorá las bandas que desees</h1>
          <p> Descubrí artistas, conocé su historia, año de formación y armá tu propia colección. </p>
        </div>
      </section>

      <section className="band-grid">
        {bands.map((band) => (
          <article className="band-card" key={band.idArtist}>
            <img src={band.strArtistThumb} alt={band.strArtist} />
            <h2>{band.strArtist}</h2>
            <p>{band.intFormedYear}</p>
            <p>{band.strBiographyES || band.strBiographyEN}</p>
          </article>
        ))}
      </section>
    </main>
  </>
}

export { Home }