import { useState, useEffect } from 'react';
import { FiShoppingBag, FiTruck, FiCreditCard, FiCheck, FiMoreHorizontal, FiCalendar, FiX, FiMapPin, FiPackage } from 'react-icons/fi';
import { toast } from 'react-toastify';
import api from '../../utils/api';
import AdminLayout from './AdminLayout';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState(null);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await api.get('/orders');
            setOrders(response.data.orders);
        } catch (error) {
            toast.error('Failed to fetch orders');
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateStatus = async (id, status) => {
        try {
            await api.put(`/orders/${id}/status`, { status });
            toast.success(`Order marked as ${status}`);
            fetchOrders();
        } catch (error) {
            toast.error('Failed to update status');
        }
    };

    const handleUpdatePayment = async (id) => {
        try {
            await api.put(`/orders/${id}/pay`);
            toast.success('Order marked as paid');
            fetchOrders();
        } catch (error) {
            toast.error('Failed to update payment');
        }
    };

    return (
        <AdminLayout>
            <div className="animate-fadeIn">
                <div className="mb-10">
                    <h1 className="text-3xl font-black text-gray-900 dark:text-white">Order Management</h1>
                    <p className="text-gray-500 dark:text-gray-400 font-medium">Track and process customer orders globally.</p>
                </div>

                {loading ? (
                    <div className="flex justify-center p-20"><div className="spinner"></div></div>
                ) : (
                    <div className="grid gap-6">
                        {orders.map((order) => (
                            <div key={order._id} className="bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden group">
                                <div className="p-8 flex flex-wrap justify-between items-center gap-6 border-b border-gray-50 dark:border-gray-700">
                                    <div className="flex items-center gap-4">
                                        <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 overflow-hidden border-2 border-white dark:border-gray-800 shadow-sm shrink-0">
                                            {order.user?.avatar ? (
                                                <img
                                                    src={order.user.avatar}
                                                    alt={order.user.name}
                                                    className="w-full h-full object-cover"
                                                    onError={(e) => {
                                                        e.target.onerror = null;
                                                        e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(order.user?.name || 'U')}&background=random`;
                                                    }}
                                                />
                                            ) : (
                                                <FiShoppingBag size={24} />
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="text-sm font-black text-blue-600 mb-1">#{order._id.slice(-8).toUpperCase()}</div>
                                            <h3 className="text-lg font-bold text-gray-900 dark:text-white truncate">{order.user?.name}</h3>
                                            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{order.user?.email}</p>
                                        </div>
                                    </div>

                                    <div className="flex gap-8">
                                        <div className="hidden sm:block">
                                            <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Placed On</div>
                                            <div className="text-sm font-bold flex items-center gap-1.5"><FiCalendar size={14} /> {new Date(order.createdAt).toLocaleDateString()}</div>
                                        </div>
                                        <div>
                                            <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Total Amount</div>
                                            <div className="text-lg font-black text-blue-600">{order.totalPrice.toLocaleString()}</div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <div className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest ${order.status === 'delivered' ? 'bg-green-50 text-green-600' :
                                            order.status === 'processing' ? 'bg-blue-50 text-blue-600' :
                                                order.status === 'shipped' ? 'bg-purple-50 text-purple-600' :
                                                    'bg-orange-50 text-orange-600'
                                            }`}>
                                            {order.status}
                                        </div>

                                        {/* Status Picker */}
                                        <select
                                            className="bg-gray-100 dark:bg-gray-700 border-none rounded-xl text-xs font-bold py-2 pr-8 pl-4 cursor-pointer focus:ring-2 focus:ring-blue-500"
                                            value={order.status}
                                            onChange={(e) => handleUpdateStatus(order._id, e.target.value)}
                                        >
                                            <option value="pending">Pending</option>
                                            <option value="processing">Processing</option>
                                            <option value="shipped">Shipped</option>
                                            <option value="delivered">Delivered</option>
                                            <option value="cancelled">Cancelled</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="p-8 bg-gray-50/50 dark:bg-gray-700/50 flex flex-wrap justify-between items-center gap-6">
                                    <div className="flex gap-6">
                                        <div className="flex items-center gap-2">
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${order.isPaid ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-400'}`}>
                                                {order.isPaid ? <FiCheck /> : <FiCreditCard />}
                                            </div>
                                            <span className="text-sm font-bold">{order.isPaid ? 'Paid' : 'Unpaid'}</span>
                                            {!order.isPaid && (
                                                <button onClick={() => handleUpdatePayment(order._id)} className="text-xs text-blue-600 font-black hover:underline ml-2">Mark Paid</button>
                                            )}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${order.isDelivered ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-400'}`}>
                                                <FiTruck />
                                            </div>
                                            <span className="text-sm font-bold">{order.isDelivered ? 'Delivered' : 'In Transit'}</span>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => setSelectedOrder(order)}
                                        className="px-6 py-2.5 bg-white dark:bg-gray-800 text-gray-600 dark:text-white rounded-xl text-sm font-bold hover:bg-gray-100 dark:hover:bg-gray-700 transition-all border border-gray-200 dark:border-gray-600 flex items-center gap-2 shadow-sm"
                                    >
                                        <FiMoreHorizontal /> Full Details
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Order Details Modal */}
                {selectedOrder && (
                    <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
                        <div className="modal-content !max-w-4xl" onClick={(e) => e.stopPropagation()}>
                            <div className="modal-header">
                                <div>
                                    <h2 className="text-2xl font-black text-gray-900 dark:text-white">Order Details</h2>
                                    <p className="text-sm font-bold text-blue-600 mt-1">ID: #{selectedOrder._id.toUpperCase()}</p>
                                </div>
                                <button onClick={() => setSelectedOrder(null)} className="modal-close">
                                    <FiX />
                                </button>
                            </div>

                            <div className="p-8 space-y-8 max-h-[75vh] overflow-y-auto custom-scrollbar">
                                <div className="grid md:grid-cols-2 gap-8">
                                    {/* Left Column: Customer & Shipping */}
                                    <div className="space-y-6">
                                        <div className="bg-gray-50 dark:bg-gray-900/50 p-6 rounded-3xl border border-gray-100 dark:border-gray-700">
                                            <h3 className="text-sm font-black uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2">
                                                <FiPackage className="text-blue-600" /> Shipping Information
                                            </h3>
                                            <div className="space-y-3">
                                                <p className="font-bold text-gray-900 dark:text-white text-lg">{selectedOrder.user?.name}</p>
                                                <div className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                                                    <FiMapPin className="mt-1 flex-shrink-0" />
                                                    <span>
                                                        {selectedOrder.shippingAddress.street}<br />
                                                        {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} {selectedOrder.shippingAddress.zipCode}<br />
                                                        {selectedOrder.shippingAddress.country}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="bg-gray-50 dark:bg-gray-900/50 p-6 rounded-3xl border border-gray-100 dark:border-gray-700">
                                            <h3 className="text-sm font-black uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2">
                                                <FiCreditCard className="text-blue-600" /> Payment & Status
                                            </h3>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Method</p>
                                                    <p className="font-bold uppercase text-sm">{selectedOrder.paymentMethod}</p>
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Payment</p>
                                                    <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${selectedOrder.isPaid ? 'bg-green-100 text-green-600' : 'bg-rose-100 text-rose-600'}`}>
                                                        {selectedOrder.isPaid ? 'Paid' : 'Unpaid'}
                                                    </span>
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Order Status</p>
                                                    <p className="font-bold uppercase text-sm">{selectedOrder.status}</p>
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Delivered</p>
                                                    <p className="font-bold uppercase text-sm">{selectedOrder.isDelivered ? 'Yes' : 'No'}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Right Column: Order Items */}
                                    <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl border border-gray-100 dark:border-gray-700">
                                        <h3 className="text-sm font-black uppercase tracking-widest text-gray-400 mb-4 flex items-center gap-2">
                                            <FiShoppingBag className="text-blue-600" /> Order Items
                                        </h3>
                                        <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                                            {selectedOrder.orderItems.map((item, idx) => (
                                                <div key={idx} className="flex gap-4 p-3 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors border border-transparent hover:border-gray-100 dark:hover:border-gray-700">
                                                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-contain bg-gray-100 dark:bg-gray-900 p-1" />
                                                    <div className="flex-1">
                                                        <p className="font-bold text-sm text-gray-900 dark:text-white line-clamp-1">{item.name}</p>
                                                        <div className="flex justify-between items-center mt-1">
                                                            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{item.quantity} x {item.price.toLocaleString()}</p>
                                                            <p className="font-black text-blue-600 text-sm">PKR {(item.quantity * item.price).toLocaleString()}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="mt-6 pt-6 border-t border-gray-100 dark:border-gray-700 space-y-2">
                                            <div className="flex justify-between text-sm font-bold text-gray-500">
                                                <span>Subtotal</span>
                                                <span>PKR {selectedOrder.itemsPrice.toLocaleString()}</span>
                                            </div>
                                            <div className="flex justify-between text-sm font-bold text-gray-500">
                                                <span>Shipping</span>
                                                <span>PKR {selectedOrder.shippingPrice.toLocaleString()}</span>
                                            </div>
                                            <div className="flex justify-between text-base font-black text-gray-900 dark:text-white pt-2 border-t border-dashed border-gray-200 dark:border-gray-600 mt-2">
                                                <span>Total Amount</span>
                                                <span className="text-xl text-blue-600">PKR {selectedOrder.totalPrice.toLocaleString()}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
};

export default AdminOrders;


