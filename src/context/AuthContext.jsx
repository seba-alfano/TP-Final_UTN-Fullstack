import { createContext, useState } from "react"

const DEMO_USER = {
  email: "admin@ensintonia.com",
  password: "musica123"
}

const AuthContext = createContext()

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user")
    return storedUser ? JSON.parse(storedUser) : null
  })

  const login = (email, password) => {
    if (
      email.trim().toLowerCase() === DEMO_USER.email &&
      password === DEMO_USER.password
    ) {
      localStorage.setItem("user", JSON.stringify(DEMO_USER.email))
      setUser(DEMO_USER.email)
      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("user")
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, demoUser: DEMO_USER }}>
      {children}
    </AuthContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export { AuthContext, AuthProvider }
