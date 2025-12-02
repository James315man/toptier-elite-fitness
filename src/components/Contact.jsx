import { useState } from 'react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        // For now, just open email client with the data
        const subject = encodeURIComponent('Fitness Consultation Request');
        const body = encodeURIComponent(
            `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nMessage:\n${formData.message}`
        );
        window.location.href = `mailto:toptier.ptfitness@gmail.com?subject=${subject}&body=${body}`;
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <section id="contact" className="contact">
            <div className="container">
                <div className="contact-header">
                    <div className="section-badge fade-in-up">
                        <span>Get In Touch</span>
                    </div>
                    <h2 className="fade-in-up" style={{ animationDelay: '0.1s' }}>
                        Ready to <span className="gradient-text-accent">Transform Your Life?</span>
                    </h2>
                    <p className="contact-subtitle fade-in-up" style={{ animationDelay: '0.2s' }}>
                        Take the first step towards a stronger, healthier you. Contact us today!
                    </p>
                </div>

                <div className="contact-content">
                    <div className="contact-info fade-in-up" style={{ animationDelay: '0.3s' }}>
                        <div className="info-card glass-card">
                            <div className="info-icon">📞</div>
                            <h3>Call Us</h3>
                            <a href="tel:+19549145370" className="info-link">+1 (954) 914-5370</a>
                            <p>Available for consultations</p>
                        </div>

                        <div className="info-card glass-card">
                            <div className="info-icon">📧</div>
                            <h3>Email Us</h3>
                            <a href="mailto:toptier.ptfitness@gmail.com" className="info-link">
                                toptier.ptfitness@gmail.com
                            </a>
                            <p>We'll respond within 24 hours</p>
                        </div>

                        <div className="info-card glass-card">
                            <div className="info-icon">📍</div>
                            <h3>Location</h3>
                            <p className="info-text">South Florida</p>
                            <p>Serving Delray Beach, Boynton Beach & surrounding areas</p>
                        </div>

                        <div className="info-card glass-card">
                            <div className="info-icon">⏰</div>
                            <h3>Training Hours</h3>
                            <p className="info-text">By Appointment Only</p>
                            <p>Please leave a voicemail - I give 100% attention to clients (No cellphones in session!)</p>
                        </div>
                    </div>

                    <div className="contact-form-wrapper fade-in-up" style={{ animationDelay: '0.4s' }}>
                        <form onSubmit={handleSubmit} className="contact-form glass-card">
                            <h3>Send Us a Message</h3>

                            <div className="form-group">
                                <label htmlFor="name">Full Name *</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="John Doe"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">Email Address *</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    placeholder="john@example.com"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="phone">Phone Number *</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                    placeholder="+1 (954) 123-4567"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">Your Message *</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows="5"
                                    placeholder="Tell us about your fitness goals..."
                                ></textarea>
                            </div>

                            <button type="submit" className="btn btn-primary btn-full">
                                Send Message
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path d="M18.3333 1.66669L9.16667 10.8334" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M18.3333 1.66669L12.5 18.3334L9.16667 10.8334L1.66667 7.50002L18.3333 1.66669Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
