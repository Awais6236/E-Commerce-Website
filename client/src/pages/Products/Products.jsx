import { useState, useEffect } from 'react';
import { FiSearch, FiFilter, FiMenu, FiX } from 'react-icons/fi';
import ProductCard from '../../components/ProductCard/ProductCard';
import api from '../../utils/api';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [sortBy, setSortBy] = useState('newest');
    const [showMobileFilters, setShowMobileFilters] = useState(false);

    const categories = [
        { value: 'all', label: 'All Products' },
        { value: 'cases', label: 'Cases' },
        { value: 'chargers', label: 'Chargers' },
        { value: 'headphones', label: 'Headphones' },
        { value: 'screen-protectors', label: 'Screen Protectors' },
        { value: 'cables', label: 'Cables' },
        { value: 'power-banks', label: 'Power Banks' },
        { value: 'holders', label: 'Holders' },
        { value: 'other', label: 'Other' }
    ];

    useEffect(() => {
        const controller = new AbortController();
        fetchProducts(false, controller.signal);

        // Polling for live stock updates every 30 seconds
        const interval = setInterval(() => {
            fetchProducts(true); // pass true to skip loading spinner
        }, 30000);

        return () => {
            controller.abort();
            clearInterval(interval);
        };
    }, [selectedCategory, sortBy, searchQuery]);

    const fetchProducts = async (isPolling = false, signal = null) => {
        if (!isPolling) setLoading(true);
        try {
            const params = new URLSearchParams();
            if (selectedCategory !== 'all') params.append('category', selectedCategory);
            if (searchQuery) params.append('search', searchQuery);
            if (sortBy) params.append('sort', sortBy);
            params.append('limit', '50');

            const response = await api.get(`/products?${params.toString()}`, { signal });
            setProducts(response.data.products);
        } catch (error) {
            if (error.name !== 'CanceledError' && error.name !== 'AbortError') {
                console.error('Error fetching products:', error);
            }
        } finally {
            if (!isPolling && !signal?.aborted) setLoading(false);
        }
    };

    return (
        <div className="products-page">
            <div className="products-hero">
                <div className="container">
                    <h1 className="products-hero-title">Browse Our Collection</h1>
                    <p className="products-hero-subtitle">
                        Discover premium mobile accessories for your lifestyle
                    </p>
                </div>
            </div>

            <div className="container">
                <div className="products-content">
                    {/* Mobile Filter Toggle */}
                    <button
                        onClick={() => setShowMobileFilters(!showMobileFilters)}
                        className="lg:hidden flex items-center justify-center gap-2 w-full py-4 bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 mb-4 text-gray-900 dark:text-white font-bold"
                    >
                        {showMobileFilters ? <FiX size={20} /> : <FiMenu size={20} />}
                        {showMobileFilters ? 'Hide Filters' : 'Show Filters & Categories'}
                    </button>

                    {/* Sidebar Filters */}
                    <aside className={`products-sidebar ${showMobileFilters ? 'block' : 'hidden lg:block'}`}>
                        <div className="filter-section">
                            <h3 className="filter-title">
                                <FiFilter /> Categories
                            </h3>
                            <div className="category-list">
                                {categories.map((category) => (
                                    <button
                                        key={category.value}
                                        onClick={() => {
                                            setSelectedCategory(category.value);
                                            setShowMobileFilters(false);
                                        }}
                                        className={`category-btn ${selectedCategory === category.value ? 'active' : ''
                                            }`}
                                    >
                                        {category.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="filter-section">
                            <h3 className="filter-title">Sort By</h3>
                            <select
                                value={sortBy}
                                onChange={(e) => {
                                    setSortBy(e.target.value);
                                    setShowMobileFilters(false);
                                }}
                                className="form-select"
                            >
                                <option value="newest">Newest First</option>
                                <option value="price-asc">Price: Low to High</option>
                                <option value="price-desc">Price: High to Low</option>
                                <option value="popular">Most Popular</option>
                            </select>
                        </div>
                    </aside>

                    {/* Products Grid */}
                    <div className="products-main">
                        <div className="products-toolbar">
                            <div className="search-wrapper">
                                <FiSearch />
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="search-input"
                                />
                            </div>
                            <div className="products-count">
                                {products.length} {products.length === 1 ? 'Product' : 'Products'} Found
                            </div>
                        </div>

                        {loading ? (
                            <div className="loading-spinner">
                                <div className="spinner"></div>
                            </div>
                        ) : products.length === 0 ? (
                            <div className="no-products">
                                <h3>No products found</h3>
                                <p>Try adjusting your search or filter criteria</p>
                            </div>
                        ) : (
                            <div className="products-grid">
                                {products.map((product) => (
                                    <ProductCard key={product._id} product={product} />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Products;


