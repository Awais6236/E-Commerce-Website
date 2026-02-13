import { FiAward, FiShield, FiTruck, FiHeart, FiSmartphone } from 'react-icons/fi';

const About = () => {
    return (
        <div className="about-page">
            {/* Hero Section */}
            <section className="about-hero">
                <div className="container">
                    <h1 className="about-title">About MobileShop</h1>
                    <p className="about-subtitle">
                        Your trusted destination for premium mobile accessories
                    </p>
                </div>
            </section>

            {/* Story Section */}
            <section className="about-section">
                <div className="container">
                    <div className="about-story">
                        <div className="story-content">
                            <h2>Our Story</h2>
                            <p>
                                Founded in 2024, MobileShop has been at the forefront of providing
                                high-quality mobile accessories to tech enthusiasts across the country.
                                What started as a small passion project has now grown into a trusted
                                brand known for authenticity, quality, and customer satisfaction.
                            </p>
                            <p>
                                We believe that your mobile device deserves the best protection and
                                enhancement. That's why we carefully curate our product selection,
                                partnering only with reputable manufacturers who share our commitment
                                to excellence.
                            </p>
                        </div>
                        <div className="story-image">
                            <div className="relative group cursor-pointer">
                                <div className="absolute inset-0 bg-blue-600 rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                                <div className="relative flex items-center justify-center w-32 h-32 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[2.5rem] shadow-2xl transform group-hover:scale-110 transition-transform duration-500">
                                    <FiSmartphone className="text-white w-16 h-16" />
                                    <div className="absolute top-4 right-4 w-6 h-6 bg-yellow-400 rounded-full border-4 border-white dark:border-gray-900 animate-pulse"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="values-section">
                <div className="container">
                    <h2 className="section-title">Our Values</h2>
                    <div className="values-grid">
                        <div className="value-card">
                            <div className="value-icon">
                                <FiAward />
                            </div>
                            <h3>Quality First</h3>
                            <p>
                                We never compromise on quality. Every product is carefully tested
                                and verified before reaching our customers.
                            </p>
                        </div>

                        <div className="value-card">
                            <div className="value-icon">
                                <FiShield />
                            </div>
                            <h3>100% Authentic</h3>
                            <p>
                                All our products are sourced directly from authorized distributors,
                                ensuring complete authenticity.
                            </p>
                        </div>

                        <div className="value-card">
                            <div className="value-icon">
                                <FiTruck />
                            </div>
                            <h3>Fast Delivery</h3>
                            <p>
                                Quick and reliable delivery across India. Most orders are delivered
                                within 2-3 business days.
                            </p>
                        </div>

                        <div className="value-card">
                            <div className="value-icon">
                                <FiHeart />
                            </div>
                            <h3>Customer Love</h3>
                            <p>
                                Your satisfaction is our priority. We're here to help with any
                                questions or concerns you may have.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section">
                <div className="container">
                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-number">10,000+</div>
                            <div className="stat-label">Happy Customers</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">500+</div>
                            <div className="stat-label">Products</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">50+</div>
                            <div className="stat-label">Brands</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-number">4.8★</div>
                            <div className="stat-label">Average Rating</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="about-section mission-section">
                <div className="container">
                    <div className="mission-content">
                        <h2>Our Mission</h2>
                        <p className="mission-text">
                            To make premium mobile accessories accessible to everyone while
                            maintaining the highest standards of quality and customer service.
                            We strive to be more than just a store – we want to be your trusted
                            partner in protecting and enhancing your mobile experience.
                        </p>
                        <div className="mission-features">
                            <div className="mission-feature">
                                <span className="feature-emoji">✓</span>
                                <span>Competitive Pricing</span>
                            </div>
                            <div className="mission-feature">
                                <span className="feature-emoji">✓</span>
                                <span>Wide Product Range</span>
                            </div>
                            <div className="mission-feature">
                                <span className="feature-emoji">✓</span>
                                <span>Expert Support</span>
                            </div>
                            <div className="mission-feature">
                                <span className="feature-emoji">✓</span>
                                <span>Hassle-free Returns</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
