import { useState, useEffect } from 'react';
import { FiUsers, FiShoppingBag, FiPackage, FiDollarSign, FiClock, FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import AdminLayout from './AdminLayout';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [recentOrders, setRecentOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/admin/stats');
                setStats(response.data.stats);
                setRecentOrders(response.data.recentOrders);
            } catch (error) {
                console.error('Failed to fetch stats');
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return (
        <AdminLayout>
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="spinner"></div>
            </div>
        </AdminLayout>
    );

    const statCards = [
        { label: 'Total Revenue', value: `PKR ${stats?.totalRevenue?.toLocaleString()}`, icon: FiDollarSign, color: 'text-green-600', bg: 'bg-green-50 dark:bg-green-900/20', link: '/admin/analytics' },
        { label: 'Total Orders', value: stats?.totalOrders, icon: FiShoppingBag, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20', link: '/admin/orders' },
        { label: 'Total Users', value: stats?.totalUsers, icon: FiUsers, color: 'text-purple-600', bg: 'bg-purple-50 dark:bg-purple-900/20', link: '/admin/users' },
        { label: 'Total Products', value: stats?.totalProducts, icon: FiPackage, color: 'text-orange-600', bg: 'bg-orange-50 dark:bg-orange-900/20', link: '/admin/products' },
    ];

    return (
        <AdminLayout>
            <div className="animate-fadeIn">
                <div className="mb-8">
                    <h1 className="text-3xl font-black text-gray-900 dark:text-white">Admin Dashboard</h1>
                    <p className="text-gray-500 dark:text-gray-400 font-medium">Welcome back, here's what's happening today.</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    {statCards.map((card, i) => (
                        <Link
                            key={i}
                            to={card.link}
                            className={`p-6 rounded-3xl ${card.bg} border border-white dark:border-gray-800 shadow-md flex items-center gap-4 hover:scale-105 transition-transform cursor-pointer group`}
                        >
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${card.color} bg-white dark:bg-gray-800 shadow-lg group-hover:rotate-12 transition-transform`}>
                                <card.icon size={28} />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-gray-500 dark:text-gray-400 tracking-wider uppercase">{card.label}</p>
                                <h3 className="text-2xl font-black text-gray-900 dark:text-white mt-1">{card.value}</h3>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="grid grid-cols-1 gap-10">
                    {/* Recent Orders */}
                    <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
                        <div className="p-8 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
                            <h2 className="text-xl font-black text-gray-900 dark:text-white flex items-center gap-2">
                                <FiClock className="text-blue-600" /> Recent Activity
                            </h2>
                            <Link to="/admin/orders" className="text-blue-600 dark:text-blue-400 font-bold text-sm flex items-center gap-1 hover:underline">
                                View All <FiArrowRight />
                            </Link>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="bg-gray-50 dark:bg-gray-900/50 text-left text-xs font-black text-gray-400 uppercase tracking-widest">
                                        <th className="px-8 py-5">Customer</th>
                                        <th className="px-8 py-5">Date</th>
                                        <th className="px-8 py-5">Amount</th>
                                        <th className="px-8 py-5">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                    {recentOrders.map((order) => (
                                        <tr key={order._id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                            <td className="px-8 py-6">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full flex-shrink-0 bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-xs overflow-hidden border-2 border-white dark:border-gray-800 shadow-sm">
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
                                                            <span>{order.user?.name?.charAt(0).toUpperCase() || 'U'}</span>
                                                        )}
                                                    </div>
                                                    <div>
                                                        <div className="text-sm font-bold text-gray-900 dark:text-white">{order.user?.name}</div>
                                                        <div className="text-xs text-gray-500 dark:text-gray-400">{order.user?.email}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6 text-sm text-gray-500 dark:text-gray-400 font-medium">
                                                {new Date(order.createdAt).toLocaleDateString()}
                                            </td>
                                            <td className="px-8 py-6 text-sm font-black text-blue-600 dark:text-blue-400">
                                                PKR{order.totalPrice.toLocaleString()}
                                            </td>
                                            <td className="px-8 py-6">
                                                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${order.status === 'delivered' ? 'bg-green-100 text-green-600' :
                                                    order.status === 'processing' ? 'bg-blue-100 text-blue-600' :
                                                        'bg-orange-100 text-orange-600'
                                                    }`}>
                                                    {order.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default AdminDashboard;


