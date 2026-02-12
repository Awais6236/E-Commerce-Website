import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiStar, FiPackage, FiTruck, FiShield, FiArrowLeft, FiPlus, FiMinus, FiHeart } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useCart } from '../../context/CartContext';
import api from '../../utils/api';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState(0);
    const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
    const [showZoom, setShowZoom] = useState(false);
    const [imageErrors, setImageErrors] = useState({});

    const handleImageError = (index) => {
        setImageErrors(prev => ({ ...prev, [index]: true }));
    };

    useEffect(() => {
        const controller = new AbortController();
        fetchProduct(false, controller.signal);

        // Polling for live stock updates every 30 seconds
        const interval = setInterval(() => {
            fetchProduct(true);
        }, 30000);

        return () => {
            controller.abort();
            clearInterval(interval);
        };
    }, [id]);

    const fetchProduct = async (isPolling = false, signal = null) => {
        try {
            const response = await api.get(`/products/${id}`, { signal });
            setProduct(response.data.product);
        } catch (error) {
            if (error.name !== 'CanceledError' && error.name !== 'AbortError') {
                console.error('Error fetching product:', error);
                if (!isPolling) {
                    toast.error('Product not found');
                    navigate('/products');
                }
            }
        } finally {
            if (!isPolling && !signal?.aborted) setLoading(false);
        }
    };

    const handleAddToCart = () => {
        if (product && product.stock > 0) {
            addToCart(product, quantity);
            toast.success(`Added ${quantity} item(s) to cart!`);
        }
    };

    const handleBuyNow = () => {
        handleAddToCart();
        navigate('/cart');
    };

    const handleWishlist = async () => {
        try {
            await api.post(`/users/wishlist/${id}`);
            toast.success('Product added to wishlist! ❤️');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to add to wishlist');
        }
    };

    const handleMouseMove = (e) => {
        const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
        const x = ((e.pageX - left - window.scrollX) / width) * 100;
        const y = ((e.pageY - top - window.scrollY) / height) * 100;
        setZoomPosition({ x, y });
    };

    const [revRating, setRevRating] = useState(5);
    const [revComment, setRevComment] = useState('');
    const [submittingReview, setSubmittingReview] = useState(false);

    const submitReviewHandler = async (e) => {
        e.preventDefault();
        setSubmittingReview(true);
        try {
            await api.post(`/products/${id}/reviews`, { rating: revRating, comment: revComment });
            toast.success('Review submitted successfully! ⭐');
            setRevComment('');
            setRevRating(5);
            fetchProduct();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to submit review');
        } finally {
            setSubmittingReview(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!product) {
        return null;
    }

    const discount = product.originalPrice
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : 0;

    const images = product.images && product.images.length > 0 ? product.images : [product.image];

    return (
        <div className="min-h-screen py-12 bg-gray-50/50 dark:bg-gray-900/50 animate-fadeIn">
            <div className="container px-4 mx-auto max-w-7xl">
                {/* Back Button */}
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 mb-8 font-semibold text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all group"
                >
                    <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
                    Back to Products
                </button>

                <div className="grid lg:grid-cols-2 gap-0 lg:gap-12 bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden mb-12">
                    {/* ... (Existing Image and Content Sections remain same until features) ... */}
                    {/* Replacing the simplified content to keep the file size manageable and ensure I don't break the existing UI structure */}
                    <div className="p-0 sm:p-8 flex flex-col md:flex-row gap-0 sm:gap-6">
                        <div className="flex md:flex-col gap-4 order-2 md:order-1 overflow-x-auto md:overflow-y-auto p-6 sm:p-0 custom-scrollbar">
                            {images.map((img, idx) => (
                                <button key={idx} onClick={() => setSelectedImage(idx)} className={`relative w-20 h-20 flex-shrink-0 rounded-2xl overflow-hidden border-2 transition-all duration-300 flex items-center justify-center ${selectedImage === idx ? 'border-blue-600 shadow-lg' : 'border-gray-100 dark:border-gray-700 hover:border-blue-300'}`}>
                                    {imageErrors[idx] ? <div className="w-full h-full flex items-center justify-center bg-gray-50 dark:bg-gray-900 text-gray-400 text-xl">🖼️</div> : <img src={img} alt={`View ${idx}`} className="w-full h-full object-cover" onError={() => handleImageError(idx)} />}
                                </button>
                            ))}
                        </div>
                        <div className="relative flex-1 order-1 md:order-2">
                            <div className="relative sm:rounded-[2.5rem] overflow-hidden cursor-zoom-in group transition-all duration-500 flex items-center justify-center bg-transparent" onMouseMove={handleMouseMove} onMouseEnter={() => setShowZoom(true)} onMouseLeave={() => setShowZoom(false)}>
                                {imageErrors[selectedImage] ? <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-800 text-gray-400 p-8 text-center rounded-[2.5rem]"><div className="w-20 h-20 rounded-3xl bg-gray-200 dark:bg-gray-700 flex items-center justify-center mb-4 border-2 border-dashed border-gray-300 dark:border-gray-600"><span className="text-4xl">🖼️</span></div><div className="text-sm font-black uppercase tracking-widest text-gray-500">Image Missing</div></div> : <img src={images[selectedImage]} alt={product.name} className="w-full h-auto block transform group-hover:scale-105 transition-transform duration-700" onError={() => handleImageError(selectedImage)} />}
                                {showZoom && !imageErrors[selectedImage] && <div className="absolute inset-0 z-10 pointer-events-none hidden lg:block" style={{ backgroundImage: `url(${images[selectedImage]})`, backgroundPosition: `${zoomPosition.x}% ${zoomPosition.y}%`, backgroundSize: '250%' }}></div>}
                                {discount > 0 && <span className="absolute top-6 left-6 bg-red-500/90 backdrop-blur-md text-white text-[10px] sm:text-sm font-black px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl sm:rounded-2xl shadow-lg z-20">-{discount}% OFF</span>}
                            </div>
                        </div>
                    </div>

                    <div className="p-8 lg:p-12 flex flex-col">
                        <div className="mb-6">
                            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-bold tracking-wider uppercase mb-4">{product.category}</span>
                            <h1 className="text-4xl lg:text-5xl font-black text-gray-900 dark:text-white mb-4 leading-tight">{product.name}</h1>
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-1 bg-yellow-400/10 px-3 py-1 rounded-full">
                                    {[...Array(5)].map((_, i) => (
                                        <FiStar key={i} className={`w-4 h-4 ${i < Math.floor(product.rating || 0) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`} />
                                    ))}
                                    <span className="ml-2 font-bold text-yellow-600 dark:text-yellow-500">{product.rating.toFixed(1)}</span>
                                </div>
                                <span className="text-gray-500 dark:text-gray-400 font-medium">({product.numReviews} Reviews)</span>
                            </div>
                        </div>

                        <div className="flex items-baseline gap-4 mb-8 p-6 rounded-3xl bg-blue-50/50 dark:bg-gray-700/50 border border-blue-100 dark:border-gray-600">
                            <div className="text-4xl font-black text-blue-600 dark:text-blue-400">PKR {product.price.toLocaleString()}</div>
                            {product.originalPrice && <div className="text-2xl text-gray-400 dark:text-gray-500 line-through font-semibold">PKR {product.originalPrice.toLocaleString()}</div>}
                        </div>

                        <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-8">{product.description}</p>

                        <div className="mt-auto space-y-6">
                            <div className="flex items-center gap-4 sm:gap-6">
                                <div className="flex items-center bg-gray-100 dark:bg-gray-700 rounded-2xl p-1 w-fit">
                                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 sm:p-3 hover:bg-white dark:hover:bg-gray-600 rounded-xl transition-all"><FiMinus size={14} /></button>
                                    <span className="w-10 sm:w-12 text-center font-bold text-base sm:text-lg">{quantity}</span>
                                    <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} className="p-2 sm:p-3 hover:bg-white dark:hover:bg-gray-600 rounded-xl transition-all"><FiPlus size={14} /></button>
                                </div>
                                <span className={`font-bold text-sm sm:text-base ${product.stock > 0 ? 'text-green-500' : 'text-red-500'}`}>{product.stock > 0 ? `In Stock (${product.stock} units)` : 'Out of Stock'}</span>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                                <button onClick={handleAddToCart} disabled={product.stock === 0} className="flex-1 flex items-center justify-center gap-3 bg-gray-900 dark:bg-white dark:text-gray-900 text-white py-4 sm:py-5 rounded-2xl font-black text-base sm:text-lg hover:bg-gray-800 dark:hover:bg-gray-100 transition-all active:scale-95 disabled:opacity-50"><FiShoppingCart className="w-5 h-5 sm:w-6 sm:h-6" /> ADD TO CART</button>
                                <button onClick={handleBuyNow} disabled={product.stock === 0} className="flex-1 bg-blue-600 text-white py-4 sm:py-5 rounded-2xl font-black text-base sm:text-lg hover:bg-blue-700 transition-all active:scale-95 shadow-xl shadow-blue-600/20 disabled:opacity-50">BUY NOW</button>
                                <button onClick={handleWishlist} className="p-4 sm:p-5 border-2 border-gray-100 dark:border-gray-700 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all group flex items-center justify-center" title="Add to Wishlist"><FiHeart className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400 group-hover:text-red-500 transition-colors" /></button>
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4 mt-10 pt-10 border-t border-gray-100 dark:border-gray-700">
                            {[{ icon: FiPackage, title: 'Secure Packaging' }, { icon: FiTruck, title: 'Fast Delivery' }, { icon: FiShield, title: 'Warranty' }].map((feature, i) => (
                                <div key={i} className="flex flex-col items-center gap-2 text-center">
                                    <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-2xl text-blue-600 dark:text-blue-400"><feature.icon className="w-6 h-6" /></div>
                                    <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">{feature.title}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Reviews Section */}
                <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden p-8 lg:p-12">
                    <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-10 flex items-center gap-3">
                        Customer Reviews
                        <span className="text-sm font-bold bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full">
                            {product.numReviews}
                        </span>
                    </h2>

                    <div className="grid lg:grid-cols-[1fr_400px] gap-12">
                        {/* Review List */}
                        <div className="space-y-8">
                            {product.reviews && product.reviews.length > 0 ? (
                                product.reviews.map((review, idx) => (
                                    <div key={idx} className="p-6 bg-gray-50 dark:bg-gray-900/50 rounded-3xl border border-gray-100 dark:border-gray-700 animate-fadeIn">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full flex-shrink-0 bg-gradient-to-br from-blue-500 to-purple-500 border-2 border-white dark:border-gray-800 shadow-sm overflow-hidden flex items-center justify-center text-white font-black text-sm">
                                                    {review.user?.avatar ? (
                                                        <img
                                                            src={review.user.avatar}
                                                            alt={review.name}
                                                            className="w-full h-full object-cover"
                                                            onError={(e) => {
                                                                e.target.onerror = null;
                                                                e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(review.name)}&background=random`;
                                                            }}
                                                        />
                                                    ) : (
                                                        <span>{review.name.charAt(0).toUpperCase()}</span>
                                                    )}
                                                </div>
                                                <div>
                                                    <h4 className="font-bold text-gray-900 dark:text-white">{review.name}</h4>
                                                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                                                        {new Date(review.createdAt).toLocaleDateString()}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex gap-0.5">
                                                {[...Array(5)].map((_, i) => (
                                                    <FiStar key={i} size={12} className={i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'} />
                                                ))}
                                            </div>
                                        </div>
                                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed font-medium">
                                            {review.comment}
                                        </p>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-12 p-8 bg-gray-50 dark:bg-gray-900/50 rounded-[2rem] border-2 border-dashed border-gray-200 dark:border-gray-700">
                                    <div className="text-4xl mb-4">⭐</div>
                                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">No reviews yet</h3>
                                    <p className="text-gray-500 dark:text-gray-400">Be the first to share your thoughts about this product!</p>
                                </div>
                            )}
                        </div>

                        {/* Submit Review Form */}
                        <div className="lg:sticky lg:top-8 h-fit">
                            <div className="bg-gradient-to-br from-gray-900 to-blue-900 dark:from-gray-700 dark:to-gray-800 p-8 rounded-[2rem] text-white shadow-xl">
                                <h3 className="text-xl font-black mb-6">Write a Review</h3>
                                <form onSubmit={submitReviewHandler} className="space-y-6">
                                    <div className="space-y-3">
                                        <label className="text-xs font-black uppercase tracking-widest opacity-70">Rating</label>
                                        <div className="flex gap-2">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <button
                                                    key={star}
                                                    type="button"
                                                    onClick={() => setRevRating(star)}
                                                    className="transition-transform active:scale-90"
                                                >
                                                    <FiStar
                                                        size={24}
                                                        className={star <= revRating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-500'}
                                                    />
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-xs font-black uppercase tracking-widest opacity-70">Your Comment</label>
                                        <textarea
                                            rows="4"
                                            value={revComment}
                                            onChange={(e) => setRevComment(e.target.value)}
                                            required
                                            className="w-full bg-white/10 border-none rounded-2xl p-4 text-white placeholder:text-white/30 focus:ring-2 focus:ring-blue-400 transition-all"
                                            placeholder="Tell us what you think..."
                                        ></textarea>
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={submittingReview}
                                        className="w-full py-4 bg-blue-500 hover:bg-blue-400 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-lg shadow-blue-500/30 transition-all flex items-center justify-center gap-2"
                                    >
                                        {submittingReview ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : 'Submit Review'}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
