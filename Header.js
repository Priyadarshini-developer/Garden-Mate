
import React from 'react'
import { Link } from 'react-router-dom'
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Nav, Navbar } from 'react-bootstrap'
import logoImage from './Assets/logo.png'
import { useNavigate } from 'react-router-dom'

const Header = () => {
    const navigate = useNavigate()
    const [search, setSearch] = React.useState("")
//TO ACTION FROM THE FORM SUBMISSION
    const handleSearch = (e) => {
        e.preventDefault()
        navigate(`/product?search=${encodeURIComponent(search)}`)
    }
    return (
        <>
            <style>
                {`
                    .staff-access {
                        display: flex;
                        align-items: center;
                        gap: 12px;
                        margin-left: 20px;
                        padding-left: 15px;
                        border-left: 2px solid #11a941;
                    }
                    .staff-title {
                        color: #11a941;
                        font-weight: bold;
                        font-size: 15px;
                        white-space: nowrap;
                    }
                    .staff-access .links {
                        color: #444;
                        text-decoration: none;
                    }
                    .staff-access .links:hover {
                        color: #11a941;
                    }
                    @media(max-width: 768px) {
                        
                    }
                `}
            </style>
            <section className='header'>
                <div className='container'>
                    <div className='header-nav'>
                        <div className='img'><img src={logoImage} alt='logo' /></div>
                        <div className='logo'>Garden<span className='logo1'>Mate</span></div>
                        <form onSubmit={handleSearch}>
                            <input type="search" placeholder="Search Plants..." className="search" value={search} onChange={(e) => setSearch(e.target.value)} /> </form>
                        <ul className='nav-icons'>
                            <li><Link className='icons' to="/wish"><i className='bi bi-heart-fill'></i></Link></li>
                            <li><Link className='icons' to="/cart"><i className='bi bi-cart-fill'></i></Link></li>
                            <li><Link className='icons' to="/profile"><i className='bi bi-person-circle'></i></Link></li>
                        </ul>
                    </div>
                    <Navbar expand="lg">
                        <Navbar.Toggle className='menu-toggle' id='basic-navbar-nav' />
                        <Navbar.Collapse aria-controls='basic-navbar-nav'>
                            <Nav className='navbar'>
                                <Nav.Link className='links' as={Link} to="/">Home</Nav.Link>
                                <Nav.Link className='links' as={Link} to="/product">Product</Nav.Link>
                                <Nav.Link className='links' as={Link} to="/cate">Categories</Nav.Link>
                                <Nav.Link className='links' as={Link} to="/contact">Contact</Nav.Link>
                                <Nav.Link className='links' as={Link} to="/care">Plantcare</Nav.Link>
                                <Nav.Link className='links' as={Link} to="/sign">Sign-up</Nav.Link>
                                <Nav.Link className='links' as={Link} to="/login">Login</Nav.Link>
                                <div className='staff-access'>
                                    <span className='staff-title'>Staff Access</span>
                                    <Nav.Link className='links' as={Link} to="/admin">Admin</Nav.Link>
                                    <Nav.Link className='links' as={Link} to="/delivery">Delivery</Nav.Link>
                                </div>
                            </Nav>
                        </Navbar.Collapse>
                    </Navbar>
                </div>
            </section>
        </>
    )
}
export default Header
