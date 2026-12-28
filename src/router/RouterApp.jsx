import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { useContext } from "react"
import { Header } from "../components/Header"
import { Footer } from "../components/Footer"
import { ScrollToTop } from "../components/ScrollToTop"
import { Home } from "../views/Home"
import { AboutUs } from "../views/AboutUs"
import { Contact } from "../views/Contact"
import { Auth } from "../views/Auth"
import { NotFound } from "../views/NotFound"
import { AuthContext } from "../context/AuthContext"

const RouterApp = () => {

    const { user } = useContext(AuthContext)

    return <>
        <BrowserRouter>
            <ScrollToTop />
            <Header />
            <Routes>
                <Route path="/" element={ <Home/> }/>
                <Route path="/sobre-nosotros" element={ <AboutUs/> }/>
                <Route path="/contacto" element={ <Contact/> }/>
                <Route path="/ingresa" element={ !user ? <Auth/> : <Navigate to="/" /> }/>
                <Route path="*" element={ <NotFound/> }/>
            </Routes>
            <Footer />
        </BrowserRouter>
    </>
}

export { RouterApp }