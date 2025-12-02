import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="container">
                    <div className="footer-grid">
                        <div className="footer-brand">
                            <div className="footer-logo">
                                <span className="logo-text">TopTier</span>
                                <span className="logo-accent">Elite Fitness</span>
                            </div>
                            <p className="footer-tagline">
                                Transforming lives through personalized fitness coaching for adults 50+
                            </p>
                            <div className="footer-social">
                                <a href="https://www.facebook.com/profile.php?id=100094731153018" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Facebook">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                    </svg>
                                </a>
                                <a href="https://www.instagram.com/rikfit2016/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                    </svg>
                                </a>
                            </div>
                        </div>

                        <div className="footer-links">
                            <h4>Quick Links</h4>
                            <ul>
                                <li><a onClick={() => scrollToSection('home')}>Home</a></li>
                                <li><a onClick={() => scrollToSection('services')}>Services</a></li>
                                <li><a onClick={() => scrollToSection('about')}>About</a></li>
                                <li><a onClick={() => scrollToSection('testimonials')}>Testimonials</a></li>
                                <li><a onClick={() => scrollToSection('contact')}>Contact</a></li>
                            </ul>
                        </div>

                        <div className="footer-links">
                            <h4>Services</h4>
                            <ul>
                                <li><a>Corrective Exercise</a></li>
                                <li><a>Personal Training</a></li>
                                <li><a>Nutrition Coaching</a></li>
                                <li><a>Injury Prevention</a></li>
                            </ul>
                        </div>

                        <div className="footer-contact">
                            <h4>Contact Info</h4>
                            <ul>
                                <li>
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path d="M18.3333 14.1V16.6C18.3343 16.8321 18.2867 17.0618 18.1937 17.2745C18.1008 17.4871 17.9644 17.678 17.7934 17.8349C17.6224 17.9918 17.4205 18.1112 17.2006 18.1856C16.9808 18.26 16.7478 18.2876 16.5167 18.2667C13.9523 17.988 11.489 17.1118 9.32499 15.7083C7.31151 14.4289 5.60443 12.7218 4.32499 10.7083C2.91663 8.53438 2.04019 6.05916 1.76666 3.48334C1.74583 3.25292 1.77321 3.02067 1.84707 2.80139C1.92092 2.58211 2.03963 2.38064 2.19562 2.2098C2.35162 2.03896 2.54149 1.90232 2.75314 1.80881C2.9648 1.7153 3.1936 1.66692 3.42499 1.66667H5.92499C6.32953 1.6627 6.72148 1.80582 7.028 2.06953C7.33452 2.33324 7.53155 2.69946 7.58332 3.1C7.68011 3.90007 7.86283 4.68562 8.12499 5.44167C8.2402 5.73995 8.26804 6.06409 8.20547 6.37688C8.1429 6.68967 7.99262 6.97843 7.77499 7.20834L6.74166 8.24167C7.92795 10.3284 9.67176 12.0722 11.7583 13.2583L12.7917 12.225C13.0216 12.0074 13.3103 11.8571 13.6231 11.7945C13.9359 11.732 14.26 11.7598 14.5583 11.875C15.3144 12.1372 16.0999 12.3199 16.9 12.4167C17.3048 12.4688 17.6745 12.6694 17.9388 12.9813C18.203 13.2932 18.3435 13.6913 18.3333 14.1Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <a href="tel:+19549145370">+1 (954) 914-5370</a>
                                </li>
                                <li>
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path d="M3.33334 3.33334H16.6667C17.5833 3.33334 18.3333 4.08334 18.3333 5.00001V15C18.3333 15.9167 17.5833 16.6667 16.6667 16.6667H3.33334C2.41668 16.6667 1.66668 15.9167 1.66668 15V5.00001C1.66668 4.08334 2.41668 3.33334 3.33334 3.33334Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M18.3333 5L10 10.8333L1.66666 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <a href="mailto:toptier.ptfitness@gmail.com">toptier.ptfitness@gmail.com</a>
                                </li>
                                <li>
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path d="M17.5 8.33334C17.5 14.1667 10 19.1667 10 19.1667C10 19.1667 2.5 14.1667 2.5 8.33334C2.5 6.34421 3.29018 4.4366 4.6967 3.03007C6.10322 1.62355 8.01088 0.833344 10 0.833344C11.9891 0.833344 13.8968 1.62355 15.3033 3.03007C16.7098 4.4366 17.5 6.34421 17.5 8.33334Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M10 10.8333C11.3807 10.8333 12.5 9.71406 12.5 8.33334C12.5 6.95263 11.3807 5.83334 10 5.83334C8.61929 5.83334 7.5 6.95263 7.5 8.33334C7.5 9.71406 8.61929 10.8333 10 10.8333Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <span>South Florida</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container">
                    <div className="footer-bottom-content">
                        <p>&copy; {currentYear} TopTier Elite Fitness. All rights reserved.</p>
                        <p className="footer-credit">
                            Built with ❤️ by <a href="https://github.com/James315man" target="_blank" rel="noopener noreferrer">James</a>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
