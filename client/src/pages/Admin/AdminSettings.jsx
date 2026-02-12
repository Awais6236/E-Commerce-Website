import { useState, useEffect } from 'react';
import { FiSettings, FiGlobe, FiMail, FiPhone, FiDollarSign, FiSave, FiLock } from 'react-icons/fi';
import { toast } from 'react-toastify';
import api from '../../utils/api';
import AdminLayout from './AdminLayout';

const AdminSettings = () => {
    const [settings, setSettings] = useState({
        siteName: '',
        contactEmail: '',
        contactPhone: '',
        currency: 'PKR',
        currencySymbol: '₨',
        taxRate: 0,
        shippingFee: 0,
        freeShippingThreshold: 0,
        maintenanceMode: false
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        try {
            const response = await api.get('/settings');
            setSettings(response.data.settings);
        } catch (error) {
            toast.error('Failed to fetch settings');
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setSettings({
            ...settings,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.put('/settings', settings);
            toast.success('Settings updated successfully');
        } catch (error) {
            toast.error('Failed to update settings');
        }
    };

    if (loading) return <AdminLayout><div className="flex justify-center p-20"><div className="spinner"></div></div></AdminLayout>;

    return (
        <AdminLayout>
            <div className="animate-fadeIn max-w-4xl">
                <div className="mb-10">
                    <h1 className="text-3xl font-black text-gray-900 dark:text-white">Site Settings</h1>
                    <p className="text-gray-500 dark:text-gray-400 font-medium">Configure global site behavior, branding, and contact details.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* General Settings */}
                    <section className="bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden">
                        <div className="p-8 border-b border-gray-50 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 flex items-center gap-4">
                            <FiSettings className="text-blue-600" />
                            <h2 className="text-lg font-black text-gray-900 dark:text-white uppercase tracking-widest">Platform Branding</h2>
                        </div>
                        <div className="p-8 grid md:grid-cols-2 gap-8">
                            <div className="form-group">
                                <label className="form-label">Site Name</label>
                                <div className="relative">
                                    <input type="text" name="siteName" value={settings.siteName} onChange={handleInputChange} className="form-input pl-12" />
                                    <FiGlobe className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10" />
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Contact Email</label>
                                <div className="relative">
                                    <input type="email" name="contactEmail" value={settings.contactEmail} onChange={handleInputChange} className="form-input pl-12" />
                                    <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10" />
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Contact Phone</label>
                                <div className="relative">
                                    <input type="text" name="contactPhone" value={settings.contactPhone} onChange={handleInputChange} className="form-input pl-12" />
                                    <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10" />
                                </div>
                            </div>
                            <div className="flex items-center gap-4 pt-8">
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" name="maintenanceMode" checked={settings.maintenanceMode} onChange={handleInputChange} className="sr-only peer" />
                                    <div className="w-14 h-7 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-orange-500"></div>
                                </label>
                                <span className="text-sm font-black text-gray-900 dark:text-white flex items-center gap-2">
                                    <FiLock className={settings.maintenanceMode ? 'text-orange-500' : 'text-green-500'} /> Maintenance Mode
                                </span>
                            </div>
                        </div>
                    </section>

                    {/* Financial Settings */}
                    <section className="bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden">
                        <div className="p-8 border-b border-gray-50 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 flex items-center gap-4">
                            <FiDollarSign className="text-blue-600" />
                            <h2 className="text-lg font-black text-gray-900 dark:text-white uppercase tracking-widest">Pricing & Taxes</h2>
                        </div>
                        <div className="p-8 grid md:grid-cols-3 gap-8">
                            <div className="form-group">
                                <label className="form-label">Tax Rate (%)</label>
                                <input type="number" name="taxRate" value={settings.taxRate} onChange={handleInputChange} className="form-input" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Shipping Fee</label>
                                <input type="number" name="shippingFee" value={settings.shippingFee} onChange={handleInputChange} className="form-input" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Free Shipping Limit</label>
                                <input type="number" name="freeShippingThreshold" value={settings.freeShippingThreshold} onChange={handleInputChange} className="form-input" />
                            </div>
                        </div>
                    </section>

                    <div className="flex justify-end pt-4">
                        <button type="submit" className="px-12 py-5 bg-blue-600 text-white rounded-[2rem] font-black text-lg shadow-2xl shadow-blue-500/40 hover:scale-105 transform transition-all active:scale-95 flex items-center gap-3">
                            <FiSave /> Save Platform Settings
                        </button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
};

export default AdminSettings;


