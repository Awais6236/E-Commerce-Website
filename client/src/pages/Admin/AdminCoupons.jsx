import { useState, useEffect } from 'react';
import { FiTag, FiPlus, FiEdit2, FiTrash2, FiClock, FiCalendar } from 'react-icons/fi';
import { toast } from 'react-toastify';
import api from '../../utils/api';
import AdminLayout from './AdminLayout';

const AdminCoupons = () => {
    const [coupons, setCoupons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingCoupon, setEditingCoupon] = useState(null);
    const [formData, setFormData] = useState({
        code: '',
        discount: '',
        discountType: 'percentage',
        expiryDate: '',
        usageLimit: '',
        minOrderAmount: '0'
    });

    useEffect(() => {
        fetchCoupons();
    }, []);

    const fetchCoupons = async () => {
        try {
            const response = await api.get('/coupons');
            setCoupons(response.data.coupons);
        } catch (error) {
            toast.error('Failed to fetch coupons');
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingCoupon) {
                await api.put(`/coupons/${editingCoupon._id}`, formData);
                toast.success('Coupon updated successfully');
            } else {
                await api.post('/coupons', formData);
                toast.success('Coupon created successfully');
            }
            setShowModal(false);
            fetchCoupons();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Operation failed');
        }
    };

    const handleEdit = (coupon) => {
        setEditingCoupon(coupon);
        setFormData({
            code: coupon.code,
            discount: coupon.discount,
            discountType: coupon.discountType,
            expiryDate: new Date(coupon.expiryDate).toISOString().split('T')[0],
            usageLimit: coupon.usageLimit || '',
            minOrderAmount: coupon.minOrderAmount
        });
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this coupon?')) return;
        try {
            await api.delete(`/coupons/${id}`);
            toast.success('Coupon deleted');
            fetchCoupons();
        } catch (error) {
            toast.error('Delete failed');
        }
    };

    return (
        <AdminLayout>
            <div className="animate-fadeIn">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-10">
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 dark:text-white">Coupons & Offers</h1>
                        <p className="text-gray-500 dark:text-gray-400 font-medium">Create and manage promotional discount codes.</p>
                    </div>
                    <button
                        onClick={() => { setEditingCoupon(null); setFormData({ code: '', discount: '', discountType: 'percentage', expiryDate: '', usageLimit: '', minOrderAmount: '0' }); setShowModal(true); }}
                        className="btn btn-primary h-14 px-8 rounded-2xl flex items-center gap-2 shadow-xl shadow-blue-500/30 w-full sm:w-auto justify-center"
                    >
                        <FiPlus /> New Coupon
                    </button>
                </div>

                {loading ? (
                    <div className="flex justify-center p-20"><div className="spinner"></div></div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-10">
                        {coupons.map((coupon) => (
                            <div key={coupon._id} className="bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden hover:scale-[1.02] transition-all group relative">
                                <div className="absolute top-6 right-6 flex gap-2 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity z-10">
                                    <button onClick={() => handleEdit(coupon)} className="p-2.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl hover:bg-blue-600 hover:text-white shadow-sm transition-all"><FiEdit2 size={16} /></button>
                                    <button onClick={() => handleDelete(coupon._id)} className="p-2.5 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-xl hover:bg-red-600 hover:text-white shadow-sm transition-all"><FiTrash2 size={16} /></button>
                                </div>

                                <div className="p-8 pb-4">
                                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white shadow-lg mb-6 shadow-blue-500/30">
                                        <FiTag size={28} />
                                    </div>
                                    <h3 className="text-2xl font-black text-gray-900 dark:text-white tracking-wide mb-1 uppercase">{coupon.code}</h3>
                                    <div className="text-3xl font-black text-blue-600 dark:text-blue-400 mb-6">
                                        {coupon.discountType === 'percentage' ? `${coupon.discount}%` : `PKR ${coupon.discount}`} <span className="text-sm font-bold text-gray-400">OFF</span>
                                    </div>
                                </div>

                                <div className="px-8 py-6 bg-gray-50 dark:bg-gray-900/50 flex flex-col gap-3">
                                    <div className="flex justify-between items-center text-xs">
                                        <span className="text-gray-500 font-bold uppercase tracking-wider flex items-center gap-1"><FiCalendar /> Expires</span>
                                        <span className="text-gray-900 dark:text-white font-black">{new Date(coupon.expiryDate).toLocaleDateString()}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-xs">
                                        <span className="text-gray-500 font-bold uppercase tracking-wider flex items-center gap-1"><FiClock /> Usage</span>
                                        <span className="text-gray-900 dark:text-white font-black">{coupon.usedCount} / {coupon.usageLimit || 'Unlimited'}</span>
                                    </div>
                                    <div className={`mt-2 py-1 text-center rounded-lg text-[10px] font-black uppercase tracking-widest ${coupon.isActive ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                                        {coupon.isActive ? 'Active' : 'Inactive'}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {showModal && (
                    <div className="modal-overlay" onClick={() => setShowModal(false)}>
                        <div className="modal-content !max-w-xl mx-4" onClick={e => e.stopPropagation()}>
                            <div className="p-8 border-b border-gray-100 dark:border-gray-700">
                                <h2 className="text-2xl font-black text-gray-900 dark:text-white">{editingCoupon ? 'Edit Coupon' : 'Create New Coupon'}</h2>
                            </div>
                            <form onSubmit={handleSubmit} className="p-8 space-y-6 max-h-[75vh] overflow-y-auto custom-scrollbar">
                                <div className="grid sm:grid-cols-2 gap-6">
                                    <div className="form-group">
                                        <label className="form-label">Coupon Code</label>
                                        <input type="text" name="code" value={formData.code} onChange={handleInputChange} className="form-input" required placeholder="SAVE20" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Discount Type</label>
                                        <select name="discountType" value={formData.discountType} onChange={handleInputChange} className="form-select">
                                            <option value="percentage">Percentage (%)</option>
                                            <option value="fixed">Fixed Amount</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="grid sm:grid-cols-2 gap-6">
                                    <div className="form-group">
                                        <label className="form-label">Discount Value</label>
                                        <input type="number" name="discount" value={formData.discount} onChange={handleInputChange} className="form-input" required />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Expiry Date</label>
                                        <input type="date" name="expiryDate" value={formData.expiryDate} onChange={handleInputChange} className="form-input" required />
                                    </div>
                                </div>
                                <div className="grid sm:grid-cols-2 gap-6">
                                    <div className="form-group">
                                        <label className="form-label">Usage Limit (Optional)</label>
                                        <input type="number" name="usageLimit" value={formData.usageLimit} onChange={handleInputChange} className="form-input" placeholder="No limit" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Min. Order Amount</label>
                                        <input type="number" name="minOrderAmount" value={formData.minOrderAmount} onChange={handleInputChange} className="form-input" />
                                    </div>
                                </div>
                                <div className="flex flex-col-reverse sm:flex-row justify-end gap-4 pt-6">
                                    <button type="button" onClick={() => setShowModal(false)} className="px-8 py-3 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-white rounded-xl font-bold">Cancel</button>
                                    <button type="submit" className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-500/30">Save Coupon</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
};

export default AdminCoupons;


