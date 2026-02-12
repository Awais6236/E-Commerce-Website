import { useState, useEffect } from 'react';
import { FiHeart, FiShoppingCart, FiTrash2, FiSearch } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../../utils/api';
import { useCart } from '../../context/CartContext';

const Wishlist = () => {
    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();

    useEffect(() => {
        fetchWishlist();
    }, []);

    const fetchWishlist = async () => {
        try {
            const response = await api.get('/users/wishlist');
            setWishlist(response.data.wishlist);
        } catch (error) {
            toast.error('Failed to fetch wishlist');
        } finally {
            setLoading(false);
        }
    };

    const handleRemove = async (productId) => {
        try {
            await api.post(`/users/wishlist/${productId}`);
            setWishlist(wishlist.filter(item => item._id !== productId));
            toast.success('Removed from wishlist');
        } catch (error) {
            toast.error('Failed to remove item');
        }
    };

    const handleMoveToCart = (product) => {
        addToCart(product);
        handleRemove(product._id);
        toast.success('Moved to cart!');
    };

    if (loading) return <div className="flex justify-center p-20 min-h-screen text-blue-600"><div className="w-12 h-12 border-4 border-t-transparent border-blue-600 rounded-full animate-spin"></div></div>;

    return (
        <div className="container py-12 px-4 max-w-7xl mx-auto min-h-screen">
            <div className="flex items-center gap-4 mb-10">
                <div className="w-16 h-16 rounded-3xl bg-pink-50 dark:bg-pink-900/20 flex items-center justify-center text-pink-600">
                    <FiHeart size={32} fill="currentColor" />
                </div>
                <div>
                    <h1 className="text-4xl font-black text-gray-900 dark:text-white">Your Wishlist</h1>
                    <p className="text-gray-500 dark:text-gray-400 font-medium">Keep track of the items you love.</p>
                </div>
            </div>

            {wishlist.length === 0 ? (
                <div className="text-center py-20 bg-gray-50 dark:bg-gray-800/50 rounded-[3rem] border-2 border-dashed border-gray-200 dark:border-gray-700">
                    <div className="w-24 h-24 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                        <FiHeart size={40} className="text-gray-300" />
                    </div>
                    <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-2">Nothing here yet</h2>
                    <p className="text-gray-500 mb-8">Discover amazing products and save them for later.</p>
                    <Link to="/products" className="inline-block bg-blue-600 text-white px-10 py-4 rounded-2xl font-black shadow-xl shadow-blue-500/20 hover:scale-105 transition-transform">
                        Start Shopping
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {wishlist.map((item) => (
                        <div key={item._id} className="bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden group hover:shadow-2xl transition-all duration-500">
                            <div className="relative aspect-square p-6 bg-gray-50 dark:bg-gray-900/50 flex items-center justify-center overflow-hidden">
                                <img src={item.image} alt={item.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" />
                                <button
                                    onClick={() => handleRemove(item._id)}
                                    className="absolute top-4 right-4 w-10 h-10 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center text-red-500 shadow-lg hover:bg-red-500 hover:text-white transition-all transform translate-x-12 group-hover:translate-x-0"
                                >
                                    <FiTrash2 size={18} />
                                </button>
                                {item.stock === 0 && (
                                    <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center">
                                        <span className="bg-white text-black px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">Out of Stock</span>
                                    </div>
                                )}
                            </div>

                            <div className="p-8">
                                <Link to={`/product/${item._id}`} className="block">
                                    <div className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">{item.brand}</div>
                                    <h3 className="text-lg font-bold text-gray-900 dark:text-white line-clamp-1 mb-2 group-hover:text-blue-600 transition-colors">{item.name}</h3>
                                    <div className="text-xl font-black text-gray-900 dark:text-white mb-6">PKR {item.price.toLocaleString()}</div>
                                </Link>

                                <button
                                    onClick={() => handleMoveToCart(item)}
                                    disabled={item.stock === 0}
                                    className="w-full py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-blue-600 dark:hover:bg-blue-600 hover:text-white transition-all shadow-lg shadow-black/10 disabled:opacity-50 disabled:cursor-not-allowed uppercase text-xs tracking-widest"
                                >
                                    <FiShoppingCart size={18} /> Add to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Wishlist;
