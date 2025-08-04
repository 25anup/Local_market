import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function ArtisanDashboard() {
    const { user, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    // State for fetching and displaying products
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // State for the "Add Product" form
    const [productForm, setProductForm] = useState({
        name: '',
        description: '',
        image: '', // Simplified as URL for this example
        category: '',
        price: '',
        countInStock: '',
    });

    // State for the "Register as Artisan" form
    const [artisanForm, setArtisanForm] = useState({
        storeName: '',
        bio: '',
    });
    const [isArtisanRegistered, setIsArtisanRegistered] = useState(false);

    // Helper function to get config with JWT token
    const getConfig = () => {
        const token = localStorage.getItem('token');
        return {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
        };
    };

    useEffect(() => {
        const fetchArtisanData = async () => {
            if (!isAuthenticated || !user?.isArtisan) {
                setLoading(false);
                setError("You are not authorized to view this page.");
                return;
            }
            try {
                const config = getConfig();

                // 1. Check if the user has an artisan profile
                const { data: artisans } = await axios.get(`${import.meta.env.VITE_API_URL}/api/artisans`, config);
                const userArtisan = artisans.find(a => a.user?._id === user._id);

                if (userArtisan) {
                    setIsArtisanRegistered(true);
                    // 2. If yes, fetch all of their products
                    const { data: artisanProducts } = await axios.get(`${import.meta.env.VITE_API_URL}/api/artisans/products`, config);
                    setProducts(artisanProducts);
                } else {
                    setIsArtisanRegistered(false);
                }
            } catch (err) {
                console.error("Failed to fetch artisan data:", err);
                setError(err.response?.data?.message || "Failed to load dashboard data.");
            } finally {
                setLoading(false);
            }
        };
        fetchArtisanData();
    }, [user, isAuthenticated]);

    // Handle registration form submission
    const handleRegisterArtisan = async (e) => {
        e.preventDefault();
        try {
            const config = getConfig();
            await axios.post(`${import.meta.env.VITE_API_URL}/api/artisans/register`, artisanForm, config);
            setIsArtisanRegistered(true);
            alert('Artisan profile created! Awaiting admin verification.');
        } catch (err) {
            console.error("Failed to register artisan:", err);
            alert(err.response?.data?.message || 'Failed to register artisan.');
        }
    };

    // Handle product creation form submission
    const handleCreateProduct = async (e) => {
        e.preventDefault();
        try {
            const config = getConfig();
            const newProduct = {
                ...productForm,
                price: Number(productForm.price),
                countInStock: Number(productForm.countInStock)
            };

            const { data } = await axios.post(`${import.meta.env.VITE_API_URL}/api/products`, newProduct, config);

            alert('Product submitted for review!');
            setProducts(prev => [...prev, data]);
            // Reset the form
            setProductForm({ name: '', description: '', image: '', category: '', price: '', countInStock: '' });

        } catch (err) {
            console.error("Failed to create product:", err);
            alert(err.response?.data?.message || 'Product creation failed.');
        }
    };

    // Handle product deletion
    const handleDeleteProduct = async (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                const config = getConfig();
                // Assuming you have a DELETE /api/products/:id route
                await axios.delete(`${import.meta.env.VITE_API_URL}/api/products/${id}`, config);
                setProducts(prev => prev.filter(p => p._id !== id));
                alert('Product deleted successfully!');
            } catch (err) {
                console.error("Failed to delete product:", err);
                alert(err.response?.data?.message || 'Product deletion failed.');
            }
        }
    };

    if (loading) {
        return <div className="text-center p-8">Loading dashboard...</div>;
    }

    if (error) {
        return <div className="text-red-600 p-4">{error}</div>;
    }

    // Render the registration form if the user is not a full artisan yet
    if (!isArtisanRegistered) {
        return (
            <div className="max-w-xl mx-auto bg-white p-8 rounded-lg shadow-md">
                <h2 className="text-3xl font-bold mb-4 text-center">Register as an Artisan</h2>
                <p className="text-gray-600 mb-6 text-center">
                    Complete your profile to start selling your products.
                </p>
                <form onSubmit={handleRegisterArtisan}>
                    <div className="mb-4">
                        <label className="block text-gray-700 font-semibold mb-2">Store Name</label>
                        <input
                            type="text"
                            value={artisanForm.storeName}
                            onChange={(e) => setArtisanForm({ ...artisanForm, storeName: e.target.value })}
                            required
                            className="w-full px-4 py-2 border rounded-lg"
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-700 font-semibold mb-2">Bio</label>
                        <textarea
                            value={artisanForm.bio}
                            onChange={(e) => setArtisanForm({ ...artisanForm, bio: e.target.value })}
                            className="w-full px-4 py-2 border rounded-lg"
                            rows="4"
                        ></textarea>
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-green-500 text-white font-bold py-3 rounded-lg hover:bg-green-600 transition-colors"
                    >
                        Submit for Verification
                    </button>
                </form>
            </div>
        );
    }

    // Render the full dashboard if the artisan profile exists
    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-6">Artisan Dashboard</h1>
            <p className="mb-8 text-gray-600">Welcome, {user?.name}! Here you can manage your products and see their approval status.</p>

            {/* Add New Product Section */}
            <div className="bg-white p-6 rounded-lg shadow-md mb-8">
                <h2 className="text-2xl font-bold mb-4">Add a New Product</h2>
                <form onSubmit={handleCreateProduct}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2">Product Name</label>
                            <input type="text" value={productForm.name} onChange={(e) => setProductForm({ ...productForm, name: e.target.value })} required className="w-full px-4 py-2 border rounded-lg" />
                        </div>
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2">Category</label>
                            <input type="text" value={productForm.category} onChange={(e) => setProductForm({ ...productForm, category: e.target.value })} required className="w-full px-4 py-2 border rounded-lg" />
                        </div>
                        <div className="col-span-1 md:col-span-2">
                            <label className="block text-gray-700 font-semibold mb-2">Description</label>
                            <textarea value={productForm.description} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })} required className="w-full px-4 py-2 border rounded-lg"></textarea>
                        </div>
                        <div className="col-span-1 md:col-span-2">
                            <label className="block text-gray-700 font-semibold mb-2">Image URL</label>
                            <input type="text" value={productForm.image} onChange={(e) => setProductForm({ ...productForm, image: e.target.value })} required className="w-full px-4 py-2 border rounded-lg" />
                        </div>
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2">Price ($)</label>
                            <input type="number" value={productForm.price} onChange={(e) => setProductForm({ ...productForm, price: e.target.value })} required className="w-full px-4 py-2 border rounded-lg" />
                        </div>
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2">Count in Stock</label>
                            <input type="number" value={productForm.countInStock} onChange={(e) => setProductForm({ ...productForm, countInStock: e.target.value })} required className="w-full px-4 py-2 border rounded-lg" />
                        </div>
                    </div>
                    <button type="submit" className="mt-6 w-full bg-blue-500 text-white font-bold py-3 rounded-lg hover:bg-blue-600 transition-colors">
                        Add Product
                    </button>
                </form>
            </div>

            {/* Your Products Section */}
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold mb-4">Your Products ({products.length})</h2>
                {products.length === 0 ? (
                    <p className="text-gray-500">You have not added any products yet.</p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {products.map(product => (
                            <div key={product._id} className="bg-white p-4 rounded-lg shadow-md border">
                                <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded mb-4" />
                                <h3 className="font-semibold text-lg">{product.name}</h3>
                                <p className="text-gray-600">${product.price.toFixed(2)}</p>
                                <div className="flex justify-between items-center mt-4">
                                    <p className={`text-sm font-medium ${product.isApproved ? 'text-green-600' : 'text-yellow-600'}`}>
                                        Status: {product.isApproved ? 'Approved' : 'Pending Approval'}
                                    </p>
                                    <button
                                        onClick={() => handleDeleteProduct(product._id)}
                                        className="text-red-500 hover:text-red-700 text-sm font-medium"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default ArtisanDashboard;