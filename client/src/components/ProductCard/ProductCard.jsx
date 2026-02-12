import { Link } from 'react-router-dom';
import { FiShoppingCart, FiStar } from 'react-icons/fi';
import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { toast } from 'react-toastify';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const [imageError, setImageError] = useState(false);

    const handleAddToCart = (e) => {
        e.preventDefault();
        addToCart(product);
        toast.success('Added to cart!');
    };

    const handleImageError = () => {
        setImageError(true);
    };

    const discount = product.originalPrice
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : 0;

    return (
        <Link to={`/product/${product._id}`} className="group block bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden hover:-translate-y-2 border border-gray-100 dark:border-gray-700">
            <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800">
                {imageError ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-800">
                        <span className="text-6xl mb-3 animate-pulse">ï¿½ï¿½</span>
                        <span className="text-sm text-gray-600 dark:text-gray-300 font-medium capitalize">{product.category}</span>
                    </div>
                ) : (
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                        onError={handleImageError}
                    />
                )}
                {discount > 0 && (
                    <div className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg shadow-red-500/50">
                        -{discount}%
                    </div>
                )}
                {product.bestseller && (
                    <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg shadow-yellow-500/50">
                        Bestseller
                    </div>
                )}
                {product.stock === 0 && (
                    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center">
                        <div className="text-center">
                            <div className="text-white font-bold text-xl mb-2">Out of Stock</div>
                            <div className="text-white/70 text-sm">Coming Soon</div>
                        </div>
                    </div>
                )}
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                        onClick={handleAddToCart}
                        className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:from-blue-700 hover:to-purple-700 active:scale-95 transition-all shadow-lg shadow-blue-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={product.stock === 0}
                    >
                        <FiShoppingCart size={20} />
                    </button>
                </div>
            </div>

            <div className="p-5">
                <div className="text-xs text-gray-500 dark:text-gray-400 font-semibold uppercase tracking-wider mb-2">
                    {product.brand}
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-3 min-h-[3.5rem]">
                    {product.name}
                </h3>

                <div className="flex items-center justify-between mb-4">
                    <div className="flex flex-col gap-0.5">
                        <div className="flex items-center gap-1">
                            <FiStar fill="currentColor" size={16} className="text-yellow-500" />
                            <span className="text-sm font-bold text-gray-900 dark:text-white">
                                {product.rating.toFixed(1)}
                            </span>
                        </div>
                        <span className="text-[10px] text-gray-500 dark:text-gray-400 font-medium ml-0.5">
                            ({product.numReviews} reviews)
                        </span>
                    </div>

                    {product.stock > 0 ? (
                        <span className={`text-xs font-semibold px-2 py-1 rounded-lg ${product.stock <= 10 ? 'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400' : 'bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400'}`}>
                            Stock: {product.stock}
                        </span>
                    ) : (
                        <span className="text-xs font-semibold px-2 py-1 rounded-lg bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400">
                            Out of stock
                        </span>
                    )}
                </div>

                <div className="flex items-end justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
                    <div>
                        <div className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            PKR {product.price.toLocaleString()}
                        </div>
                        {product.originalPrice && (
                            <div className="text-sm text-gray-500 dark:text-gray-400 line-through">
                                PKR {product.originalPrice.toLocaleString()}
                            </div>
                        )}
                    </div>

                    <button
                        onClick={handleAddToCart}
                        className="p-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 active:scale-95 transition-all shadow-md hover:shadow-lg hover:shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed md:hidden"
                        disabled={product.stock === 0}
                    >
                        <FiShoppingCart size={18} />
                    </button>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;

