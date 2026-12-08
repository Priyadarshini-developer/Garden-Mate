import React from 'react'
import { Link } from 'react-router-dom'
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/css/bootstrap.min.css';
const Footer = () => {
    return (
        <>
            <footer>
                <div className="footer-container">
                    <div className="footer-section">
                        <h2>Garden<span>Mate</span></h2>
                        <p>Bring nature into your home with beautiful plantsand everything you need for your garden.</p>
                        <div className="social-icons">
                            <i className="bi bi-instagram"></i>
                            <i className="bi bi-facebook"></i>
                            <i className="bi bi-twitter-x"></i>
                            <i className="bi bi-youtube"></i>
                        </div>
                    </div>
                    <div className="footer-section">
                        <h4>Quick Links</h4>
                        <Link to="/">Home</Link>
                        <Link to="/product">Products</Link>
                        <Link to="/cate">Categories</Link>
                    </div>
                    <div className="footer-section">
                        <h4>Customer Care</h4>
                        <Link to="/care">Plant Care</Link>
                        <Link to="/cart">Cart</Link>
                        <Link to="/wish">Wishlist</Link>
                        <Link to="/contact">Contact</Link>
                    </div>
                    <div className="footer-section">
                        <h4>Contact Us</h4>
                        <p><i className="bi bi-geo-alt"></i>4, Rajiv Gandhi Salai, Taramani, Chennai, Tamil Nadu 600113                        </p>
                        <p><i className="bi bi-telephone"></i>+91 98765 43210</p>
                        <p><i className="bi bi-envelope"></i>support@gardenmate.com</p>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>© 2026 GardenMate. All Rights Reserved.</p>
                </div>
            </footer>
        </>
    )
}

export default Footer
