import React from 'react'
import { Link } from 'react-router'
import "../styles/Navbar.css"

const Navbar = () => {
    return (
        <div>
            {/* NAVBAR */}
            <header className="navbar">
                <a href="#home" className="logo">
                    <img src="/logo.png" alt="Urfi Shoe" />
                    Urfi
                </a>
                <nav>
                    <Link className="active" to={"../"}>Home</Link>
                    <Link to={"/products"}>Products</Link>
                </nav>
            </header>
        </div>
    )
}

export default Navbar
