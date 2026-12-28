import { useContext, useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { LuAudioLines, LuUser } from "react-icons/lu"
import { AuthContext } from "../context/AuthContext"
import "../styles/header.css"

const Header = () => {

    const [menuAbierto, setMenuAbierto] = useState(false)
    const { user, logout } = useContext(AuthContext)

    const cerrarMenu = () => {
        setMenuAbierto(false)
    }

    const cerrarSesion = () => {
        logout()
        cerrarMenu()
    }

    return (
    <header className="header">

        <Link to="/" className="logo" onClick={cerrarMenu}>
        <LuAudioLines className="logo-icon" aria-hidden="true"/>

        <div>
            En<span>Sintonía</span>
        </div>
        </Link>

        <button
        type="button"
        className="menu-toggle"
        onClick={() => setMenuAbierto(!menuAbierto)}
        aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={menuAbierto}
        aria-controls="header-nav"
        >
            {menuAbierto ? "✕" : "☰"}
        </button>

        <nav
            id="header-nav"
            className={`header-nav ${menuAbierto ? "abierto" : ""}`}
            aria-label="Navegación principal"
        >
            <ul className="nav-links">
                <li>
                    <NavLink to="/" end onClick={cerrarMenu}>Inicio</NavLink>
                </li>
                <li>
                    <NavLink to="/sobre-nosotros" onClick={cerrarMenu}>Sobre nosotros</NavLink>
                </li>
                <li>
                    <NavLink to="/contacto" onClick={cerrarMenu}>Contacto</NavLink>
                </li>
                {!user ? (
                    <li>
                        <NavLink to="/ingresa" className="btn-ingresar"
                        onClick={cerrarMenu}>
                        Ingresar
                        </NavLink>
                    </li>
                ) : (
                    <li className="user-menu">
                        <span className="user-email" title={user}>
                            <span className="user-avatar">
                                <LuUser aria-hidden="true"/>
                            </span>
                            {user}
                        </span>
                        <button type="button" className="btn-ingresar"
                        onClick={cerrarSesion}>
                        Cerrar sesión
                        </button>
                    </li>
                )}
            </ul>
        </nav>
    </header>
    )
}

export { Header }