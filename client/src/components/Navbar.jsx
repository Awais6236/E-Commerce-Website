import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiUser, FiLogOut, FiGrid, FiMoon, FiSun, FiSmartphone, FiHeart, FiPackage, FiMenu, FiX } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
    const { user, logout, isAdmin } = useAuth();
    const { getCartCount } = useCart();
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const profileRef = useRef(null);
    const menuRef = useRef(null);
    const cartCount = getCartCount();

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (profileRef.current && !profileRef.current.contains(event.target)) {
                setIsProfileOpen(false);
            }
            // Close mobile menu if clicked outside the menu area or the hamburger button
            if (menuRef.current && !menuRef.current.contains(event.target) && !event.target.closest('.mobile-menu-btn')) {
                setIsMenuOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const toggleProfile = () => {
        setIsProfileOpen(!isProfileOpen);
        setIsMenuOpen(false);
    };

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
        setIsProfileOpen(false);
    };

    const closeAllMenus = () => {
        setIsMenuOpen(false);
        setIsProfileOpen(false);
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50 shadow-lg shadow-gray-900/5">
            <div className="container">
                <div className="flex items-center justify-between h-20">
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="relative flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl shadow-lg transform group-hover:rotate-12 transition-all duration-500">
                            <FiSmartphone className="text-white w-7 h-7" />
                            <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full border-2 border-white dark:border-gray-900 animate-pulse"></div>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent leading-none">
                                MOBILE
                            </span>
                            <span className="text-sm font-bold tracking-[0.2em] text-gray-400 dark:text-gray-500 leading-none">
                                PREMIUM
                            </span>
                        </div>
                    </Link>

                    <div className="hidden md:flex items-center gap-8">
                        <Link to="/products" onClick={closeAllMenus} className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">Products</Link>
                        <Link to="/about" onClick={closeAllMenus} className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">About</Link>
                        <Link to="/contact" onClick={closeAllMenus} className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">Contact</Link>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-4">
                        <button
                            onClick={() => {
                                toggleTheme();
                                closeAllMenus();
                            }}
                            className="p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                        >
                            {theme === 'light' ? <FiMoon size={22} /> : <FiSun size={22} />}
                        </button>

                        <Link to="/wishlist" onClick={closeAllMenus} className="hidden sm:flex p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors" title="Wishlist">
                            <FiHeart size={22} className="hover:text-red-500 transition-colors" />
                        </Link>

                        <Link to="/cart" onClick={closeAllMenus} className="relative p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                            <FiShoppingCart size={22} />
                            {cartCount > 0 && <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">{cartCount}</span>}
                        </Link>

                        {user ? (
                            <>
                                {isAdmin && (
                                    <Link to="/admin" className="hidden sm:flex p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                                        <FiGrid size={22} />
                                    </Link>
                                )}
                                <div className="relative" ref={profileRef}>
                                    <button
                                        onClick={toggleProfile}
                                        className="flex items-center gap-2 p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-all duration-300 border border-transparent hover:border-gray-200 dark:hover:border-gray-700"
                                    >
                                        {user.user?.avatar ? (
                                            <img
                                                src={user.user.avatar}
                                                alt={user.user.name}
                                                className="w-8 h-8 rounded-full object-cover border-2 border-blue-500"
                                            />
                                        ) : (
                                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xs">
                                                {user.user?.name?.charAt(0).toUpperCase() || 'U'}
                                            </div>
                                        )}
                                        <span className="hidden lg:block text-sm font-bold text-gray-700 dark:text-gray-300 pr-2">
                                            {user.user?.name?.split(' ')[0]}
                                        </span>
                                    </button>
                                    <div className={`absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 transition-all duration-300 transform z-50 ${isProfileOpen
                                        ? 'opacity-100 visible translate-y-0'
                                        : 'opacity-0 invisible translate-y-2'
                                        }`}>
                                        <div className="px-4 py-6 border-b border-gray-100 dark:border-gray-700 flex flex-col items-center">
                                            <div className="mb-3">
                                                {user.user?.avatar ? (
                                                    <img
                                                        src={user.user.avatar}
                                                        alt={user.user.name}
                                                        className="w-16 h-16 rounded-full object-cover border-4 border-blue-500/20 shadow-lg"
                                                    />
                                                ) : (
                                                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-black text-2xl shadow-lg">
                                                        {user.user?.name?.charAt(0).toUpperCase()}
                                                    </div>
                                                )}
                                            </div>
                                            <p className="text-base font-black text-gray-900 dark:text-white truncate w-full text-center">{user.user?.name}</p>
                                            <p className="text-[10px] font-bold text-gray-500 truncate lowercase tracking-widest leading-relaxed mt-1 w-full text-center">
                                                {user.user?.email} • <span className="uppercase text-blue-600 dark:text-blue-400">{user.user?.role || (user.user?.isAdmin ? 'admin' : 'user')}</span>
                                            </p>
                                        </div>
                                        <Link
                                            to="/profile"
                                            onClick={() => setIsProfileOpen(false)}
                                            className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                                        >
                                            <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600">
                                                <FiUser />
                                            </div>
                                            Profile
                                        </Link>
                                        <Link
                                            to="/orders"
                                            onClick={() => setIsProfileOpen(false)}
                                            className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                                        >
                                            <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600">
                                                <FiPackage />
                                            </div>
                                            Orders
                                        </Link>
                                        <div className="p-2 border-t border-gray-100 dark:border-gray-700">
                                            <button
                                                onClick={() => {
                                                    handleLogout();
                                                    setIsProfileOpen(false);
                                                }}
                                                className="flex items-center gap-3 w-full px-4 py-3 text-sm font-bold text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors text-left uppercase tracking-widest"
                                            >
                                                <FiLogOut /> Logout
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <Link to="/login" className="btn btn-primary btn-sm flex">
                                Login
                            </Link>
                        )}

                        <button
                            onClick={toggleMenu}
                            className="md:hidden mobile-menu-btn p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                        >
                            {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div ref={menuRef} className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="px-4 py-6 space-y-4 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-xl">
                    <Link to="/products" className="block text-lg font-bold text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400" onClick={() => setIsMenuOpen(false)}>Products</Link>
                    <Link to="/about" className="block text-lg font-bold text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400" onClick={() => setIsMenuOpen(false)}>About</Link>
                    <Link to="/contact" className="block text-lg font-bold text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400" onClick={() => setIsMenuOpen(false)}>Contact</Link>
                    <Link to="/wishlist" className="sm:hidden block text-lg font-bold text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400" onClick={() => setIsMenuOpen(false)}>Wishlist</Link>

                    {user && (
                        <div className="pt-4 mt-4 border-t border-gray-100 dark:border-gray-700 space-y-4">
                            <Link to="/profile" className="flex items-center gap-3 text-lg font-bold text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400" onClick={() => setIsMenuOpen(false)}>
                                <FiUser className="text-blue-500" /> Profile
                            </Link>
                            <Link to="/orders" className="flex items-center gap-3 text-lg font-bold text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400" onClick={() => setIsMenuOpen(false)}>
                                <FiPackage className="text-indigo-500" /> Orders
                            </Link>
                            {isAdmin && (
                                <Link to="/admin" className="flex items-center gap-3 text-lg font-bold text-blue-600 dark:text-blue-400" onClick={() => setIsMenuOpen(false)}>
                                    <FiGrid className="text-blue-600" /> Admin Dashboard
                                </Link>
                            )}
                            <button
                                onClick={() => {
                                    handleLogout();
                                    setIsMenuOpen(false);
                                }}
                                className="flex items-center gap-3 w-full text-left text-lg font-bold text-red-600"
                            >
                                <FiLogOut /> Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

