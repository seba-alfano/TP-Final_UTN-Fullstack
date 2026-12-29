import { useState, useEffect } from "react"
import { LuMessageCircle, LuMusic, LuLightbulb } from "react-icons/lu"
import "../styles/contact.css"

const Contact = () => {

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    })

    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (!success) return

        const timer = setTimeout(() => {
            setSuccess("")
        }, 5000)

        return () => clearTimeout(timer)
    }, [success])

    const handleChange = (e) => {
        const {name, value} = e.target

        setFormData((prev) => ({
            ...prev,
            [name]:value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (loading) return

        setError("")
        setSuccess("")

        if (
            !formData.name.trim() ||
            !formData.email.trim() ||
            !formData.subject.trim() ||
            !formData.message.trim()
        ) {
            setError("Por favor, completá todos los campos.")
            return
        }
        
        if(!accessKey) {
            setError("El servicio de contacto no está configurado.")
            return
        }

        setLoading(true)

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    access_key: accessKey,
                    ...formData
                })
            })

            const result = await response.json()

            if (!response.ok || !result.success) {
                setError("No pudimos enviar el mensaje. Intentá nuevamente.")
                return
            }

            setSuccess("¡Tu mensaje fue enviado correctamente!")

            setFormData({
                name:"",
                email:"",
                subject:"",
                message:""
            })
        } catch {
            setError("Ocurrió un error de conexión. Intentá nuevamente.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <main>

            <section className="page-hero">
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
                

                    <div className="contact-reasons">

                        
                        <div className="contact-reason">
                            <div className="contact-icon">
                                <LuMessageCircle aria-hidden="true" />
                            </div>
                            <div>
                                <h3>Consultas</h3>
                                <p>
                                    ¿Tenés dudas sobre nuestra plataforma?
                                    Estamos para ayudarte.
                                </p>
                            </div>
                        </div>

                        <div className="contact-reason">
                            <div className="contact-icon">
                                <LuMusic aria-hidden="true" />
                            </div>
                            <div>
                                <h3>Recomendaciones</h3>
                                <p>
                                    Compartinos esos artistas y bandas
                                    que merecen ser descubiertos.
                                </p>
                            </div>
                        </div>

                        <div className="contact-reason">
                            <div className="contact-icon">
                                <LuLightbulb aria-hidden="true" />
                            </div>
                            <div>
                                <h3>Sugerencias</h3>
                                <p>
                                    Contanos cómo podemos mejorar
                                    tu experiencia musical.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>

                <div className="contact-card">
                    <h2>Envianos un mensaje</h2>

                    <form
                        className="contact-form"
                        onSubmit={handleSubmit}
                        aria-busy={loading}
                    >

                        <div className="contact-field">
                            <label htmlFor="name">Nombre:</label>
                            <input 
                            type="text"
                            id="name"
                            name="name"
                            className="form-input"
                            autoComplete="name"
                            placeholder="Tu nombre"
                            value={formData.name}
                            onChange={handleChange}
                            disabled={loading}
                            required />
                        </div>

                        <div className="contact-field">
                            <label htmlFor="email">Correo electrónico:</label>
                            <input type="email"
                            id="email"
                            name="email"
                            className="form-input"
                            autoComplete="email"
                            placeholder="Tu correo electrónico"
                            value={formData.email}
                            onChange={handleChange}
                            disabled={loading}
                            required />
                        </div>

                        <div className="contact-field">
                            <label htmlFor="subject">Asunto:</label>
                            <input type="text"
                            id="subject"
                            name="subject"
                            className="form-input"
                            placeholder="Motivo de tu consulta"
                            value={formData.subject}
                            onChange={handleChange}
                            disabled={loading}
                            required />
                        </div>

                        <div className="contact-field">
                            <label htmlFor="message">Mensaje:</label>
                            <textarea name="message" id="message"
                            className="form-input"
                            placeholder="Escribí tu mensaje"
                            rows={5}
                            value={formData.message}
                            onChange={handleChange}
                            disabled={loading}
                            required/>
                        </div>

                        {error && (
                            <p className="form-error" role="alert">
                                {error}
                            </p>
                        )}

                        {success && (
                            <p className="contact-success">
                                {success}
                            </p>
                        )}

                        <button type="submit" className="form-submit"
                        disabled={loading}>
                            {loading ? "Enviando mensaje..." : "Enviar mensaje"}
                        </button>
                    </form>

                    <p className="sr-only" role="status">
                        {loading ? "Enviando mensaje..." : success}
                    </p>
                </div>
            </section>
        </main>
    )
    
}

export {Contact}