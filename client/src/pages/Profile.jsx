import { useState, useEffect, useRef } from 'react';
import { FiUser, FiMail, FiPhone, FiMapPin, FiEdit2, FiSave, FiX, FiCamera, FiLock } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const Profile = () => {
    const { user, login } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [uploading, setUploading] = useState(false);
    const fileInputRef = useRef(null);
    const [stats, setStats] = useState({ orderCount: 0, totalSpent: 0 });
    const [profileData, setProfileData] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        avatar: '',
        address: {
            street: '',
            city: '',
            state: '',
            zipCode: '',
            country: ''
        }
    });

    useEffect(() => {
        fetchProfile();
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const response = await api.get('/users/profile/stats');
            if (response.data.success) {
                setStats(response.data.stats);
            }
        } catch (error) {
            console.error('Failed to load stats', error);
        }
    };

    const fetchProfile = async () => {
        try {
            const response = await api.get('/users/profile');
            if (response.data.success) {
                const userData = response.data.user;
                setProfileData(userData);
                setFormData({
                    name: userData.name || '',
                    email: userData.email || '',
                    phone: userData.phone || '',
                    avatar: userData.avatar || '',
                    password: '',
                    address: {
                        street: userData.address?.street || '',
                        city: userData.address?.city || '',
                        state: userData.address?.state || '',
                        zipCode: userData.address?.zipCode || '',
                        country: userData.address?.country || ''
                    }
                });
            }
        } catch (error) {
            toast.error('Failed to load profile');
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        if (name.includes('.')) {
            const [parent, child] = name.split('.');
            setFormData(prev => ({
                ...prev,
                [parent]: {
                    ...prev[parent],
                    [child]: value
                }
            }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await api.put('/users/profile', formData);
            if (response.data.success) {
                login({ ...user, user: response.data.user });
                setProfileData(response.data.user);
                setFormData(prev => ({ ...prev, password: '' })); // Clear password field
                toast.success('Profile updated successfully!');
                setIsEditing(false);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to update profile');
        } finally {
            setLoading(false);
        }
    };

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formDataUpload = new FormData();
        formDataUpload.append('image', file);

        setUploading(true);
        try {
            const config = {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            };
            const response = await api.post('/upload', formDataUpload, config);
            if (response.data.success) {
                setFormData(prev => ({ ...prev, avatar: response.data.image }));
                toast.success('Image uploaded successfully!');
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to upload image');
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="profile-page">
            <div className="container">
                <div className="profile-header">
                    <div className="profile-info-main">
                        <div className="relative">
                            <div className="profile-avatar overflow-hidden">
                                {formData.avatar ? (
                                    <img src={formData.avatar} alt={formData.name} className="w-full h-full object-cover" />
                                ) : (
                                    formData.name.charAt(0).toUpperCase()
                                )}
                            </div>

                            {isEditing && (
                                <button
                                    type="button"
                                    className="absolute bottom-0 left-0 w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-blue-500/50 hover:scale-110 active:scale-95 transition-all duration-300 border-4 border-white dark:border-gray-800"
                                    onClick={() => fileInputRef.current.click()}
                                    title="Upload Profile Picture"
                                >
                                    {uploading ? (
                                        <div className="spinner-sm border-white"></div>
                                    ) : (
                                        <FiCamera />
                                    )}
                                </button>
                            )}
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleImageUpload}
                                className="hidden"
                                accept="image/*"
                            />
                        </div>
                        <div>
                            <h1 className="profile-name">{formData.name}</h1>
                            <p className="profile-role">{user?.user?.isAdmin ? 'Administrator' : 'Valued Customer'}</p>
                        </div>
                    </div>
                    {!isEditing && (
                        <button onClick={() => setIsEditing(true)} className="btn btn-outline">
                            <FiEdit2 /> Edit Profile
                        </button>
                    )}
                </div>

                <div className="profile-grid">
                    <div className="profile-card profile-details">
                        <h2 className="card-title">Personal Information</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label className="form-label">Full Name</label>
                                    <div className="input-wrapper">
                                        <FiUser />
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            disabled={!isEditing}
                                            className="form-input"
                                            placeholder="Enter your full name"
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Email Address</label>
                                    <div className="input-wrapper">
                                        <FiMail />
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            disabled={!isEditing}
                                            className="form-input"
                                            placeholder="example@email.com"
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Phone Number</label>
                                    <div className="input-wrapper">
                                        <FiPhone />
                                        <input
                                            type="text"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                            disabled={!isEditing}
                                            className="form-input"
                                            placeholder="+92 300 1234567"
                                        />
                                    </div>
                                </div>
                                {isEditing && (
                                    <div className="form-group">
                                        <label className="form-label">New Password (leave blank to keep current)</label>
                                        <div className="input-wrapper">
                                            <FiLock />
                                            <input
                                                type="password"
                                                name="password"
                                                value={formData.password}
                                                onChange={handleInputChange}
                                                className="form-input"
                                                placeholder="••••••••"
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>

                            <h2 className="card-title mt-8">Shipping Address</h2>
                            <div className="form-grid">
                                <div className="form-group col-span-2">
                                    <label className="form-label">Street Address</label>
                                    <div className="input-wrapper">
                                        <FiMapPin />
                                        <input
                                            type="text"
                                            name="address.street"
                                            value={formData.address.street}
                                            onChange={handleInputChange}
                                            disabled={!isEditing}
                                            className="form-input"
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">City</label>
                                    <input
                                        type="text"
                                        name="address.city"
                                        value={formData.address.city}
                                        onChange={handleInputChange}
                                        disabled={!isEditing}
                                        className="form-input"
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">State</label>
                                    <input
                                        type="text"
                                        name="address.state"
                                        value={formData.address.state}
                                        onChange={handleInputChange}
                                        disabled={!isEditing}
                                        className="form-input"
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Zip Code</label>
                                    <input
                                        type="text"
                                        name="address.zipCode"
                                        value={formData.address.zipCode}
                                        onChange={handleInputChange}
                                        disabled={!isEditing}
                                        className="form-input"
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Country</label>
                                    <input
                                        type="text"
                                        name="address.country"
                                        value={formData.address.country}
                                        onChange={handleInputChange}
                                        disabled={!isEditing}
                                        className="form-input"
                                    />
                                </div>
                            </div>

                            {isEditing && (
                                <div className="profile-actions">
                                    <button
                                        type="button"
                                        onClick={() => setIsEditing(false)}
                                        className="btn btn-secondary"
                                        disabled={loading}
                                    >
                                        <FiX /> Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                        disabled={loading}
                                    >
                                        {loading ? <div className="spinner-sm"></div> : <><FiSave /> Save Changes</>}
                                    </button>
                                </div>
                            )}
                        </form>
                    </div>

                    <div className="profile-card profile-stats">
                        <h2 className="card-title">Account Activity</h2>
                        <div className="stats-list">
                            <div className="stat-item">
                                <span className="stat-label">Member Since</span>
                                <span className="stat-value">
                                    {profileData?.createdAt ? new Date(profileData.createdAt).toLocaleDateString('en-US', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric'
                                    }) : 'Loading...'}
                                </span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-label">Account Status</span>
                                <span className="stat-value text-green-500">
                                    {profileData?.isBlocked ? 'Suspended' : 'Active'}
                                </span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-label">Total Orders</span>
                                <span className="stat-value">{stats.orderCount}</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-label">Total Spent</span>
                                <span className="stat-value">${stats.totalSpent}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;


