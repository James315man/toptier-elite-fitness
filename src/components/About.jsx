import './About.css';

const About = () => {
    const highlights = [
        { number: '33+', label: 'Years Experience' },
        { number: '4th', label: 'Dan Black Belt' },
        { number: 'ISSA', label: 'Certified Trainer' },
        { number: '100%', label: 'Client Focus' }
    ];

    return (
        <section id="about" className="about">
            <div className="container">
                <div className="about-content">
                    <div className="about-image fade-in-up">
                        <div className="image-wrapper">
                            <div className="image-glow-about"></div>
                            <div className="about-image-placeholder">
                                <img src="/rik-headshot.png" alt="Rik Pagan Headshot" className="about-img" />
                            </div>
                            <div className="about-badge">
                                <span className="badge-icon">⭐</span>
                                <span>ISSA Certified Expert</span>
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
                                <strong>Hello, my name is Rik.</strong> I am a Fitness Trainer in the Palm Beach County area with over 33 years of experience specializing in resistance training, cardiovascular health, martial arts, and practical nutrition tips anyone can follow for life.
                            </p>

                            <p>
                                I have worked with all levels of fitness and health, from the very beginner to the advanced athlete. My program is a unique one-to-one style of basic martial arts with resistance training that is not only fun but your fast track to being independent in any health club or gym environment.
                            </p>

                            <p>
                                <strong>Why choose me?</strong> I am a 4th Dan Black Belt in Taekwondo (World Taekwondo Federation) and ISSA Certified. I work by appointment only to ensure my clients get 100% of my attention—no cellphones while in session!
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
