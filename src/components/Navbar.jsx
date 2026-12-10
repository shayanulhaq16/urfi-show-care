import React from 'react'
import { NavLink } from 'react-router'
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
                    <NavLink to="/">Home</NavLink>
                    <NavLink to="/products">Products</NavLink>
                </nav>
            </header>
        </div>
    )
}

export default Navbar
