import { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import { toast } from 'react-toastify';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real app, this would send data to backend
        toast.success('Message sent! We\'ll get back to you soon.');
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <div className="contact-page">
            {/* Hero Section */}
            <section className="contact-hero">
                <div className="container">
                    <h1 className="contact-title">Get In Touch</h1>
                    <p className="contact-subtitle">
                        Have questions? We'd love to hear from you!
                    </p>
                </div>
            </section>

            <div className="container">
                <div className="contact-content">
                    {/* Contact Form */}
                    <div className="contact-form-section">
                        <h2>Send us a Message</h2>
                        <p className="form-intro">
                            Fill out the form below and we'll get back to you as soon as possible.
                        </p>

                        <form onSubmit={handleSubmit} className="contact-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Your Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="form-input"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="form-input"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Subject</label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    className="form-input"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Message</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="form-textarea"
                                    rows="6"
                                    required
                                ></textarea>
                            </div>

                            <button type="submit" className="btn btn-primary btn-lg">
                                <FiSend /> Send Message
                            </button>
                        </form>
                    </div>

                    {/* Contact Info */}
                    <div className="contact-info-section">
                        <h2>Contact Information</h2>
                        <p className="info-intro">
                            You can also reach us through the following channels:
                        </p>

                        <div className="contact-methods">
                            <div className="contact-method">
                                <div className="method-icon">
                                    <FiMail />
                                </div>
                                <div className="method-content">
                                    <h3>Email</h3>
                                    <a href="mailto:support@mobileshop.com">support@mobileshop.com</a>
                                    <p>We'll respond within 24 hours</p>
                                </div>
                            </div>

                            <div className="contact-method">
                                <div className="method-icon">
                                    <FiPhone />
                                </div>
                                <div className="method-content">
                                    <h3>Phone</h3>
                                    <a href="tel:+911234567890">+91 123 456 7890</a>
                                    <p>Mon-Sat, 9 AM - 6 PM IST</p>
                                </div>
                            </div>

                            <div className="contact-method">
                                <div className="method-icon">
                                    <FiMapPin />
                                </div>
                                <div className="method-content">
                                    <h3>Office</h3>
                                    <p>
                                        123 Tech Park, MG Road<br />
                                        Bangalore, Karnataka 560001<br />
                                        India
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="business-hours">
                            <h3>Business Hours</h3>
                            <div className="hours-list">
                                <div className="hours-item">
                                    <span>Monday - Friday</span>
                                    <span>9:00 AM - 6:00 PM</span>
                                </div>
                                <div className="hours-item">
                                    <span>Saturday</span>
                                    <span>10:00 AM - 4:00 PM</span>
                                </div>
                                <div className="hours-item">
                                    <span>Sunday</span>
                                    <span>Closed</span>
                                </div>
                            </div>
                        </div>

                        <div className="social-section">
                            <h3>Follow Us</h3>
                            <p>Stay connected on social media</p>
                            <div className="social-links">
                                <a href="#" className="social-link">Facebook</a>
                                <a href="#" className="social-link">Twitter</a>
                                <a href="#" className="social-link">Instagram</a>
                                <a href="#" className="social-link">LinkedIn</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* FAQ Section */}
            <section className="faq-section">
                <div className="container">
                    <h2 className="section-title">Frequently Asked Questions</h2>
                    <div className="faq-grid">
                        <div className="faq-item">
                            <h4>What is your return policy?</h4>
                            <p>We offer a 7-day return policy on all products. Items must be unused and in original packaging.</p>
                        </div>
                        <div className="faq-item">
                            <h4>Do you ship internationally?</h4>
                            <p>Currently, we only ship within India. International shipping will be available soon.</p>
                        </div>
                        <div className="faq-item">
                            <h4>How long does delivery take?</h4>
                            <p>Most orders are delivered within 2-3 business days, depending on your location.</p>
                        </div>
                        <div className="faq-item">
                            <h4>Are your products authentic?</h4>
                            <p>Yes! All our products are sourced from authorized distributors and come with manufacturer warranty.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;


