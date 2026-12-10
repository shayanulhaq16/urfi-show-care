import { Outlet } from "react-router"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import WhatsAppButton from "../components/WhatsAppButton"

const Layout = () => {
    return (
        <>
            <Navbar />

            <Outlet />
            
             <WhatsAppButton />

            <Footer />
        </>
    )
}

export default Layout
