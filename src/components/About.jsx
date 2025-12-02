import './About.css';

const About = () => {
    const highlights = [
        { number: '30+', label: 'Years in Fitness' },
        { number: '500+', label: 'Lives Changed' },
        { number: '50+', label: 'Specialty Age Group' },
        { number: '100%', label: 'Dedication' }
    ];

    return (
        <section id="about" className="about">
            <div className="container">
                <div className="about-content">
                    <div className="about-image fade-in-up">
                        <div className="image-wrapper">
                            <div className="image-glow-about"></div>
                            <div className="about-image-placeholder">
                                <svg width="100%" height="100%" viewBox="0 0 500 600" fill="none">
                                    <rect width="500" height="600" rx="20" fill="url(#aboutGradient)" />
                                    <defs>
                                        <linearGradient id="aboutGradient" x1="0" y1="0" x2="500" y2="600" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#667eea" stopOpacity="0.3" />
                                            <stop offset="1" stopColor="#764ba2" stopOpacity="0.3" />
                                        </linearGradient>
                                    </defs>
                                    <text x="50%" y="50%" textAnchor="middle" fill="white" fontSize="80" fontWeight="bold" opacity="0.5">RIK</text>
                                </svg>
                            </div>
                            <div className="about-badge">
                                <span className="badge-icon">⭐</span>
                                <span>Certified Expert</span>
                            </div>
                        </div>
                    </div>

                    <div className="about-text">
                        <div className="section-badge fade-in-up">
                            <span>About Rik</span>
                        </div>

                        <h2 className="fade-in-up" style={{ animationDelay: '0.1s' }}>
                            Meet Your <span className="gradient-text">Fitness Coach</span>
                        </h2>

                        <div className="about-description fade-in-up" style={{ animationDelay: '0.2s' }}>
                            <p>
                                <strong>Rik Pagan</strong> brings over 30 years of fitness expertise, specializing in helping adults
                                aged 50 and older achieve their best physical condition through sustainable, science-backed training methods.
                            </p>

                            <p>
                                With a deep understanding of corrective exercise, injury prevention, and strength training,
                                Rik creates fully customized programs that address your unique needs, challenges, and goals.
                            </p>

                            <p>
                                His approach combines expert coaching with genuine care, ensuring you not only reach your
                                fitness goals but maintain them for life. Whether you're recovering from an injury, building
                                strength, or simply wanting to improve your quality of life, Rik is committed to your success.
                            </p>
                        </div>

                        <div className="about-highlights fade-in-up" style={{ animationDelay: '0.3s' }}>
                            {highlights.map((item, index) => (
                                <div key={index} className="highlight-item">
                                    <div className="highlight-number gradient-text">{item.number}</div>
                                    <div className="highlight-label">{item.label}</div>
                                </div>
                            ))}
                        </div>

                        <div className="about-cta fade-in-up" style={{ animationDelay: '0.4s' }}>
                            <a href="tel:+19549145370" className="btn btn-primary">
                                Schedule a Consultation
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
