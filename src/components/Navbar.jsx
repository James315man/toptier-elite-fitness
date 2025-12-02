import { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setMobileMenuOpen(false);
        }
    };

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container navbar-container">
                <div className="navbar-logo" onClick={() => scrollToSection('home')}>
                    <img src="/logo-cropped.png" alt="TopTier Elite Fitness" className="logo-image" />
                </div>

                <div className={`navbar-menu ${mobileMenuOpen ? 'active' : ''}`}>
                    <a onClick={() => scrollToSection('home')} className="nav-link">Home</a>
                    <a onClick={() => scrollToSection('services')} className="nav-link">Services</a>
                    <a onClick={() => scrollToSection('about')} className="nav-link">About</a>
                    <a onClick={() => scrollToSection('testimonials')} className="nav-link">Testimonials</a>
                    <a onClick={() => scrollToSection('contact')} className="nav-link">Contact</a>
                </div>

                <div className="navbar-cta">
                    <a href="tel:+19549145370" className="btn btn-primary">Book Now</a>
                </div>

                <button
                    className={`mobile-menu-toggle ${mobileMenuOpen ? 'active' : ''}`}
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
