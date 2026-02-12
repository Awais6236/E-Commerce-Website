import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiPackage, FiCalendar, FiTruck, FiCheckCircle, FiClock, FiShoppingBag, FiArrowRight, FiMapPin, FiInfo, FiExternalLink } from 'react-icons/fi';
import { toast } from 'react-toastify';
import api from '../../utils/api';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await api.get('/orders/myorders');
            if (response.data.success) {
                setOrders(response.data.orders);
            }
        } catch (error) {
            toast.error('Failed to fetch orders');
        } finally {
            setLoading(false);
        }
    };

    const getStatusStyles = (status) => {
        switch (status) {
            case 'delivered': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
            case 'shipped': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
            case 'processing': return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400';
            case 'cancelled': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
            default: return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'delivered': return <FiCheckCircle className="w-4 h-4" />;
            case 'shipped': return <FiTruck className="w-4 h-4" />;
            case 'processing': return <FiClock className="w-4 h-4" />;
            case 'cancelled': return <FiInfo className="w-4 h-4" />;
            default: return <FiPackage className="w-4 h-4" />;
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (orders.length === 0) {
        return (
            <div className="min-h-screen py-20 px-4 bg-gray-50 dark:bg-gray-900">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-[3rem] shadow-xl border border-gray-100 dark:border-gray-700">
                        <div className="w-24 h-24 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-8 text-blue-600">
                            <FiShoppingBag size={48} />
                        </div>
                        <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-4">No orders yet</h2>
                        <p className="text-gray-500 dark:text-gray-400 mb-10 text-lg max-w-md mx-auto">Looks like you haven't placed any orders yet. Start exploring our premium collection!</p>
                        <Link to="/products" className="inline-flex items-center gap-2 bg-blue-600 text-white px-10 py-5 rounded-[2rem] font-black text-lg hover:scale-[1.02] transition-all shadow-xl shadow-blue-500/20">
                            Start Shopping <FiArrowRight />
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-12 px-4 bg-gray-50 dark:bg-gray-900">
            <div className="max-w-7xl mx-auto">
                <div className="mb-12">
                    <h1 className="text-4xl lg:text-5xl font-black text-gray-900 dark:text-white mb-4">My Orders</h1>
                    <p className="text-gray-500 dark:text-gray-400 font-bold uppercase tracking-widest text-sm">Track & Manage Your Recent Purchases</p>
                </div>

                <div className="space-y-8">
                    {orders.map((order) => (
                        <div key={order._id} className="bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-2xl transition-all duration-500">
                            {/* Card Header */}
                            <div className="p-8 bg-gray-50 dark:bg-gray-900/50 flex flex-wrap gap-8 items-center justify-between border-b border-gray-100 dark:border-gray-700">
                                <div className="flex flex-wrap gap-8">
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Order Placed</p>
                                        <p className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                                            <FiCalendar size={14} className="text-blue-500" />
                                            {new Date(order.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Amount</p>
                                        <p className="font-black text-blue-600 dark:text-blue-400">PKR {order.totalPrice.toLocaleString()}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Order ID</p>
                                        <p className="font-mono text-sm text-gray-600 dark:text-gray-400">#{order._id.slice(-8).toUpperCase()}</p>
                                    </div>
                                </div>
                                <div className={`flex items-center gap-2 px-4 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest ${getStatusStyles(order.status)}`}>
                                    {getStatusIcon(order.status)}
                                    {order.status}
                                </div>
                            </div>

                            {/* Card Body - Items */}
                            <div className="p-8 space-y-6">
                                {order.orderItems.map((item, index) => (
                                    <div key={index} className="flex flex-col sm:flex-row gap-6 items-center">
                                        <div className="w-24 h-24 rounded-2xl bg-gray-50 dark:bg-gray-900 p-2 border border-gray-100 dark:border-gray-700 flex-shrink-0">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                                        </div>
                                        <div className="flex-1 text-center sm:text-left">
                                            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{item.name}</h4>
                                            <p className="text-sm text-gray-500 font-medium">Quantity: {item.quantity}</p>
                                            <p className="text-blue-600 dark:text-blue-400 font-black mt-2">PKR {item.price.toLocaleString()}</p>
                                        </div>

                                    </div>
                                ))}
                            </div>

                            {/* Card Footer */}
                            <div className="p-8 bg-gray-50 dark:bg-gray-900/50 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-gray-100 dark:border-gray-700">
                                <div className="flex items-center gap-3 text-sm font-bold text-gray-500 dark:text-gray-400">
                                    <FiMapPin className="text-blue-500" />
                                    <span>Shipping to: {order.shippingAddress.street}, {order.shippingAddress.city}</span>
                                </div>
                                <button
                                    onClick={() => {
                                        setSelectedOrder(order);
                                        setIsModalOpen(true);
                                    }}
                                    className="px-8 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all"
                                >
                                    View Details
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Order Details Modal */}
            {isModalOpen && selectedOrder && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
                    <div className="bg-white dark:bg-gray-800 w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-slideInUp">
                        <div className="p-8 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-gray-900/50">
                            <div>
                                <h3 className="text-2xl font-black text-gray-900 dark:text-white">Order Details</h3>
                                <p className="text-sm font-bold text-blue-600 dark:text-blue-400">#{selectedOrder._id.toUpperCase()}</p>
                            </div>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-gray-800 shadow-lg text-gray-500 hover:text-red-500 transition-colors"
                            >
                                <span className="text-2xl">&times;</span>
                            </button>
                        </div>

                        <div className="p-8 max-h-[70vh] overflow-y-auto space-y-8 custom-scrollbar">
                            {/* Status and Summary */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest">Shipping Info</h4>
                                    <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700">
                                        <p className="font-bold text-gray-900 dark:text-white mb-2">{selectedOrder.shippingAddress.street}</p>
                                        <p className="text-sm text-gray-500">{selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state}</p>
                                        <p className="text-sm text-gray-500">{selectedOrder.shippingAddress.zipCode}, {selectedOrder.shippingAddress.country}</p>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest">Payment Info</h4>
                                    <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700">
                                        <p className="text-sm text-gray-500 mb-1 font-bold">Method: <span className="text-gray-900 dark:text-white uppercase">{selectedOrder.paymentMethod}</span></p>
                                        <p className={`text-sm font-bold ${selectedOrder.isPaid ? 'text-green-500' : 'text-orange-500'}`}>
                                            {selectedOrder.isPaid ? `Paid at ${new Date(selectedOrder.paidAt).toLocaleDateString()}` : 'Payment Pending'}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Order Items */}
                            <div className="space-y-4">
                                <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest">Order Summary</h4>
                                <div className="space-y-4">
                                    {selectedOrder.orderItems.map((item, idx) => (
                                        <div key={idx} className="flex items-center gap-4">
                                            <div className="w-16 h-16 bg-gray-50 dark:bg-gray-900 rounded-xl p-2 border border-gray-100 dark:border-gray-700">
                                                <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                                            </div>
                                            <div className="flex-1">
                                                <p className="font-bold text-gray-900 dark:text-white text-sm">{item.name}</p>
                                                <p className="text-xs text-gray-500">{item.quantity} x PKR {item.price.toLocaleString()}</p>
                                            </div>
                                            <div className="font-bold text-gray-900 dark:text-white">
                                                PKR {(item.quantity * item.price).toLocaleString()}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Totals */}
                            <div className="pt-6 border-t border-gray-100 dark:border-gray-700 space-y-2">
                                <div className="flex justify-between text-sm text-gray-500">
                                    <span>Items Subtotal</span>
                                    <span>PKR {selectedOrder.itemsPrice?.toLocaleString() || (selectedOrder.totalPrice - (selectedOrder.shippingPrice || 0) - (selectedOrder.taxPrice || 0)).toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-sm text-gray-500">
                                    <span>Shipping</span>
                                    <span>PKR {selectedOrder.shippingPrice?.toLocaleString() || '0'}</span>
                                </div>
                                <div className="flex justify-between text-lg font-black text-gray-900 dark:text-white pt-4">
                                    <span>Total Amount</span>
                                    <span className="text-blue-600 dark:text-blue-400">PKR {selectedOrder.totalPrice.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Orders;
