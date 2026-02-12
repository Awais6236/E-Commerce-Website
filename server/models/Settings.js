import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema({
    siteName: {
        type: String,
        default: 'MobileShop'
    },
    siteLogo: {
        type: String,
        default: ''
    },
    contactEmail: {
        type: String,
        default: 'support@mobileshop.com'
    },
    contactPhone: {
        type: String,
        default: '+1 234 567 890'
    },
    currency: {
        type: String,
        default: 'INR'
    },
    currencySymbol: {
        type: String,
        default: '₹'
    },
    taxRate: {
        type: Number,
        default: 0
    },
    shippingFee: {
        type: Number,
        default: 0
    },
    freeShippingThreshold: {
        type: Number,
        default: 0
    },
    maintenanceMode: {
        type: Boolean,
        default: false
    },
    socialLinks: {
        facebook: String,
        twitter: String,
        instagram: String,
        youtube: String
    }
}, {
    timestamps: true
});

const Settings = mongoose.model('Settings', settingsSchema);

export default Settings;
