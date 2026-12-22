import { Link } from "react-router-dom"
import "../styles/header.css"

const Header = () => {
    return (
    <header className="header">

        <Link to="/" className="logo">
        En<span>Sintoía</span>
        </Link>

        <nav className="header-nav">
            <ul className="nav-links">
                <li>
                    <Link to="/" >Inicio</Link>
                </li>
                <li>
                    <Link to="/sobre-nosotros">Sobre nosotros</Link>
                </li>
                <li>
                    <Link to="/contacto">Contacto</Link>
                </li>
                <li>
                    <Link to="/ingresa" className="btn-ingresar">
                    Ingresar
                    </Link>
                </li>
            </ul>
        </nav>
    </header>
    )
}

export { Header }