import { Link } from "react-router"
import "../styles/Footer.css"

const Footer = () => {
    return (
        <div>
            {/* FOOTER */}
            <footer className="footer">
                <div className="footer-main">


                    <a href="#home" className="footer-logo">
                        <img src="/logo.png" alt="Urfi Shoe" />
                        Urfi
                    </a>

                    <p>Care for your shoes. Respect every step.</p>

                    <div className="footer-links">
                        <Link to={"../"}>Home</Link>
                        <Link to={"/products"}>Products</Link>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>© 2026 ShowCare. All rights reserved.</p>
                    {/* mujhe is me kush na kuch likhna ha jese owner ka naam ya website ke builder ka naam */}
                </div>
            </footer>
        </div>
    )
}

export default Footer
