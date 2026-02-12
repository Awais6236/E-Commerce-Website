import { Link, useLocation } from 'react-router-dom';
import {
    FiGrid, FiPackage, FiUsers, FiShoppingBag,
    FiBarChart2, FiTag, FiSettings, FiArrowLeft
} from 'react-icons/fi';

const AdminLayout = ({ children }) => {
    const location = useLocation();

    const menuItems = [
        { path: '/admin', icon: FiGrid, label: 'Dashboard' },
        { path: '/admin/products', icon: FiPackage, label: 'Products' },
        { path: '/admin/orders', icon: FiShoppingBag, label: 'Orders' },
        { path: '/admin/users', icon: FiUsers, label: 'Users' },
        { path: '/admin/analytics', icon: FiBarChart2, label: 'Analytics' },
        { path: '/admin/coupons', icon: FiTag, label: 'Coupons' },
        { path: '/admin/settings', icon: FiSettings, label: 'Settings' },
    ];

    return (
        <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
            {/* Sidebar */}
            <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 hidden lg:block h-screen sticky top-0">
                <div className="p-6">
                    <Link to="/" className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-xl">
                        <FiArrowLeft /> Back to Shop
                    </Link>
                </div>

                <nav className="px-4 space-y-2 mt-4">
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${location.pathname === item.path
                                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                                }`}
                        >
                            <item.icon size={20} />
                            <span className="font-semibold">{item.label}</span>
                        </Link>
                    ))}
                </nav>
            </aside>

            {/* Mobile Nav Top Bar */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 px-4 py-2 flex justify-between items-center z-50 overflow-x-auto custom-scrollbar">
                <div className="flex gap-4 min-w-max mx-auto">
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex flex-col items-center p-2 rounded-lg transition-colors ${location.pathname === item.path
                                ? 'text-blue-600'
                                : 'text-gray-500 hover:text-blue-400'
                                }`}
                        >
                            <item.icon size={20} />
                            <span className="text-[10px] font-black mt-1 uppercase tracking-tighter">{item.label}</span>
                        </Link>
                    ))}
                </div>
            </div>

            {/* Main Content */}
            <main className="flex-1 p-4 lg:p-8 pb-24 lg:pb-8 overflow-y-auto">
                {children}
            </main>
        </div>
    );
};

export default AdminLayout;


