import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiTrendingUp, FiPackage, FiZap } from 'react-icons/fi';
import ProductCard from '../../components/ProductCard/ProductCard';
import api from '../../utils/api';

const Home = () => {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [bestsellers, setBestsellers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async (isPolling = false) => {
            if (!isPolling) setLoading(true);
            try {
                const [featuredRes, bestsellersRes] = await Promise.all([
                    api.get('/products/featured'),
                    api.get('/products/bestsellers')
                ]);

                setFeaturedProducts(featuredRes.data.products);
                setBestsellers(bestsellersRes.data.products);
            } catch (error) {
                console.error('Error fetching products:', error);
            } finally {
                if (!isPolling) setLoading(false);
            }
        };

        fetchProducts();

        // Polling for live stock updates every 30 seconds
        const interval = setInterval(() => {
            fetchProducts(true);
        }, 30000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-bg-gradient"></div>
                <div className="container">
                    <div className="hero-content">
                        <div className="hero-text animate-fadeIn">
                            <h1 className="hero-title">
                                Premium Mobile Accessories
                                <span className="gradient-text"> For Your Lifestyle</span>
                            </h1>
                            <p className="hero-description">
                                Discover the finest collection of mobile accessories. From cases to chargers,
                                we've got everything to elevate your mobile experience.
                            </p>
                            <div className="hero-buttons">
                                <Link to="/products" className="btn btn-primary btn-lg">
                                    Shop Now <FiArrowRight />
                                </Link>
                                <Link to="/about" className="btn btn-outline btn-lg">
                                    Learn More
                                </Link>
                            </div>
                        </div>
                        <div className="hero-image animate-slideInRight">
                            <div className="floating-card card-1">
                                <FiPackage size={32} />
                                <div>
                                    <div className="floating-card-title">Fast Delivery</div>
                                    <div className="floating-card-text">2-3 Days</div>
                                </div>
                            </div>
                            <div className="floating-card card-2">
                                <FiZap size={32} />
                                <div>
                                    <div className="floating-card-title">Premium Quality</div>
                                    <div className="floating-card-text">Certified</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">
                                <FiPackage />
                            </div>
                            <h3 className="feature-title">Free Shipping</h3>
                            <p className="feature-description">
                                Free delivery on orders above PKR 999
                            </p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">
                                <FiZap />
                            </div>
                            <h3 className="feature-title">Premium Quality</h3>
                            <p className="feature-description">
                                100% authentic and certified products
                            </p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">
                                <FiTrendingUp />
                            </div>
                            <h3 className="feature-title">Best Prices</h3>
                            <p className="feature-description">
                                Competitive prices with great deals
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="products-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Featured Products</h2>
                        <Link to="/products" className="section-link">
                            View All <FiArrowRight />
                        </Link>
                    </div>

                    {loading ? (
                        <div className="loading-spinner">
                            <div className="spinner"></div>
                        </div>
                    ) : (
                        <div className="products-grid">
                            {featuredProducts.slice(0, 4).map((product) => (
                                <ProductCard key={product._id} product={product} />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Bestsellers */}
            <section className="products-section bestsellers-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Bestsellers</h2>
                        <Link to="/products?bestsellers=true" className="section-link">
                            View All <FiArrowRight />
                        </Link>
                    </div>

                    {loading ? (
                        <div className="loading-spinner">
                            <div className="spinner"></div>
                        </div>
                    ) : (
                        <div className="products-grid">
                            {bestsellers.slice(0, 4).map((product) => (
                                <ProductCard key={product._id} product={product} />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2 className="cta-title">Ready to upgrade your mobile experience?</h2>
                        <p className="cta-description">
                            Explore our complete collection of premium mobile accessories
                        </p>
                        <Link to="/products" className="btn btn-primary btn-lg">
                            Browse All Products <FiArrowRight />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;

