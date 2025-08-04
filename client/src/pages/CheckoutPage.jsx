import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

function CheckoutPage() {
    const { cartItems, clearCart } = useCart();
    const { isAuthenticated, user } = useAuth();
    const navigate = useNavigate();

    const [address, setAddress] = useState('');
    const [city, setCity] = useState('');
    const [postalCode, setPostalCode] = useState('');
    const [country, setCountry] = useState('');

    const shippingPrice = 5;
    const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const totalPrice = itemsPrice + shippingPrice;

    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }

        // Create an order object
        const order = {
            orderItems: cartItems.map(item => ({
                name: item.name,
                quantity: item.quantity,
                image: item.image,
                price: item.price,
                product: item._id
            })),
            shippingAddress: { address, city, postalCode, country },
            paymentMethod: 'Razorpay', // Or another payment method
            itemsPrice,
            shippingPrice,
            totalPrice,
        };

        try {
            const token = localStorage.getItem('token');
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
            };

            const { data } = await axios.post(`${import.meta.env.VITE_API_URL}/api/orders`, order, config);

            // In a real app, you would integrate a payment gateway here
            // For now, we'll assume a successful payment and clear the cart
            alert(`Order placed successfully! Order ID: ${data._id}`);
            clearCart();
            navigate('/');
        } catch (error) {
            console.error('Failed to place order:', error.response?.data?.message || error.message);
            alert('Failed to place order. Please try again.');
        }
    };

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
            <h1 className="text-3xl font-bold mb-6">Checkout</h1>
            <form onSubmit={handlePlaceOrder}>
                {/* Shipping Information */}
                <h2 className="text-2xl font-semibold mb-4">Shipping Information</h2>
                <div className="space-y-4 mb-8">
                    <div>
                        <label className="block text-gray-700">Address</label>
                        <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} required className="w-full px-3 py-2 border rounded" />
                    </div>
                    <div>
                        <label className="block text-gray-700">City</label>
                        <input type="text" value={city} onChange={(e) => setCity(e.target.value)} required className="w-full px-3 py-2 border rounded" />
                    </div>
                    <div className="flex gap-4">
                        <div className="w-1/2">
                            <label className="block text-gray-700">Postal Code</label>
                            <input type="text" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} required className="w-full px-3 py-2 border rounded" />
                        </div>
                        <div className="w-1/2">
                            <label className="block text-gray-700">Country</label>
                            <input type="text" value={country} onChange={(e) => setCountry(e.target.value)} required className="w-full px-3 py-2 border rounded" />
                        </div>
                    </div>
                </div>

                {/* Order Summary */}
                <h2 className="text-2xl font-semibold mb-4">Order Summary</h2>
                <div className="bg-gray-100 p-4 rounded-lg mb-8">
                    <ul className="space-y-2">
                        {cartItems.map(item => (
                            <li key={item._id} className="flex justify-between">
                                <span>{item.name} x {item.quantity}</span>
                                <span>${(item.price * item.quantity).toFixed(2)}</span>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-4 pt-4 border-t border-gray-300">
                        <div className="flex justify-between font-medium">
                            <span>Items:</span>
                            <span>${itemsPrice.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between font-medium">
                            <span>Shipping:</span>
                            <span>${shippingPrice.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between font-bold text-xl mt-2">
                            <span>Total:</span>
                            <span>${totalPrice.toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                <button type="submit" className="w-full bg-blue-500 text-white py-3 rounded-lg text-lg hover:bg-blue-600">
                    Place Order
                </button>
            </form>
        </div>
    );
}

export default CheckoutPage;