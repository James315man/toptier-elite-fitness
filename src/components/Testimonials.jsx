import { useState } from 'react';
import './Testimonials.css';

const Testimonials = () => {
    const testimonials = [
        {
            name: 'Eileen',
            location: 'Boynton Beach, FL',
            rating: 5,
            text: 'I would highly recommend fitness training by top-tier personal trainer with Rick. I have gotten in great shape as well as my diet has improved. Couldn\'t be happier, friends tell me how great I look.',
            highlight: 'Great shape & improved diet'
        },
        {
            name: 'Stacey',
            age: '65 Y/O',
            location: 'Delray Beach, FL',
            rating: 5,
            text: 'Exercising at the gym was a very intimidating prospect for me. Not only have I never been to a gym, I wouldn\'t know at my age what to do once I go there. I hired Rik to be my guide and help me begin this new journey. And it\'s been remarkable. After 4+ months of meeting Rik 3x per week, I can feel my body changing in terms of strength, posture, flexibility, size and energy.',
            highlight: 'Remarkable transformation in 4 months'
        },
        {
            name: 'Janyce Goldstein',
            age: '76 Y/O',
            location: 'Community Exercise Center',
            rating: 5,
            text: 'I have been Rik\'s client since February 2024. I am 76 years old and am very strong and healthy after having him as my trainer. When we first met, I was suffering from a "falling down" problem and was unable to get up from the ground unless someone found me and pulled me back up. After a twice weekly program together for a year, I am a new person. I am incredibly strong, flexible, walk totally on my own ability and can get up and down with no stress or anxiety.',
            highlight: 'From falling down to incredibly strong at 76'
        },
        {
            name: 'Carlos Conde',
            company: 'Castle Rock Hormone Health',
            location: 'St. Augustine',
            rating: 5,
            text: 'Subject matter expert with result oriented programs.',
            highlight: 'Expert with results'
        },
        {
            name: 'Luis Rivera',
            company: 'Echelon Payments',
            location: 'C/C Processing',
            rating: 5,
            text: 'Rik is a true Pro and authentic to his craft. Always encouraging you to hit your goals in a supportive and knowledgeable way.',
            highlight: 'True professional & authentic'
        },
        {
            name: 'Tom Ferrante',
            company: 'Brightview Commercial Capital',
            rating: 5,
            text: 'Rik, Is informed and communicates with clients. He helps set reasonable goals, challenges that are achievable and keeps you motivated.',
            highlight: 'Informed & motivating'
        }
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    const nextTestimonial = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <section id="testimonials" className="testimonials">
            <div className="container">
                <div className="testimonials-header">
                    <div className="section-badge fade-in-up">
                        <span>Success Stories</span>
                    </div>
                    <h2 className="fade-in-up" style={{ animationDelay: '0.1s' }}>
                        Real Results from <span className="gradient-text-secondary">Real People</span>
                    </h2>
                    <p className="testimonials-subtitle fade-in-up" style={{ animationDelay: '0.2s' }}>
                        See what our clients have achieved with personalized training
                    </p>
                </div>

                <div className="testimonials-carousel fade-in-up" style={{ animationDelay: '0.3s' }}>
                    <button className="carousel-btn prev" onClick={prevTestimonial} aria-label="Previous testimonial">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>

                    <div className="testimonials-track">
                        {testimonials.map((testimonial, index) => {
                            let position = 'next';
                            if (index === currentIndex) position = 'active';
                            else if (index === (currentIndex - 1 + testimonials.length) % testimonials.length) position = 'prev';

                            return (
                                <div key={index} className={`testimonial-card glass-card ${position}`}>
                                    <div className="testimonial-header">
                                        <div className="testimonial-avatar">
                                            <span>{testimonial.name.charAt(0)}</span>
                                        </div>
                                        <div className="testimonial-info">
                                            <h4>{testimonial.name}</h4>
                                            <p className="testimonial-meta">
                                                {testimonial.age && <span>{testimonial.age} • </span>}
                                                {testimonial.company && <span>{testimonial.company} • </span>}
                                                {testimonial.location}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="testimonial-rating">
                                        {[...Array(testimonial.rating)].map((_, i) => (
                                            <span key={i} className="star">⭐</span>
                                        ))}
                                    </div>

                                    {testimonial.highlight && (
                                        <div className="testimonial-highlight">
                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                <path d="M13.3333 4L6.00004 11.3333L2.66671 8" stroke="url(#highlightGradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                <defs>
                                                    <linearGradient id="highlightGradient" x1="2.66671" y1="4" x2="13.3333" y2="11.3333" gradientUnits="userSpaceOnUse">
                                                        <stop stopColor="#43e97b" />
                                                        <stop offset="1" stopColor="#38f9d7" />
                                                    </linearGradient>
                                                </defs>
                                            </svg>
                                            <span>{testimonial.highlight}</span>
                                        </div>
                                    )}

                                    <p className="testimonial-text">"{testimonial.text}"</p>
                                </div>
                            );
                        })}
                    </div>

                    <button className="carousel-btn next" onClick={nextTestimonial} aria-label="Next testimonial">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>

                <div className="testimonials-dots">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            className={`dot ${index === currentIndex ? 'active' : ''}`}
                            onClick={() => setCurrentIndex(index)}
                            aria-label={`Go to testimonial ${index + 1}`}
                        />
                    ))}
                </div>

                <div className="testimonials-cta fade-in-up" style={{ animationDelay: '0.5s' }}>
                    <p>Ready to write your own success story?</p>
                    <a href="tel:+19549145370" className="btn btn-primary">
                        Start Your Transformation
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
