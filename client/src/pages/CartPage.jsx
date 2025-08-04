import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function CartPage() {
    const { cartItems, removeFromCart, updateQuantity } = useCart();

    const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>
            {cartItems.length === 0 ? (
                <p className="text-gray-500">Your cart is empty. <Link to="/" className="text-blue-500 hover:underline">Start shopping</Link>.</p>
            ) : (
                <div className="bg-white rounded-lg shadow-md p-6">
                    {cartItems.map((item) => (
                        <div key={item._id} className="flex items-center justify-between py-4 border-b">
                            <div className="flex items-center gap-4">
                                <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                                <div>
                                    <h2 className="text-lg font-semibold">{item.name}</h2>
                                    <p className="text-gray-600">${item.price.toFixed(2)}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <input
                                    type="number"
                                    min="1"
                                    value={item.quantity}
                                    onChange={(e) => updateQuantity(item._id, Number(e.target.value))}
                                    className="w-16 text-center border rounded"
                                />
                                <button
                                    onClick={() => removeFromCart(item._id)}
                                    className="text-red-500 hover:text-red-700"
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                    <div className="flex justify-between items-center mt-6 pt-6 border-t font-bold text-xl">
                        <span>Total:</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                    <Link
                        to="/checkout"
                        className="block w-full text-center mt-6 bg-green-500 text-white py-3 rounded-lg text-lg hover:bg-green-600"
                    >
                        Proceed to Checkout
                    </Link>
                </div>
            )}
        </div>
    );
}

export default CartPage;