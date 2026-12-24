import { useContext, useState } from "react"
import { AuthContext } from "../context/AuthContext"
import "../styles/auth.css"

const Auth = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const { login, demoUser } = useContext(AuthContext)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError("")

    if (!login(email, password)) {
      setError("Credenciales inválidas. Probá con la cuenta de prueba.")
    }
  }

  return (
    <main className="auth-page">

      <section className="auth-hero">
        <span>ACCESO</span>
        <h1>Ingresar</h1>
        <p>Iniciá sesión para gestionar tu catálogo de bandas y artistas.</p>
      </section>

      <div className="auth-container">
        <section className="auth-card">
          <form className="auth-form" onSubmit={handleSubmit}>

            <div className="auth-field">
              <label htmlFor="email">Correo electrónico</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="ejemplo@correo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div className="auth-field">
              <label htmlFor="password">Contraseña</label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Mínimo 6 caracteres"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </div>

            {error && (
              <p className="auth-error" role="alert">
                {error}
              </p>
            )}

            <button type="submit" className="auth-submit">
              Ingresar
            </button>
          </form>
        </section>

        <div className="auth-demo">
          <p>
            Cuenta de prueba: <strong>{demoUser.email}</strong> / <strong>{demoUser.password}</strong>.
          </p>
        </div>
      </div>
    </main>
  )
}

export { Auth }
