import { Link } from "react-router-dom"

const Header = () => {
    return <header>
        <nav>
            <ul>
                <li><Link>Inicio</Link></li>
                <li><Link>Sobre nosotros</Link></li>
                <li><Link>Contacto</Link></li>
            </ul>
        </nav>
    </header>
}

export { Header }