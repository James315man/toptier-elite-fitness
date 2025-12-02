import './Hero.css';

const Hero = () => {
    const scrollToContact = () => {
        const element = document.getElementById('contact');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="home" className="hero">
            <div className="hero-background">
                <div className="hero-gradient-orb orb-1"></div>
                <div className="hero-gradient-orb orb-2"></div>
                <div className="hero-gradient-orb orb-3"></div>
            </div>

            <div className="container hero-container">
                <div className="hero-content">
                    <div className="hero-badge fade-in-up">
                        <span className="badge-icon">💪</span>
                        <span>33+ Years of Hands-On Experience</span>
                    </div>

                    <h1 className="hero-title fade-in-up" style={{ animationDelay: '0.1s' }}>
                        Become The Best<br />
                        <span className="gradient-text-accent">Version of You</span>
                    </h1>

                    <p className="hero-description fade-in-up" style={{ animationDelay: '0.2s' }}>
                        My program is a unique one-to-one style of basic martial arts with resistance training.
                        It's not only fun but your fast track to being independent in any health club environment.
                    </p>

                    <div className="hero-cta fade-in-up" style={{ animationDelay: '0.3s' }}>
                        <a href="tel:+19549145370" className="btn btn-primary">
                            <span>Call Today</span>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </a>
                        <button onClick={scrollToContact} className="btn btn-secondary">
                            Learn More
                        </button>
                    </div>

                    <div className="hero-stats fade-in-up" style={{ animationDelay: '0.4s' }}>
                        <div className="stat-item">
                            <div className="stat-number gradient-text">33+</div>
                            <div className="stat-label">Years Experience</div>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <div className="stat-number gradient-text-secondary">4th</div>
                            <div className="stat-label">Dan Black Belt</div>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <div className="stat-number gradient-text-accent">100%</div>
                            <div className="stat-label">Attention</div>
                        </div>
                    </div>
                </div>

                <div className="hero-image fade-in-up" style={{ animationDelay: '0.2s' }}>
                    <div className="image-wrapper float">
                        <div className="image-glow"></div>
                        <div className="image-placeholder">
                            <img src="/rik-physique.png" alt="Rik Pagan - TopTier Elite Fitness" className="hero-img" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="hero-scroll-indicator">
                <div className="scroll-mouse">
                    <div className="scroll-wheel"></div>
                </div>
                <span>Scroll to explore</span>
            </div>
        </section>
    );
};

export default Hero;
