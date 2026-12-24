import { LuHeadphones, LuSearch, LuMusic, LuLibrary } from "react-icons/lu"
import "../styles/about.css"

const features = [
    {
        id: 1,
        icon: LuSearch,
        title: "Descubrir",
        description: "Explorá bandas y artistas de diferentes géneros musicales."
    },
    {
        id: 2,
        icon: LuMusic,
        title: "Conocer",
        description: "Conocé la historia y trayectoria de tus artistas favoritos."
    },
    {
        id: 3,
        icon: LuLibrary,
        title: "Gestionar",
        description: "Creá, editá y eliminá artistas de tu catálogo al iniciar sesión."
    }
]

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

            <section className="about-features">
                <h2>¿Qué podés hacer?</h2>

                <div className="about-features-grid">
                    {features.map((feature) => (
                        <article className="about-feature-card" key={feature.id}>
                            <feature.icon aria-hidden="true"/>

                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>
                        </article>
                    ))}
                </div>
            </section>
        </main>
    )
}

export {AboutUs}