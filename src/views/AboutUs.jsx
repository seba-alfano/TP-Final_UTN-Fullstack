import { LuHeadphones } from "react-icons/lu"
import "../styles/about.css"

const AboutUs = () => {
    return (
        <main className="about-page">
            <section className="about-hero">
                <span className="about-tag">SOBRE NOSOTROS</span>

                <h1>La música nos conecta.</h1>

                <p>
                    Un espacio para descubrir artistas, explorar nuevos
                    sonidos y compartir nuestra pasión por la música.
                </p>
            </section>

            <section className="about-essence">
                <div className="about-essence-icon">
                    <LuHeadphones aria-hidden="true"/>
                </div>

                <div className="about-essence-content">
                    <h2>Nuestra esencia</h2>

                    <p>
                        En Sintonía nace como un proyecto que combina nuestra
                        pasión por la música y el desarrollo web. Buscamos
                        crear un espacio donde descubrir artistas y explorar
                        diferentes géneros sea una experiencia sencilla e intuitiva.
                    </p>
                </div>
            </section>
        </main>
    )
}

export {AboutUs}