import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Header } from "../components/Header"

const RouterApp = () => {
    
    return <>
        <BrowserRouter>
            <Header />
            <Routes>
                <Route path="/"/>
                <Route path="/sobre-nosotros"/>
                <Route path="/contacto"/>
                <Route path="/ingresa"/>
            </Routes>
        </BrowserRouter>
    </>
}

export { RouterApp }