import { Link } from "react-router-dom"
import { LuHeadphones, LuSearch, LuMusic, LuLibrary, LuGithub, LuArrowRight } from "react-icons/lu"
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

const developers = [
    {
        id: 1,
        name: "Diego Balbuena",
        role: "Desarrollador Fullstack",
        github: "https://github.com/Diego-Balbuena",
        avatar: "https://github.com/Diego-Balbuena.png"
    },
    {
        id: 2,
        name: "Sebastián Alfano",
        role: "Desarrollador Fullstack",
        github: "https://github.com/seba-alfano",
        avatar: "https://github.com/seba-alfano.png"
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

            <div className="about-content">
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

                <section className="about-team">
                    <h2>Detrás del proyecto</h2>
                    <p className="about-team-description">
                        Dos desarrolladores, una misma pasión por la música y la tecnología.
                    </p>

                    <div className="about-team-grid">
                        {developers.map((developer) => (
                            <article className="about-developer-card" key={developer.id}>

                                <img 
                                src={developer.avatar}
                                alt={`Foto de ${developer.name}`}
                                className="about-developer-avatar" />

                                <h3>{developer.name}</h3>

                                <p>{developer.role}</p>

                                <a 
                                href={developer.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="about-github-link">
                                    <LuGithub aria-hidden="true"/>
                                    GitHub
                                </a>

                            </article>
                        ))}

                    </div>
                    <p className="about-team-caption">
                        Diplomatura en Fullstack · UTN
                    </p>
                </section>

                <section className="about-cta">
                    <LuHeadphones className="about-cta-icon" aria-hidden="true"/>

                    <h2>¿Listo para descubrir nueva música?</h2>

                    <p>
                        Encontrá nuevos artistas, explorá diferentes géneros
                        y ampliá tu universo musical.
                    </p>

                    <Link to="/" className="about-cta-link">
                        Explorar artistas
                        <LuArrowRight aria-hidden="true"/>
                    </Link>
                </section>
            </div>
        </main>
    )
}

export {AboutUs}