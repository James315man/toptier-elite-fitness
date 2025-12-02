import './Services.css';

const Services = () => {
    const services = [
        {
            icon: '🎯',
            title: 'Corrective Exercise',
            description: 'Specialized programs to address muscle imbalances, improve posture, and prevent injuries through targeted movements.',
            features: ['Posture Correction', 'Injury Prevention', 'Movement Assessment']
        },
        {
            icon: '💪',
            title: 'Tailored Training Programs',
            description: 'Fully customized workout plans designed specifically for your fitness level, goals, and physical capabilities.',
            features: ['Personalized Workouts', 'Progressive Overload', 'Strength Building']
        },
        {
            icon: '🥗',
            title: 'Customized Nutrition Plans',
            description: 'Evidence-based nutrition guidance to fuel your body properly and support your fitness transformation.',
            features: ['Meal Planning', 'Macro Tracking', 'Sustainable Habits']
        },
        {
            icon: '📞',
            title: 'Accountability & Support',
            description: 'Regular check-ins, progress tracking, and ongoing support to keep you motivated and on track.',
            features: ['Weekly Check-ins', 'Progress Tracking', '24/7 Support']
        }
    ];

    return (
        <section id="services" className="services">
            <div className="container">
                <div className="services-header">
                    <div className="section-badge fade-in-up">
                        <span>What We Offer</span>
                    </div>
                    <h2 className="fade-in-up" style={{ animationDelay: '0.1s' }}>
                        Comprehensive Fitness <span className="gradient-text">Solutions</span>
                    </h2>
                    <p className="services-subtitle fade-in-up" style={{ animationDelay: '0.2s' }}>
                        Everything you need to achieve sustainable, long-term results at any age
                    </p>
                </div>

                <div className="services-grid">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="service-card glass-card fade-in-up"
                            style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                        >
                            <div className="service-icon">{service.icon}</div>
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>
                            <ul className="service-features">
                                {service.features.map((feature, idx) => (
                                    <li key={idx}>
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                            <path d="M16.6667 5L7.50004 14.1667L3.33337 10" stroke="url(#checkGradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            <defs>
                                                <linearGradient id="checkGradient" x1="3.33337" y1="5" x2="16.6667" y2="14.1667" gradientUnits="userSpaceOnUse">
                                                    <stop stopColor="#667eea" />
                                                    <stop offset="1" stopColor="#764ba2" />
                                                </linearGradient>
                                            </defs>
                                        </svg>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="services-cta fade-in-up" style={{ animationDelay: '0.7s' }}>
                    <a href="tel:+19549145370" className="btn btn-primary">
                        Get Started Today
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Services;
