import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiShoppingBag, FiMapPin, FiCreditCard, FiCheckCircle, FiArrowLeft, FiTruck, FiUser, FiMail, FiPhone, FiLock, FiSmartphone, FiTag, FiX } from 'react-icons/fi';
import { toast } from 'react-toastify';
import api from '../../utils/api';
import { useCart } from '../../context/CartContext';
import { useTheme } from '../../context/ThemeContext';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

const stripePromise = loadStripe('pk_test_51SzWFTRoenbzqi8eyQcioBdIj1udVWWE8X3UWsQ14jtXeYq2Fq7kCCmzH3rLnMpoRCMMfiCMDmwcvelS7lQV0cdu00HNORl5VQ');

const CheckoutForm = () => {
    const stripe = useStripe();
    const elements = useElements();
    const { cart, getCartTotal, clearCart } = useCart();
    const { theme } = useTheme();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [clientSecret, setClientSecret] = useState('');
    const [couponCode, setCouponCode] = useState('');
    const [appliedCoupon, setAppliedCoupon] = useState(null);
    const [validatingCoupon, setValidatingCoupon] = useState(false);

    const subtotal = getCartTotal();
    const shipping = subtotal > 1000 ? 0 : 100;

    let discountAmount = 0;
    if (appliedCoupon) {
        if (appliedCoupon.discountType === 'percentage') {
            discountAmount = (subtotal * appliedCoupon.discount) / 100;
        } else {
            discountAmount = appliedCoupon.discount;
        }
    }

    const total = subtotal + shipping - discountAmount;

    const [personalInfo, setPersonalInfo] = useState({
        fullName: '',
        email: '',
        phone: ''
    });

    const [address, setAddress] = useState({
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: 'Pakistan'
    });

    const [paymentMethod, setPaymentMethod] = useState('card');
    const [walletType, setWalletType] = useState('easypaisa'); // 'easypaisa' or 'jazzcash'

    const [cardDetails, setCardDetails] = useState({
        cardNumber: '',
        expiryDate: '',
        cvv: '',
        cardName: ''
    });

    const [walletDetails, setWalletDetails] = useState({
        mobileNumber: ''
    });

    useEffect(() => {
        if (cart.length === 0) {
            navigate('/cart');
        }
        fetchProfile();
    }, [cart, navigate]);

    useEffect(() => {
        if (total > 0 && paymentMethod === 'card') {
            const getClientSecret = async () => {
                try {
                    const response = await api.post('/payment/create-intent', { amount: total });
                    setClientSecret(response.data.clientSecret);
                } catch (error) {
                    console.error('Failed to get client secret');
                }
            };
            getClientSecret();
        }
    }, [total, paymentMethod]);

    const fetchProfile = async () => {
        try {
            const response = await api.get('/users/profile');
            const user = response.data.user;

            setPersonalInfo({
                fullName: user.name || '',
                email: user.email || '',
                phone: user.phone || ''
            });

            if (user.address) {
                setAddress({
                    street: user.address.street || '',
                    city: user.address.city || '',
                    state: user.address.state || '',
                    zipCode: user.address.zipCode || '',
                    country: user.address.country || 'Pakistan'
                });
            }
        } catch (error) {
            console.error('Failed to pre-fill info');
        }
    };

    const handlePersonalInfoChange = (e) => {
        setPersonalInfo({ ...personalInfo, [e.target.name]: e.target.value });
    };

    const handleAddressChange = (e) => {
        setAddress({ ...address, [e.target.name]: e.target.value });
    };

    const handleCardChange = (e) => {
        setCardDetails({ ...cardDetails, [e.target.name]: e.target.value });
    };

    const handleWalletChange = (e) => {
        setWalletDetails({ ...walletDetails, [e.target.name]: e.target.value });
    };

    const handleApplyCoupon = async () => {
        if (!couponCode) return;
        setValidatingCoupon(true);
        try {
            const response = await api.post('/coupons/validate', { code: couponCode });
            if (response.data.success) {
                const coupon = response.data;
                const subtotal = getCartTotal();

                if (coupon.minOrderAmount && subtotal < coupon.minOrderAmount) {
                    toast.error(`Minimum order amount for this coupon is PKR ${coupon.minOrderAmount}`);
                } else {
                    setAppliedCoupon(coupon);
                    toast.success('Coupon applied successfully!');
                }
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Invalid coupon code');
        } finally {
            setValidatingCoupon(false);
        }
    };

    const removeCoupon = () => {
        setAppliedCoupon(null);
        setCouponCode('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Basic Validation
        if (!personalInfo.fullName || !personalInfo.email || !address.street || !address.city) {
            toast.error('Please fill in all required fields');
            return;
        }

        if (paymentMethod === 'card' && !stripe) {
            toast.error('Stripe has not loaded yet');
            return;
        }

        if (paymentMethod === 'wallet' && !walletDetails.mobileNumber) {
            toast.error(`Please enter your ${walletType} mobile number`);
            return;
        }

        setLoading(true);

        const orderData = {
            orderItems: cart.map(item => ({
                product: item._id,
                name: item.name,
                quantity: item.quantity,
                price: item.price,
                image: item.image
            })),
            shippingAddress: address,
            personalInfo,
            paymentMethod: paymentMethod === 'wallet' ? walletType : paymentMethod,
            walletDetails: paymentMethod === 'wallet' ? walletDetails : null,
            itemsPrice: subtotal,
            shippingPrice: shipping,
            taxPrice: 0,
            totalPrice: total,
            couponApplied: appliedCoupon ? appliedCoupon.code : null,
            discountAmount: discountAmount
        };

        try {
            if (paymentMethod === 'card') {
                if (!stripe || !elements) return;

                const result = await stripe.confirmCardPayment(clientSecret, {
                    payment_method: {
                        card: elements.getElement(CardElement),
                        billing_details: {
                            name: personalInfo.fullName,
                            email: personalInfo.email,
                            phone: personalInfo.phone,
                        },
                    },
                });

                if (result.error) {
                    toast.error(result.error.message);
                    setLoading(false);
                    return;
                }

                if (result.paymentIntent.status === 'succeeded') {
                    orderData.isPaid = true;
                    orderData.paidAt = new Date();
                    orderData.paymentResult = {
                        id: result.paymentIntent.id,
                        status: result.paymentIntent.status,
                        updateTime: new Date().toISOString(),
                        emailAddress: personalInfo.email,
                    };
                } else {
                    toast.error('Payment failed. Please try again.');
                    setLoading(false);
                    return;
                }
            }

            const response = await api.post('/orders', orderData);
            if (response.data.success) {
                toast.success('🎉 Order placed successfully!');
                clearCart();
                navigate(`/orders`);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to place order');
        } finally {
            setLoading(false);
        }
    };

    const totalValue = total; // Reference for the return section below if needed

    return (
        <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-12 px-4">
            <div className="max-w-7xl mx-auto">
                <button onClick={() => navigate('/cart')} className="flex items-center gap-2 text-gray-500 dark:text-gray-400 font-bold mb-8 hover:text-blue-600 transition-colors group">
                    <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" /> Back to Cart
                </button>

                <div className="grid lg:grid-cols-[1fr_450px] gap-12 items-start">
                    {/* Checkout Form */}
                    <div className="space-y-10 animate-fadeIn">

                        {/* 1. Personal Details */}
                        <section>
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-500/30">
                                    <FiUser size={24} />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-black text-gray-900 dark:text-white">Personal Details</h2>
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Your contact information</p>
                                </div>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-6 bg-white dark:bg-gray-800 p-8 rounded-[2.5rem] shadow-xl border border-gray-100 dark:border-gray-700">
                                <div className="col-span-2 space-y-2">
                                    <label className="text-sm font-bold text-gray-500 ml-1 flex items-center gap-2">
                                        <FiUser className="text-indigo-500" /> Full Name
                                    </label>
                                    <input type="text" name="fullName" value={personalInfo.fullName} onChange={handlePersonalInfoChange} className="w-full px-6 py-4 bg-gray-50 dark:bg-gray-900 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 transition-all" required placeholder="John Doe" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-500 ml-1 flex items-center gap-2">
                                        <FiMail className="text-indigo-500" /> Email Address
                                    </label>
                                    <input type="email" name="email" value={personalInfo.email} onChange={handlePersonalInfoChange} className="w-full px-6 py-4 bg-gray-50 dark:bg-gray-900 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 transition-all" required placeholder="john@example.com" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-500 ml-1 flex items-center gap-2">
                                        <FiPhone className="text-indigo-500" /> Phone Number
                                    </label>
                                    <input type="tel" name="phone" value={personalInfo.phone} onChange={handlePersonalInfoChange} className="w-full px-6 py-4 bg-gray-50 dark:bg-gray-900 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 transition-all" required placeholder="+92 300 0000000" />
                                </div>
                            </div>
                        </section>

                        {/* 2. Shipping Address */}
                        <section>
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/30">
                                    <FiMapPin size={24} />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-black text-gray-900 dark:text-white">Shipping Address</h2>
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Where should we send your order?</p>
                                </div>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-6 bg-white dark:bg-gray-800 p-8 rounded-[2.5rem] shadow-xl border border-gray-100 dark:border-gray-700">
                                <div className="col-span-2 space-y-2">
                                    <label className="text-sm font-bold text-gray-500 ml-1">Street Address</label>
                                    <input type="text" name="street" value={address.street} onChange={handleAddressChange} className="w-full px-6 py-4 bg-gray-50 dark:bg-gray-900 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 transition-all" required placeholder="House #, Street Name" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-500 ml-1">City</label>
                                    <input type="text" name="city" value={address.city} onChange={handleAddressChange} className="w-full px-6 py-4 bg-gray-50 dark:bg-gray-900 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 transition-all" required />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-500 ml-1">State</label>
                                    <input type="text" name="state" value={address.state} onChange={handleAddressChange} className="w-full px-6 py-4 bg-gray-50 dark:bg-gray-900 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 transition-all" required />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-500 ml-1">Zip Code</label>
                                    <input type="text" name="zipCode" value={address.zipCode} onChange={handleAddressChange} className="w-full px-6 py-4 bg-gray-50 dark:bg-gray-900 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 transition-all" required />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-500 ml-1">Country</label>
                                    <input type="text" name="country" value={address.country} onChange={handleAddressChange} className="w-full px-6 py-4 bg-gray-50 dark:bg-gray-900 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 transition-all" disabled />
                                </div>
                            </div>
                        </section>

                        {/* 3. Payment Method */}
                        <section>
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-12 h-12 rounded-2xl bg-purple-600 text-white flex items-center justify-center shadow-lg shadow-purple-500/30">
                                    <FiCreditCard size={24} />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-black text-gray-900 dark:text-white">Payment Method</h2>
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Choose your preferred way to pay</p>
                                </div>
                            </div>

                            <div className="space-y-6 bg-white dark:bg-gray-800 p-8 rounded-[2.5rem] shadow-xl border border-gray-100 dark:border-gray-700">
                                <div className="grid sm:grid-cols-3 gap-4">
                                    {[
                                        { id: 'card', label: 'Credit Card', icon: FiCreditCard },
                                        { id: 'cod', label: 'Cash on Delivery', icon: FiTruck },
                                        { id: 'wallet', label: 'Digital Wallet', icon: FiSmartphone },
                                    ].map((method) => (
                                        <button
                                            key={method.id}
                                            onClick={() => setPaymentMethod(method.id)}
                                            className={`p-6 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all ${paymentMethod === method.id
                                                ? 'border-purple-600 bg-purple-50 dark:bg-purple-900/20 text-purple-600 shadow-lg shadow-purple-500/10'
                                                : 'border-gray-100 dark:border-gray-700 hover:border-purple-200 text-gray-500'
                                                }`}
                                        >
                                            <method.icon size={26} />
                                            <span className="text-[10px] font-black uppercase tracking-[0.1em]">{method.label}</span>
                                        </button>
                                    ))}
                                </div>

                                {/* Conditional Fields for Card */}
                                {paymentMethod === 'card' && (
                                    <div className="pt-6 border-t border-gray-100 dark:border-gray-700 space-y-6 animate-slideDown">
                                        <div className="p-6 bg-gray-50 dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-700">
                                            <CardElement options={{
                                                style: {
                                                    base: {
                                                        fontSize: '16px',
                                                        color: theme === 'dark' ? '#fff' : '#424770',
                                                        '::placeholder': {
                                                            color: '#aab7c4',
                                                        },
                                                    },
                                                    invalid: {
                                                        color: '#9e2146',
                                                    },
                                                },
                                            }} />
                                        </div>
                                        <p className="text-[10px] text-gray-400 ml-1 flex items-center gap-1">
                                            <FiLock className="text-green-500" /> Your payment data is encrypted and secure.
                                        </p>
                                    </div>
                                )}

                                {/* Conditional Fields for Digital Wallet */}
                                {paymentMethod === 'wallet' && (
                                    <div className="pt-6 border-t border-gray-100 dark:border-gray-700 space-y-8 animate-slideDown">
                                        <div className="flex gap-4 p-1 bg-gray-100 dark:bg-gray-900 rounded-2xl w-fit">
                                            <button
                                                onClick={() => setWalletType('easypaisa')}
                                                className={`px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${walletType === 'easypaisa' ? 'bg-white dark:bg-gray-800 text-green-600 shadow-md' : 'text-gray-400'}`}
                                            >
                                                EasyPaisa
                                            </button>
                                            <button
                                                onClick={() => setWalletType('jazzcash')}
                                                className={`px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${walletType === 'jazzcash' ? 'bg-white dark:bg-gray-800 text-orange-600 shadow-md' : 'text-gray-400'}`}
                                            >
                                                JazzCash
                                            </button>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-gray-500 ml-1 flex items-center gap-2">
                                                <FiSmartphone className={walletType === 'easypaisa' ? 'text-green-500' : 'text-orange-500'} />
                                                {walletType === 'easypaisa' ? 'EasyPaisa' : 'JazzCash'} Account Number
                                            </label>
                                            <div className="relative">
                                                <input
                                                    type="tel"
                                                    name="mobileNumber"
                                                    value={walletDetails.mobileNumber}
                                                    onChange={handleWalletChange}
                                                    className={`w-full px-6 py-4 bg-gray-50 dark:bg-gray-900 border-none rounded-2xl focus:ring-2 transition-all ${walletType === 'easypaisa' ? 'focus:ring-green-500' : 'focus:ring-orange-500'}`}
                                                    placeholder="03XX XXXXXXX"
                                                />
                                                <div className={`absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-black px-2 py-1 rounded bg-white dark:bg-gray-800 border uppercase ${walletType === 'easypaisa' ? 'text-green-500 border-green-100' : 'text-orange-500 border-orange-100'}`}>
                                                    {walletType}
                                                </div>
                                            </div>
                                            <p className="text-[10px] text-gray-400 ml-1 flex items-center gap-1 mt-2">
                                                <FiLock size={10} /> You will receive a push notification to authorize payment.
                                            </p>
                                        </div>
                                    </div>
                                )}

                                {paymentMethod === 'cod' && (
                                    <div className="p-6 bg-blue-50 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-900/30 animate-slideDown">
                                        <p className="text-sm text-blue-600 dark:text-blue-400 font-medium flex items-center gap-2">
                                            <FiTruck /> Cash on Delivery chosen. Please pay when you receive the package.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </section>
                    </div>

                    {/* Order Summary Sidebar */}
                    <aside className="lg:sticky lg:top-8">
                        <div className="bg-white dark:bg-gray-800 rounded-[3rem] shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
                            <div className="p-10 border-b border-gray-50 dark:border-gray-700">
                                <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-6">Order Summary</h2>
                                <div className="space-y-6 max-h-[300px] overflow-y-auto custom-scrollbar pr-2">
                                    {cart.map((item) => (
                                        <div key={item._id} className="flex gap-4 group">
                                            <div className="w-20 h-20 rounded-2xl bg-gray-50 dark:bg-gray-900 p-2 border border-gray-100 dark:border-gray-700 flex-shrink-0 group-hover:scale-105 transition-transform">
                                                <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="text-sm font-bold text-gray-900 dark:text-white line-clamp-2">{item.name}</h4>
                                                <div className="flex justify-between items-center mt-2">
                                                    <span className="text-xs font-bold text-gray-500">Qty: {item.quantity}</span>
                                                    <span className="text-sm font-black text-blue-600">PKR {(item.price * item.quantity).toLocaleString()}</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Coupon Section */}
                            <div className="p-10 border-b border-gray-50 dark:border-gray-700 bg-blue-50/30 dark:bg-blue-900/10">
                                <label className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3 block">Promo Code</label>
                                {!appliedCoupon ? (
                                    <div className="flex gap-2">
                                        <div className="relative flex-1">
                                            <FiTag className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                            <input
                                                type="text"
                                                value={couponCode}
                                                onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                                                placeholder="ENTER CODE"
                                                className="w-full pl-11 pr-4 py-3.5 bg-white dark:bg-gray-800 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-blue-500 transition-all uppercase placeholder:normal-case"
                                            />
                                        </div>
                                        <button
                                            onClick={handleApplyCoupon}
                                            disabled={validatingCoupon || !couponCode}
                                            className="px-6 py-3.5 bg-gray-900 dark:bg-gray-700 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-black transition-all disabled:opacity-50"
                                        >
                                            {validatingCoupon ? '...' : 'Apply'}
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-between p-4 bg-green-50 dark:bg-green-900/30 border border-green-100 dark:border-green-900/50 rounded-2xl">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-green-500 text-white flex items-center justify-center shadow-lg shadow-green-500/30">
                                                <FiTag size={18} />
                                            </div>
                                            <div>
                                                <p className="text-xs font-black text-green-600 dark:text-green-400 uppercase tracking-widest">{appliedCoupon.code}</p>
                                                <p className="text-[10px] font-bold text-green-500/80">Coupon Applied!</p>
                                            </div>
                                        </div>
                                        <button onClick={removeCoupon} className="p-2 hover:bg-green-100 dark:hover:bg-green-800 rounded-lg text-green-600 transition-colors">
                                            <FiX size={18} />
                                        </button>
                                    </div>
                                )}
                            </div>

                            <div className="p-10 bg-gray-50 dark:bg-gray-900/50 space-y-4">
                                <div className="flex justify-between text-gray-500 dark:text-gray-400 font-bold">
                                    <span>Subtotal</span>
                                    <span>PKR {subtotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-gray-500 dark:text-gray-400 font-bold">
                                    <span>Shipping</span>
                                    <span className={shipping === 0 ? 'text-green-500' : ''}>{shipping === 0 ? 'FREE' : `PKR ${shipping}`}</span>
                                </div>
                                {appliedCoupon && (
                                    <div className="flex justify-between text-green-600 dark:text-green-400 font-bold animate-fadeIn">
                                        <span>Discount ({appliedCoupon.code})</span>
                                        <span>- PKR {discountAmount.toLocaleString()}</span>
                                    </div>
                                )}
                                <div className="h-px bg-gray-200 dark:bg-gray-700 my-4"></div>
                                <div className="flex justify-between text-2xl font-black text-gray-900 dark:text-white">
                                    <span>Total</span>
                                    <span className="text-blue-600">PKR {total.toLocaleString()}</span>
                                </div>

                                <button
                                    onClick={handleSubmit}
                                    disabled={loading}
                                    className="w-full mt-8 py-5 bg-blue-600 text-white rounded-[2rem] font-black text-lg shadow-2xl shadow-blue-500/40 hover:scale-[1.02] transform transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                                >
                                    {loading ? (
                                        <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                    ) : (
                                        <><FiCheckCircle /> Confirm Order</>
                                    )}
                                </button>
                                <p className="text-[10px] text-center text-gray-400 mt-4 font-bold uppercase tracking-widest flex items-center justify-center gap-2">
                                    <FiLock size={12} className="text-green-500" /> Secure Encrypted Payment
                                </p>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
};

const Checkout = () => {
    return (
        <Elements stripe={stripePromise}>
            <CheckoutForm />
        </Elements>
    );
};

export default Checkout;
