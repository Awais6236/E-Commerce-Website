import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';
import User from './models/User.js';

import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

const products = [
    {
        name: "Premium Silicone Phone Case",
        description: "Ultra-slim silicone case with soft-touch finish. Provides excellent grip and protection against drops and scratches. Compatible with wireless charging.",
        price: 599,
        originalPrice: 999,
        category: "cases",
        brand: "TechArmor",
        image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600",
        images: [
            "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600",
            "https://images.unsplash.com/photo-1603313011101-31c7365f5081?w=600",
            "https://images.unsplash.com/photo-1581993190104-585c50c6094c?w=600",
            "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=600"
        ],
        stock: 50,
        rating: 4.5,
        numReviews: 128,
        featured: true,
        bestseller: true,
        specifications: {
            "Material": "Premium Silicone",
            "Compatibility": "iPhone 14/15 Series",
            "Color": "Midnight Black",
            "Features": "Wireless Charging Compatible"
        }
    },
    {
        name: "Fast Wireless Charger 15W",
        description: "Qi-certified wireless charging pad with 15W fast charging support. LED indicator, over-temperature protection, and foreign object detection.",
        price: 1299,
        originalPrice: 1999,
        category: "chargers",
        brand: "PowerMax",
        image: "https://images.unsplash.com/photo-1615526675159-e248c3021d3f?w=600",
        images: [
            "https://images.unsplash.com/photo-1615526675159-e248c3021d3f?w=600",
            "https://images.unsplash.com/photo-1606225457115-9b0de873c5db?w=600",
            "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600"
        ],
        stock: 75,
        rating: 4.7,
        numReviews: 256,
        featured: true,
        bestseller: true,
        specifications: {
            "Power Output": "15W Max",
            "Compatibility": "All Qi-enabled devices",
            "Cable Length": "1.2m",
            "Safety": "Over-heat & Over-charge Protection"
        }
    },
    {
        name: "Noise Cancelling Wireless Earbuds",
        description: "Premium TWS earbuds with active noise cancellation, 30-hour battery life, and crystal-clear audio. IPX7 water resistance.",
        price: 2999,
        originalPrice: 4999,
        category: "headphones",
        brand: "SoundPro",
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600",
        images: [
            "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600",
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
            "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600",
            "https://images.unsplash.com/photo-1572536132354-9445f1359f13?w=600"
        ],
        stock: 40,
        rating: 4.8,
        numReviews: 342,
        featured: true,
        bestseller: true,
        specifications: {
            "Battery Life": "30 hours with case",
            "Bluetooth": "5.3",
            "Water Resistance": "IPX7",
            "Features": "Active Noise Cancellation, Touch Controls"
        }
    },
    {
        name: "Tempered Glass Screen Protector",
        description: "9H hardness tempered glass with oleophobic coating. Ultra-clear, bubble-free installation. Edge-to-edge protection.",
        price: 299,
        originalPrice: 599,
        category: "screen-protectors",
        brand: "ShieldMax",
        image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600",
        images: [
            "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600",
            "https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=600",
            "https://images.unsplash.com/photo-1610433562474-d021c7cb7ef1?w=600"
        ],
        stock: 200,
        rating: 4.3,
        numReviews: 567,
        featured: false,
        bestseller: true,
        specifications: {
            "Hardness": "9H",
            "Thickness": "0.33mm",
            "Transparency": "99.9%",
            "Features": "Anti-fingerprint, Shatter-proof"
        }
    },
    {
        name: "USB-C to Lightning Cable 2m",
        description: "MFi certified fast charging cable with reinforced connectors. Supports 20W fast charging and data transfer speeds up to 480Mbps.",
        price: 799,
        originalPrice: 1299,
        category: "cables",
        brand: "ConnectPro",
        image: "https://images.unsplash.com/photo-1585232351009-aa87416fca90?w=600",
        images: [
            "https://images.unsplash.com/photo-1585232351009-aa87416fca90?w=600",
            "https://images.unsplash.com/photo-1620912189865-0bcd80054ccb?w=600",
            "https://images.unsplash.com/photo-1620912189855-55447954b9d0?w=600"
        ],
        stock: 150,
        rating: 4.6,
        numReviews: 189,
        featured: false,
        bestseller: false,
        specifications: {
            "Length": "2 meters",
            "Certification": "MFi Certified",
            "Power": "Supports 20W Fast Charging",
            "Data Transfer": "480Mbps"
        }
    },
    {
        name: "20000mAh Power Bank",
        description: "High-capacity portable charger with dual USB ports and USB-C PD 18W fast charging. LED display shows remaining battery.",
        price: 1999,
        originalPrice: 2999,
        category: "power-banks",
        brand: "PowerMax",
        image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600",
        images: [
            "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600",
            "https://images.unsplash.com/photo-1609091839446-4ad224c65757?w=600",
            "https://images.unsplash.com/photo-1609091839402-dd3f090d859a?w=600"
        ],
        stock: 60,
        rating: 4.7,
        numReviews: 423,
        featured: true,
        bestseller: false,
        specifications: {
            "Capacity": "20000mAh",
            "Ports": "2x USB-A, 1x USB-C",
            "Fast Charging": "PD 18W",
            "Display": "LED Battery Indicator"
        }
    },
    {
        name: "Magnetic Car Phone Holder",
        description: "360° rotating magnetic phone mount for car dashboard. Strong magnetic grip, one-hand operation. Universal compatibility.",
        price: 499,
        originalPrice: 899,
        category: "holders",
        brand: "AutoGrip",
        image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600",
        images: [
            "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600",
            "https://images.unsplash.com/photo-1606225881075-8149e355c325?w=600",
            "https://images.unsplash.com/photo-1601784551446-20c9e07cdbea?w=600"
        ],
        stock: 85,
        rating: 4.4,
        numReviews: 234,
        featured: false,
        bestseller: false,
        specifications: {
            "Type": "Magnetic Mount",
            "Rotation": "360 degrees",
            "Installation": "Dashboard/Windshield",
            "Compatibility": "Universal"
        }
    },
    {
        name: "Clear Transparent Phone Case",
        description: "Crystal clear case with military-grade drop protection. Anti-yellowing material maintains clarity. Raised edges for screen protection.",
        price: 699,
        originalPrice: 1199,
        category: "cases",
        brand: "ClearView",
        image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=600",
        images: [
            "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=600",
            "https://images.unsplash.com/photo-1603313011101-31c7365f5081?w=600",
            "https://images.unsplash.com/photo-1581993190104-585c50c6094c?w=600"
        ],
        stock: 90,
        rating: 4.5,
        numReviews: 312,
        featured: false,
        bestseller: true,
        specifications: {
            "Material": "TPU + PC",
            "Drop Protection": "Military-grade (MIL-STD-810G)",
            "Features": "Anti-yellowing, Raised bezels",
            "Transparency": "Crystal clear"
        }
    },
    {
        name: "65W GaN Fast Charger",
        description: "Compact GaN technology charger with 3 ports (2x USB-C, 1x USB-A). Intelligent power distribution, universal compatibility.",
        price: 1899,
        originalPrice: 2999,
        category: "chargers",
        brand: "PowerMax",
        image: "https://images.unsplash.com/photo-1615526675159-e248c3021d3f?w=500",
        images: [
            "https://images.unsplash.com/photo-1615526675159-e248c3021d3f?w=500",
            "https://images.unsplash.com/photo-1662441014197-3932e6047712?w=500",
            "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=500"
        ],
        stock: 45,
        rating: 4.9,
        numReviews: 178,
        featured: true,
        bestseller: false,
        specifications: {
            "Power Output": "65W Total",
            "Ports": "2x USB-C PD, 1x USB-A",
            "Technology": "GaN (Gallium Nitride)",
            "Safety": "Over-voltage, Over-current Protection"
        }
    },
    {
        name: "Sport Wireless Earphones",
        description: "IPX8 waterproof sports earphones with ear hooks. 12-hour playtime, deep bass, and secure fit for running and workouts.",
        price: 1499,
        originalPrice: 2499,
        category: "headphones",
        brand: "FitSound",
        image: "https://images.unsplash.com/photo-1572536132354-9445f1359f13?w=600",
        images: [
            "https://images.unsplash.com/photo-1572536132354-9445f1359f13?w=600",
            "https://images.unsplash.com/photo-1610492317734-78d10373724c?w=600",
            "https://images.unsplash.com/photo-1620912189865-0bcd80054ccb?w=600"
        ],
        stock: 55,
        rating: 4.6,
        numReviews: 267,
        featured: false,
        bestseller: false,
        specifications: {
            "Water Resistance": "IPX8",
            "Battery Life": "12 hours",
            "Design": "Ear hooks for secure fit",
            "Audio": "Enhanced bass, Clear vocals"
        }
    },
    {
        name: "Privacy Screen Protector",
        description: "Anti-spy tempered glass with 28° privacy filter. Protects your screen from prying eyes. 9H hardness and anti-glare coating.",
        price: 599,
        originalPrice: 999,
        category: "screen-protectors",
        brand: "PrivacyGuard",
        image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600",
        images: [
            "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600",
            "https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=600",
            "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600"
        ],
        stock: 70,
        rating: 4.4,
        numReviews: 145,
        featured: false,
        bestseller: false,
        specifications: {
            "Privacy Angle": "28 degrees",
            "Hardness": "9H",
            "Features": "Anti-glare, Anti-spy",
            "Installation": "Bubble-free adhesive"
        }
    },
    {
        name: "Braided USB-C Cable 3-Pack",
        description: "Durable nylon-braided cables in 3 lengths (1m, 1.5m, 2m). 60W fast charging support, tested for 10,000+ bends.",
        price: 999,
        originalPrice: 1799,
        category: "cables",
        brand: "DuraCable",
        image: "https://images.unsplash.com/photo-1588508065123-287b28e013da?w=600",
        images: [
            "https://images.unsplash.com/photo-1588508065123-287b28e013da?w=600",
            "https://images.unsplash.com/photo-1620912189865-0bcd80054ccb?w=600",
            "https://images.unsplash.com/photo-1620912189855-55447954b9d0?w=600"
        ],
        stock: 120,
        rating: 4.7,
        numReviews: 389,
        featured: false,
        bestseller: true,
        specifications: {
            "Pack": "3 cables (1m, 1.5m, 2m)",
            "Material": "Nylon braided",
            "Power": "60W Fast Charging",
            "Durability": "10,000+ bend lifespan"
        }
    }
];

const users = [
    {
        name: "Admin User",
        email: "admin@mobileshop.com",
        password: "admin123",
        isAdmin: true,
        role: "admin"
    },
    {
        name: "John Doe",
        email: "john@example.com",
        password: "password123",
        isAdmin: false,
        role: "user"
    }
];

const seedDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/mobile-shop');
        console.log('✅ MongoDB Connected');

        // Clear existing data
        await Product.deleteMany();
        await User.deleteMany();
        console.log('🗑️  Cleared existing data');

        // Insert users
        for (const user of users) {
            await User.create(user);
        }
        console.log('👥 Users created');

        // Insert products
        await Product.insertMany(products);
        console.log('📦 Products created');

        console.log('✅ Database seeded successfully!');
        console.log('\n📧 Admin credentials:');
        console.log('   Email: admin@mobileshop.com');
        console.log('   Password: admin123');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
