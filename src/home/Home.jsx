
import "./home.css";

const products = [
    {
        id: 1,
        name: "Leather Cleaner",
        description: "Deep cleans and restores leather.",
        price: "$12.99",
        image:
            "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=700",
        category: "CLEANING",
    },
    {
        id: 2,
        name: "Premium Shoe Polish",
        description: "Adds a lasting shine and protection.",
        price: "$9.99",
        image:
            "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=700",
        category: "POLISH",
    },
    {
        id: 3,
        name: "Water Repellent",
        description: "Helps protect shoes from water and stains.",
        price: "$14.99",
        image:
            "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700",
        category: "PROTECTION",
    },
];

function Home() {
    return (
        <div className="website">

            {/* NAVBAR */}
            <header className="navbar">
                <a href="#home" className="logo">
                    <img src="/logo.png" alt="Urfi Shoe" />
                    Urfi
                </a>

                <nav>
                    <a className="active" href="#home">Home</a>
                    <a href="#products">Products</a>
                    <a href="#contact">Contact</a>
                </nav>

                {/* <a href="#products" className="nav-button">
                    Shop Now <span>↗</span>
                </a> */}
            </header>

            {/* HERO */}
            <main>
                <section className="hero" id="home">
                    <div className="hero-content">
                        <div className="eyebrow">
                            <span></span>
                            PREMIUM SHOE CARE
                        </div>

                        <h1>
                            Care Today,
                            <br />
                            <span>Last Longer.</span>
                        </h1>

                        <p>
                            Keep your shoes looking their best.
                            Discover premium care products made
                            to clean, protect and maintain your footwear.
                        </p>

                        <div className="hero-actions">
                            <a href="#products" className="primary-button">
                                Explore Products <span>→</span>
                            </a>
                            <a href="#contact" className="text-button">
                                Contact Us
                            </a>
                        </div>

                        <div className="hero-note">
                            <span>01</span>
                            QUALITY PRODUCTS. EVERY STEP.
                        </div>
                    </div>

                    <div className="hero-visual">
                        <img
                            src="https://images.unsplash.com/photo-1614252369475-5315f2e1a9c4?w=1200"
                            alt="Premium leather footwear"
                        />
                        <div className="visual-caption">
                            <span>THE ART OF SHOE CARE</span>
                            <strong>Made for lasting quality.</strong>
                        </div>
                    </div>
                </section>

                {/* BRAND STRIP */}
                <section className="brand-strip">
                    <span>QUALITY</span>
                    <i></i>
                    <span>CARE</span>
                    <i></i>
                    <span>PROTECTION</span>
                    <i></i>
                    <span>CONFIDENCE</span>
                </section>

                {/* PRODUCTS */}
                <section className="products-section" id="products">
                    <div className="section-top">
                        <div>
                            <div className="eyebrow">
                                <span></span>
                                OUR COLLECTION
                            </div>
                            <h2>Products That Care.</h2>
                            <p>
                                Thoughtfully selected essentials for
                                keeping your footwear in great condition.
                            </p>
                        </div>

                        <span className="collection-number">
                            01 — 03
                        </span>
                    </div>

                    <div className="product-grid">
                        {products.map((product) => (
                            <article className="product-card" key={product.id}>
                                <div className="product-image">
                                    <img src={product.image} alt={product.name} />

                                    <span className="product-category">
                                        {product.category}
                                    </span>
                                </div>

                                <div className="product-info">
                                    <div>
                                        <h3>{product.name}</h3>
                                        <p>{product.description}</p>
                                    </div>

                                    <div className="product-bottom">
                                        <strong>{product.price}</strong>
                                        <a href="#contact" aria-label={`Inquire about ${product.name}`}>
                                            Inquire <span>↗</span>
                                        </a>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                {/* CONTACT */}
                <section className="contact-section" id="contact">
                    <div className="contact-content">
                        <div className="eyebrow">
                            <span></span>
                            GET IN TOUCH
                        </div>

                        <h2>
                            We're Here
                            <br />
                            <span>To Help.</span>
                        </h2>

                        <p>
                            Have questions about our products?
                            Get in touch with us. We'd love to hear from you.
                        </p>

                        <div className="contact-details">
                            <div>
                                <span>EMAIL</span>
                                <a href="mailto:hello@showcare.com">
                                    hello@showcare.com
                                </a>
                            </div>

                            <div>
                                <span>PHONE</span>
                                <a href="tel:+923001234567">
                                    +92 300 1234567
                                </a>
                            </div>
                        </div>
                    </div>

                    <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                        <h3>Send us a message</h3>
                        <p>Fill in the details below and we'll be in touch.</p>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="name">Your Name</label>
                                <input
                                    id="name"
                                    type="text"
                                    placeholder="Enter your name"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">Your Email</label>
                                <input
                                    id="email"
                                    type="email"
                                    placeholder="Enter your email"
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="message">Your Message</label>
                            <textarea
                                id="message"
                                rows="5"
                                placeholder="How can we help you?"
                                required
                            ></textarea>
                        </div>

                        <button type="submit">
                            Send Message <span>→</span>
                        </button>
                    </form>
                </section>
            </main>

            {/* FOOTER */}
            <footer className="footer">
                <div className="footer-main">
                    <a href="#home" className="logo footer-logo">
                        <span className="logo-icon">S</span>
                        Show<span>Care</span>
                    </a>

                    <p>Care for your shoes. Respect every step.</p>

                    <div className="footer-links">
                        <a href="#home">Home</a>
                        <a href="#products">Products</a>
                        <a href="#contact">Contact</a>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>© 2026 ShowCare. All rights reserved.</p>
                    <a href="#home">BACK TO TOP ↑</a>
                </div>
            </footer>

        </div>
    );
}

export default Home;
