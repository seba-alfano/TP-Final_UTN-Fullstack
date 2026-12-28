import { Link } from "react-router-dom"
import { LuDisc3, LuArrowLeft } from "react-icons/lu"
import "../styles/notFound.css"

const NotFound = () => {
    return (
        <main className="not-found">

            <div className="not-found-icon">
                <LuDisc3 aria-hidden="true" />
            </div>

            <span className="not-found-code">404</span>

            <h1>Perdimos la sintonía</h1>

            <p>
                La página que estás buscando no existe
                o ya no está disponible.
            </p>

            <Link to="/" className="not-found-link">
                <LuArrowLeft aria-hidden="true" />
                Volver al inicio
            </Link>

        </main>
    )
}

export { NotFound }