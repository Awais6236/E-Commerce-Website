import { useState, useEffect } from 'react';
import { FiUsers, FiShield, FiSlash, FiCheckCircle, FiSearch } from 'react-icons/fi';
import { toast } from 'react-toastify';
import api from '../../utils/api';
import AdminLayout from './AdminLayout';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const response = await api.get('/users');
            setUsers(response.data.users);
        } catch (error) {
            toast.error('Failed to fetch users');
        } finally {
            setLoading(false);
        }
    };

    const handleToggleBlock = async (userId) => {
        try {
            const response = await api.put(`/users/${userId}/block`);
            toast.success(response.data.message);
            fetchUsers();
        } catch (error) {
            toast.error('Operation failed');
        }
    };

    const handleToggleAdmin = async (userId, currentRole) => {
        try {
            const newRole = currentRole === 'admin' ? 'user' : 'admin';
            await api.put(`/users/${userId}/role`, { role: newRole });
            toast.success(`User role updated to ${newRole}`);
            fetchUsers();
        } catch (error) {
            toast.error('Operation failed');
        }
    };

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <AdminLayout>
            <div className="animate-fadeIn">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10">
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 dark:text-white">User Management</h1>
                        <p className="text-gray-500 dark:text-gray-400 font-medium">Monitor and manage access controls for your customers.</p>
                    </div>

                    <div className="relative w-full md:w-96">
                        <input
                            type="text"
                            placeholder="Search users by name or email..."
                            className="w-full pl-12 pr-6 py-4 rounded-2xl bg-white dark:bg-gray-800 border-none shadow-xl focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 z-10" />
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center p-20"><div className="spinner"></div></div>
                ) : (
                    <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-700">
                                    <tr className="text-xs font-black text-gray-400 uppercase tracking-widest">
                                        <th className="px-8 py-5">User Info</th>
                                        <th className="px-8 py-5 whitespace-nowrap">Role</th>
                                        <th className="px-8 py-5 whitespace-nowrap">Joined</th>
                                        <th className="px-8 py-5 whitespace-nowrap">Status</th>
                                        <th className="px-8 py-5 text-right whitespace-nowrap">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                    {filteredUsers.map(user => (
                                        <tr key={user._id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors group">
                                            <td className="px-8 py-6">
                                                <div className="flex items-center gap-4 min-w-[200px]">
                                                    <div className="w-12 h-12 rounded-full flex-shrink-0 bg-gradient-to-br from-blue-100 to-indigo-200 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center text-blue-600 dark:text-blue-400 font-black text-lg overflow-hidden border-2 border-white dark:border-gray-800 shadow-md">
                                                        {user.avatar ? (
                                                            <img
                                                                src={user.avatar}
                                                                alt={user.name}
                                                                className="w-full h-full object-cover"
                                                                onError={(e) => {
                                                                    e.target.onerror = null;
                                                                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random`;
                                                                }}
                                                            />
                                                        ) : (
                                                            <span className="uppercase">{user.name.charAt(0)}</span>
                                                        )}
                                                    </div>
                                                    <div>
                                                        <div className="text-sm font-bold text-gray-900 dark:text-white leading-tight">{user.name}</div>
                                                        <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">{user.email}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${(user.role === 'admin' || user.isAdmin) ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-blue-600'}`}>
                                                    <FiShield size={12} /> {user.role === 'admin' || user.isAdmin ? 'Admin' : 'User'}
                                                </span>
                                            </td>
                                            <td className="px-8 py-6 text-sm text-gray-500 dark:text-gray-400 font-medium whitespace-nowrap">
                                                {new Date(user.createdAt).toLocaleDateString()}
                                            </td>
                                            <td className="px-8 py-6">
                                                <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${user.isBlocked ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                                                    {user.isBlocked ? 'Blocked' : 'Active'}
                                                </span>
                                            </td>
                                            <td className="px-8 py-6 text-right">
                                                <div className="flex justify-end gap-2 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
                                                    <button
                                                        onClick={() => handleToggleAdmin(user._id, user.role)}
                                                        className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-900/20 text-purple-600 hover:bg-purple-600 hover:text-white transition-all shadow-sm"
                                                        title={user.role === 'admin' ? "Remove Admin" : "Make Admin"}
                                                    >
                                                        <FiShield size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleToggleBlock(user._id)}
                                                        className={`p-2.5 rounded-xl transition-all shadow-sm ${user.isBlocked ? 'bg-green-50 text-green-600 hover:bg-green-600' : 'bg-red-50 text-red-600 hover:bg-red-600'} hover:text-white dark:bg-opacity-20`}
                                                        title={user.isBlocked ? "Unblock" : "Block"}
                                                    >
                                                        {user.isBlocked ? <FiCheckCircle size={18} /> : <FiSlash size={18} />}
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
};

export default AdminUsers;


