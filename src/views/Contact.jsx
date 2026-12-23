import { useState } from "react"
import "../styles/contact.css"

const Contact = () => {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    })

    const handleChange = (e) => {
        const {name, value} = e.target

        setFormData((prev) => ({
            ...prev,
            [name]:value
        }))
    }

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

                    <form className="contact-form">

                        <div className="contact-field">
                            <label htmlFor="name">Nombre:</label>
                            <input 
                            type="text"
                            id="name"
                            name="name"
                            placeholder="Tu nombre"
                            value={formData.name}
                            onChange={handleChange}
                            required />
                        </div>

                        <div className="contact-field">
                            <label htmlFor="email">Correo electrónico:</label>
                            <input type="email"
                            id="email"
                            name="email"
                            placeholder="Tu correo electrónico"
                            value={formData.email}
                            onChange={handleChange}
                            required />
                        </div>

                        <div className="contact-field">
                            <label htmlFor="subject">Asunto:</label>
                            <input type="text"
                            id="subject"
                            name="subject"
                            placeholder="Motivo de tu consulta"
                            value={formData.subject}
                            onChange={handleChange}
                            required />
                        </div>

                        <div className="contact-field">
                            <label htmlFor="message">Mensaje:</label>
                            <textarea name="message" id="message"
                            placeholder="Escribí tu mensaje"
                            rows={5}
                            value={formData.message}
                            onChange={handleChange}
                            required/>
                        </div>

                        <button type="submit" className="contact-submit">
                            Enviar mensaje
                        </button>
                    </form>
                </div>
            </section>
        </main>
    )
    
}

export {Contact}