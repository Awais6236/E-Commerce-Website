import { useState, useEffect } from 'react';
import {
    FiBarChart2, FiPieChart, FiTrendingUp, FiActivity,
    FiShoppingBag, FiUsers, FiDollarSign, FiArrowUp, FiArrowDown
} from 'react-icons/fi';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend, BarChart, Bar
} from 'recharts';
import api from '../../utils/api';
import AdminLayout from './AdminLayout';

const AdminAnalytics = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f97316', '#10b981', '#3b82f6'];

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const response = await api.get('/admin/analytics');
                setData(response.data);
            } catch (error) {
                console.error('Failed to fetch analytics');
            } finally {
                setLoading(false);
            }
        };
        fetchAnalytics();
    }, []);

    if (loading) return (
        <AdminLayout>
            <div className="flex items-center justify-center h-[70vh]">
                <div className="relative w-20 h-20">
                    <div className="absolute inset-0 border-4 border-blue-500/20 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
            </div>
        </AdminLayout>
    );

    // Prepare data for Recharts
    const chartData = data?.salesData?.map(item => ({
        name: new Date(item._id).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        revenue: item.totalSales,
        orders: item.orderCount
    })) || [];

    const pieData = data?.categoryData?.map(cat => ({
        name: cat._id.charAt(0).toUpperCase() + cat._id.slice(1),
        value: cat.count
    })) || [];

    return (
        <AdminLayout>
            <div className="animate-fadeIn space-y-10">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <h1 className="text-4xl font-black bg-gradient-to-r from-gray-900 via-gray-800 to-gray-500 dark:from-white dark:via-gray-100 dark:to-gray-400 bg-clip-text text-transparent">
                            Business Insights
                        </h1>
                        <p className="text-gray-500 dark:text-gray-400 font-bold mt-2 flex items-center gap-2">
                            <FiActivity className="text-blue-500" /> Advanced Sales & Inventory Performance
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <div className="px-4 py-2 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                            <span className="text-xs font-black text-gray-500 uppercase tracking-widest">Live Updates</span>
                        </div>
                    </div>
                </div>

                {/* Main Charts Grid */}
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Revenue Area Chart */}
                    <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-8 rounded-[2.5rem] shadow-2xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                            <FiTrendingUp size={120} />
                        </div>
                        <div className="flex items-center justify-between mb-10 relative z-10">
                            <div>
                                <h3 className="text-xl font-black text-gray-900 dark:text-white flex items-center gap-2 uppercase tracking-tight">
                                    Revenue Growth
                                </h3>
                                <p className="text-xs font-bold text-gray-400 mt-1">Daily performance tracking (Last 30 Days)</p>
                            </div>
                            <div className="flex items-center gap-2 bg-green-50 dark:bg-green-900/20 px-3 py-1.5 rounded-xl text-green-600">
                                <FiArrowUp size={14} />
                                <span className="text-xs font-black">+12.5%</span>
                            </div>
                        </div>

                        <div className="h-80 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={chartData}>
                                    <defs>
                                        <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" className="dark:stroke-gray-700" />
                                    <XAxis
                                        dataKey="name"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#9CA3AF', fontSize: 10, fontWeight: 700 }}
                                        dy={10}
                                    />
                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#9CA3AF', fontSize: 10, fontWeight: 700 }}
                                        tickFormatter={(value) => `PKR ${value >= 1000 ? (value / 1000).toFixed(0) + 'k' : value}`}
                                    />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '16px', color: '#fff' }}
                                        itemStyle={{ color: '#818cf8', fontWeight: 800 }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="revenue"
                                        stroke="#6366f1"
                                        strokeWidth={4}
                                        fillOpacity={1}
                                        fill="url(#colorRev)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Category Pie Chart */}
                    <div className="bg-white dark:bg-gray-800 p-8 rounded-[2.5rem] shadow-2xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-700">
                        <div className="mb-8">
                            <h3 className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tight">
                                Stock Distribution
                            </h3>
                            <p className="text-xs font-bold text-gray-400 mt-1">Inventory split by category</p>
                        </div>

                        <div className="h-64 relative">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={pieData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={90}
                                        paddingAngle={8}
                                        dataKey="value"
                                    >
                                        {pieData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} cornerRadius={8} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px' }}
                                        itemStyle={{ color: '#fff', fontSize: '10px' }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                <span className="text-2xl font-black text-gray-900 dark:text-white">{data?.categoryData?.reduce((acc, c) => acc + c.count, 0)}</span>
                                <span className="text-[10px] font-black text-gray-400 uppercase">Total Items</span>
                            </div>
                        </div>

                        <div className="mt-8 grid grid-cols-2 gap-3">
                            {pieData.slice(0, 4).map((entry, index) => (
                                <div key={entry.name} className="flex items-center gap-2 p-2 rounded-xl bg-gray-50 dark:bg-gray-900/50">
                                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                                    <span className="text-[10px] font-black text-gray-600 dark:text-gray-400 uppercase truncate">{entry.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Secondary Stats Row */}
                <div className="grid md:grid-cols-4 gap-6">
                    <div className="bg-gradient-to-br from-indigo-600 to-blue-700 p-8 rounded-[2.5rem] text-white shadow-xl shadow-indigo-500/30 transform hover:-translate-y-2 transition-transform cursor-pointer overflow-hidden relative group">
                        <FiDollarSign className="absolute -right-4 -bottom-4 text-white/10 group-hover:scale-125 transition-transform" size={120} />
                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] opacity-70 mb-2">Total Value</h4>
                        <div className="text-3xl font-black">PKR {data?.salesData?.reduce((acc, s) => acc + s.totalSales, 0).toLocaleString()}</div>
                        <div className="mt-4 flex items-center gap-2 text-xs font-bold text-blue-100">
                            <span className="p-1 bg-white/20 rounded-lg"><FiArrowUp size={12} /></span>
                            <span>+4.2% from peak</span>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-8 rounded-[2.5rem] shadow-xl border border-gray-100 dark:border-gray-700 relative group overflow-hidden">
                        <FiShoppingBag className="text-blue-500/10 absolute -right-4 -bottom-4 group-hover:scale-110 transition-transform" size={100} />
                        <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">Total Orders</h4>
                        <div className="text-3xl font-black text-gray-900 dark:text-white">
                            {data?.salesData?.reduce((acc, s) => acc + s.orderCount, 0)}
                        </div>
                        <p className="text-[10px] text-green-500 font-black mt-4 uppercase">Success Rate: 98%</p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-8 rounded-[2.5rem] shadow-xl border border-gray-100 dark:border-gray-700 relative group overflow-hidden">
                        <FiActivity className="text-purple-500/10 absolute -right-4 -bottom-4 group-hover:scale-110 transition-transform" size={100} />
                        <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">Avg. Conversion</h4>
                        <div className="text-3xl font-black text-gray-900 dark:text-white">3.4%</div>
                        <div className="mt-4 flex items-center gap-2 text-[10px] font-black text-rose-500 uppercase">
                            <FiArrowDown size={12} />
                            <span>-0.5% lower</span>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-8 rounded-[2.5rem] shadow-xl border border-gray-100 dark:border-gray-700 relative group overflow-hidden">
                        <FiUsers className="text-orange-500/10 absolute -right-4 -bottom-4 group-hover:scale-110 transition-transform" size={100} />
                        <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">Returning Users</h4>
                        <div className="text-3xl font-black text-gray-900 dark:text-white">64%</div>
                        <div className="mt-4 w-full bg-gray-100 dark:bg-gray-700 h-1.5 rounded-full overflow-hidden">
                            <div className="h-full bg-orange-500 w-[64%] rounded-full shadow-[0_0_10px_rgba(249,115,22,0.5)]"></div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default AdminAnalytics;


