import { Link, useNavigate } from 'react-router-dom';
import { FiTrash2, FiShoppingBag, FiArrowRight } from 'react-icons/fi';
import { FaCcVisa, FaCcMastercard, FaUniversity, FaMobileAlt } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
    const navigate = useNavigate();

    const shippingCost = getCartTotal() >= 999 ? 0 : 50;
    const totalAmount = getCartTotal() + shippingCost;

    if (cart.length === 0) {
        return (
            <div className="cart-page">
                <div className="container">
                    <div className="empty-cart">
                        <div className="empty-cart-icon">
                            <FiShoppingBag size={80} />
                        </div>
                        <h2>Your cart is empty</h2>
                        <p>Looks like you haven't added anything to your cart yet</p>
                        <Link to="/products" className="btn btn-primary btn-lg">
                            Continue Shopping <FiArrowRight />
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="cart-page">
            <div className="container">
                <div className="cart-header">
                    <h1>Shopping Cart</h1>
                    <button onClick={clearCart} className="clear-cart-btn">
                        <FiTrash2 /> Clear Cart
                    </button>
                </div>

                <div className="cart-content">
                    {/* Cart Items */}
                    <div className="cart-items">
                        {cart.map((item) => (
                            <div key={item._id} className="cart-item">
                                <div className="item-image">
                                    <img src={item.image} alt={item.name} />
                                </div>

                                <div className="item-details">
                                    <Link to={`/product/${item._id}`} className="item-name">
                                        {item.name}
                                    </Link>
                                    <div className="item-brand">{item.brand}</div>
                                    <div className="item-price">PKR {item.price.toLocaleString()}</div>
                                </div>

                                <div className="item-quantity">
                                    <button
                                        onClick={() => updateQuantity(item._id, item.quantity - 1)}
                                        disabled={item.quantity <= 1}
                                        className="qty-btn"
                                    >
                                        -
                                    </button>
                                    <span className="qty-value">{item.quantity}</span>
                                    <button
                                        onClick={() => updateQuantity(item._id, item.quantity + 1)}
                                        disabled={item.quantity >= item.stock}
                                        className="qty-btn"
                                    >
                                        +
                                    </button>
                                </div>

                                <div className="item-total">
                                    PKR {(item.price * item.quantity).toLocaleString()}
                                </div>

                                <button
                                    onClick={() => removeFromCart(item._id)}
                                    className="remove-btn"
                                    title="Remove item"
                                >
                                    <FiTrash2 size={20} />
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Cart Summary */}
                    <div className="cart-summary">
                        <h2>Order Summary</h2>

                        <div className="summary-row">
                            <span>Subtotal ({cart.length} items)</span>
                            <span>PKR {getCartTotal().toLocaleString()}</span>
                        </div>

                        <div className="summary-row">
                            <span>Shipping</span>
                            <span className={shippingCost === 0 ? 'free-shipping' : ''}>
                                {shippingCost === 0 ? 'FREE' : `PKR ${shippingCost}`}
                            </span>
                        </div>

                        {getCartTotal() < 999 && (
                            <div className="shipping-notice">
                                Add <strong>PKR {(999 - getCartTotal()).toLocaleString()}</strong> more to get <strong>FREE</strong> shipping!
                            </div>
                        )}

                        <div className="summary-divider"></div>

                        <div className="summary-row total-row">
                            <span>Total</span>
                            <span className="total-amount">PKR {totalAmount.toLocaleString()}</span>
                        </div>

                        <button
                            onClick={() => navigate('/checkout')}
                            className="btn btn-primary btn-lg checkout-btn"
                        >
                            Proceed to Checkout <FiArrowRight />
                        </button>

                        <Link to="/products" className="continue-shopping">
                            <FiShoppingBag className="inline mr-2" /> Continue Shopping
                        </Link>

                        <div className="payment-methods mt-8 pt-8 border-t border-gray-100 dark:border-gray-700">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="h-px flex-1 bg-gray-100 dark:bg-gray-700"></div>
                                <span className="text-[10px] font-black tracking-[0.2em] text-gray-400 uppercase">Secure Checkout</span>
                                <div className="h-px flex-1 bg-gray-100 dark:bg-gray-700"></div>
                            </div>

                            <div className="flex items-center justify-center gap-6 py-4 px-4 bg-gray-50 dark:bg-gray-800/40 rounded-3xl border border-gray-100 dark:border-gray-700/50">
                                <div className="flex gap-3 text-gray-400">
                                    <FaCcVisa size={28} className="hover:text-[#1A1F71] transition-all cursor-help" title="Visa" />
                                    <FaCcMastercard size={28} className="hover:text-[#EB001B] transition-all cursor-help" title="Mastercard" />
                                </div>

                                <div className="w-px h-8 bg-gray-200 dark:bg-gray-700"></div>

                                <div className="flex flex-col items-center group cursor-help">
                                    <FaUniversity size={20} className="text-gray-400 group-hover:text-blue-500 transition-colors" />
                                    <span className="text-[9px] font-black mt-1.5 text-gray-400 uppercase tracking-tighter">Netbanking</span>
                                </div>

                                <div className="w-px h-8 bg-gray-200 dark:bg-gray-700"></div>

                                <div className="flex flex-col items-center group cursor-help">
                                    <FaMobileAlt size={20} className="text-gray-400 group-hover:text-green-500 transition-colors" />
                                    <span className="text-[9px] font-black mt-1.5 text-gray-400 uppercase tracking-tighter">UPI Pay</span>
                                </div>
                            </div>

                            <p className="text-center text-[10px] text-gray-400 mt-4 font-medium flex items-center justify-center gap-1">
                                <span className="w-1 h-1 bg-green-500 rounded-full animate-pulse"></span>
                                SSL Encrypted & 100% Safe Payments
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
