import { Link } from "react-router-dom"
import { LuAudioLines, LuGithub } from "react-icons/lu"
import "../styles/footer.css"

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-brand">
                    <Link to="/" className="footer-logo">
                        <LuAudioLines
                            className="footer-logo-icon"
                            aria-hidden="true"
                        />
                        <span>En<span>Sintonía</span></span>
                    </Link>

                    <p>Descubrí, explorá y conectá con la música.</p>
                </div>

                <nav className="footer-nav" aria-label="Navegación del pie de página">
                    <h2>Explorá</h2>

                    <ul>
                        <li>
                            <Link to="/">Inicio</Link>
                        </li>
                        <li>
                            <Link to="/sobre-nosotros">Sobre nosotros</Link>
                        </li>
                        <li>
                            <Link to="/contacto">Contacto</Link>
                        </li>
                    </ul>
                </nav>

            </div>

            <div className="footer-bottom">
                <p>Desarrollado por Diego Balbuena y Sebastián Alfano</p>

                <p>Diplomatura en Fullstack · UTN</p>

                <a
                    href="https://github.com/seba-alfano/TP-Final_UTN-Fullstack"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-github"
                    aria-label="Repositorio del proyecto en GitHub"
                >
                    <LuGithub aria-hidden="true" />
                </a>
            </div>
        </footer>
    )
}

export { Footer }