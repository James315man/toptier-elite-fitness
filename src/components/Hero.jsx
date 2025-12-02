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
                        <span>30+ Years of Fitness Excellence</span>
                    </div>

                    <h1 className="hero-title fade-in-up" style={{ animationDelay: '0.1s' }}>
                        Transform Your Body,<br />
                        <span className="gradient-text-accent">Reclaim Your Strength</span>
                    </h1>

                    <p className="hero-description fade-in-up" style={{ animationDelay: '0.2s' }}>
                        Specialized fitness coaching for adults 50+. Expert guidance in corrective exercise,
                        injury prevention, and sustainable strength training for lasting results.
                    </p>

                    <div className="hero-cta fade-in-up" style={{ animationDelay: '0.3s' }}>
                        <a href="tel:+19549145370" className="btn btn-primary">
                            <span>Start Your Journey</span>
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
                            <div className="stat-number gradient-text">30+</div>
                            <div className="stat-label">Years Experience</div>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <div className="stat-number gradient-text-secondary">500+</div>
                            <div className="stat-label">Clients Transformed</div>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <div className="stat-number gradient-text-accent">100%</div>
                            <div className="stat-label">Personalized Programs</div>
                        </div>
                    </div>
                </div>

                <div className="hero-image fade-in-up" style={{ animationDelay: '0.2s' }}>
                    <div className="image-wrapper float">
                        <div className="image-glow"></div>
                        <div className="image-placeholder">
                            <svg width="100%" height="100%" viewBox="0 0 400 500" fill="none">
                                <rect width="400" height="500" rx="20" fill="url(#heroGradient)" />
                                <defs>
                                    <linearGradient id="heroGradient" x1="0" y1="0" x2="400" y2="500" gradientUnits="userSpaceOnUse">
                                        <stop stopColor="#667eea" stopOpacity="0.3" />
                                        <stop offset="1" stopColor="#764ba2" stopOpacity="0.3" />
                                    </linearGradient>
                                </defs>
                                <text x="50%" y="50%" textAnchor="middle" fill="white" fontSize="60" fontWeight="bold" opacity="0.5">💪</text>
                            </svg>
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
