import "../styles/contact.css"

const Contact = () => {
    return (
        <main className="contact-page">

            <section className="contact-hero">
                <span>CONECTEMOS</span>
                <h1>Estamos en la misma sintonía</h1>
                <p>
                    ¿Tenés alguna consulta, sugerencia o artista que quieras recomendarnos? Queremos escucharte.
                </p>
            </section>

            <section className="contact-container">

                <div className="contact-info">
                    <h2>Hablemos de música</h2>
                    <p>
                        La música nos conecta. Tu opinión nos ayuda a seguir mejorando esta comunidad.
                    </p>
                </div>

                <div className="contact-card">
                    <h2>Envianos un mensaje</h2>
                </div>
            </section>
        </main>
    )
    
}

export {Contact}