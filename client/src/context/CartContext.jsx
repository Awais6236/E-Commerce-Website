import { createContext, useContext, useState, useEffect, useRef } from 'react';
import api from '../utils/api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within CartProvider');
    }
    return context;
};

export const CartProvider = ({ children }) => {
    const { user } = useAuth();
    const [cart, setCart] = useState(() => {
        // Load cart from localStorage during initialization
        const storedCart = localStorage.getItem('cart');
        return storedCart ? JSON.parse(storedCart) : [];
    });
    const isFirstMount = useRef(true);
    const [isSynced, setIsSynced] = useState(false);

    // Sync from Server on Login/Logout
    useEffect(() => {
        let isCancelled = false;
        const fetchServerCart = async () => {
            if (user) {
                try {
                    const response = await api.get('/users/cart');
                    if (!isCancelled && response.data.success) {
                        // Even if empty, sync to clear local if server is empty
                        const serverCart = response.data.cart.map(item => ({
                            ...item.product,
                            quantity: item.quantity
                        }));
                        setCart(serverCart);
                    }
                    if (!isCancelled) setIsSynced(true);
                } catch (error) {
                    if (!isCancelled) {
                        console.error('Failed to fetch server cart');
                        setIsSynced(true);
                    }
                }
            } else {
                // When user logs out, clear the local react state
                setCart([]);
                setIsSynced(false); // Reset sync flag for next user
            }
        };

        fetchServerCart();
        return () => { isCancelled = true; };
    }, [user]);

    // Push to Server on Change (Debounced)
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));

        const syncWithServer = async () => {
            if (user && isSynced) {
                try {
                    await api.post('/users/cart', { cart });
                } catch (error) {
                    console.error('Failed to sync cart with server');
                }
            }
        };

        if (isFirstMount.current) {
            isFirstMount.current = false;
            return;
        }

        const timeoutId = setTimeout(() => {
            syncWithServer();
        }, 1000); // 1 second debounce

        return () => clearTimeout(timeoutId);
    }, [cart, user, isSynced]);

    const addToCart = (product, quantity = 1) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item._id === product._id);

            if (existingItem) {
                return prevCart.map(item =>
                    item._id === product._id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }

            return [...prevCart, { ...product, quantity }];
        });
    };

    const removeFromCart = (productId) => {
        setCart(prevCart => prevCart.filter(item => item._id !== productId));
    };

    const updateQuantity = (productId, quantity) => {
        if (quantity <= 0) {
            removeFromCart(productId);
            return;
        }

        setCart(prevCart =>
            prevCart.map(item =>
                item._id === productId ? { ...item, quantity } : item
            )
        );
    };

    const clearCart = () => {
        setCart([]);
    };

    const getCartTotal = () => {
        return cart.reduce((total, item) => total + item.price * item.quantity, 0);
    };

    const getCartCount = () => {
        return cart.reduce((count, item) => count + item.quantity, 0);
    };

    const value = {
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartCount
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};


