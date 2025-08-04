import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

function Header() {
    const { isAuthenticated, user, logout } = useAuth();
    const { cartItems } = useCart();

    return (
        <header className="bg-gray-800 text-white p-4">
            <nav className="container mx-auto flex justify-between items-center">
                <Link to="/" className="text-xl font-bold">Desi Etsy</Link>
                <div className="flex space-x-4 items-center">
                    <Link to="/" className="hover:text-gray-300">Home</Link>
                    <Link to="/cart" className="hover:text-gray-300 relative">
                        Cart
                        {cartItems.length > 0 && (
                            <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 bg-red-600 rounded-full transform translate-x-1/2 -translate-y-1/2">
                                {cartItems.length}
                            </span>
                        )}
                    </Link>

                    {isAuthenticated ? (
                        <>
                            {user?.isAdmin && <Link to="/admin/panel" className="hover:text-gray-300">Admin</Link>}
                            {user?.isArtisan && <Link to="/artisan/dashboard" className="hover:text-gray-300">Artisan</Link>}
                            <button onClick={logout} className="bg-red-500 hover:bg-red-600 text-white py-1 px-3 rounded">
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="hover:text-gray-300">Login</Link>
                            <Link to="/register" className="hover:text-gray-300">Register</Link>
                        </>
                    )}
                </div>
            </nav>
        </header>
    );
}

export default Header;