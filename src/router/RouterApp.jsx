import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Header } from "../components/Header"
import { ScrollToTop } from "../components/ScrollToTop"
import { Home } from "../views/Home"
import { AboutUs } from "../views/AboutUs"
import { Contact } from "../views/Contact"
import { Auth } from "../views/Auth"

const RouterApp = () => {
    
    return <>
        <BrowserRouter>
            <ScrollToTop />
            <Header />
            <Routes>
                <Route path="/" element={ <Home/> }/>
                <Route path="/sobre-nosotros" element={ <AboutUs/> }/>
                <Route path="/contacto" element={ <Contact/> }/>
                <Route path="/ingresa" element={ <Auth/> }/>
            </Routes>
        </BrowserRouter>
    </>
}

export { RouterApp }