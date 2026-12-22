import { Link, NavLink } from "react-router-dom"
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
                    <NavLink to="/" end>Inicio</NavLink>
                </li>
                <li>
                    <NavLink to="/sobre-nosotros">Sobre nosotros</NavLink>
                </li>
                <li>
                    <NavLink to="/contacto">Contacto</NavLink>
                </li>
                <li>
                    <NavLink to="/ingresa" className="btn-ingresar">
                    Ingresar
                    </NavLink>
                </li>
            </ul>
        </nav>
    </header>
    )
}

export { Header }