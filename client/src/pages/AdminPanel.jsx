import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

function AdminPanel() {
    const { user } = useAuth();
    const [unverifiedArtisans, setUnverifiedArtisans] = useState([]);
    const [unapprovedProducts, setUnapprovedProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAdminData = async () => {
            if (!user || !user.isAdmin) {
                setLoading(false);
                return;
            }
            try {
                const token = localStorage.getItem('token');
                const config = { headers: { Authorization: `Bearer ${token}` } };

                const { data: artisans } = await axios.get(`${import.meta.env.VITE_API_URL}/api/admin/artisans/unverified`, config);
                setUnverifiedArtisans(artisans);

                const { data: products } = await axios.get(`${import.meta.env.VITE_API_URL}/api/admin/products/unapproved`, config);
                setUnapprovedProducts(products);
            } catch (error) {
                console.error("Failed to fetch admin data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchAdminData();
    }, [user]);

    const handleVerifyArtisan = async (id) => {
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };
            await axios.put(`${import.meta.env.VITE_API_URL}/api/admin/artisans/${id}/verify`, {}, config);
            setUnverifiedArtisans(prev => prev.filter(artisan => artisan._id !== id));
            alert('Artisan verified successfully!');
        } catch (error) {
            alert('Failed to verify artisan.');
        }
    };

    const handleApproveProduct = async (id) => {
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };
            await axios.put(`${import.meta.env.VITE_API_URL}/api/admin/products/${id}/approve`, {}, config);
            setUnapprovedProducts(prev => prev.filter(product => product._id !== id));
            alert('Product approved successfully!');
        } catch (error) {
            alert('Failed to approve product.');
        }
    };

    if (loading) {
        return <div>Loading admin panel...</div>;
    }

    if (!user || !user.isAdmin) {
        return <div>You do not have permission to view this page.</div>;
    }

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">Admin Panel</h1>

            {/* Unverified Artisans Section */}
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold mb-4">Unverified Artisans ({unverifiedArtisans.length})</h2>
                {unverifiedArtisans.length === 0 ? (
                    <p className="text-gray-500">No new artisans to verify.</p>
                ) : (
                    <ul className="space-y-4">
                        {unverifiedArtisans.map(artisan => (
                            <li key={artisan._id} className="flex justify-between items-center bg-gray-50 p-4 rounded-lg">
                                <div>
                                    <h3 className="font-semibold text-lg">{artisan.storeName}</h3>
                                    <p className="text-gray-600">{artisan.user?.name} ({artisan.user?.email})</p>
                                </div>
                                <button
                                    onClick={() => handleVerifyArtisan(artisan._id)}
                                    className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
                                >
                                    Verify
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {/* Unapproved Products Section */}
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold mb-4">Unapproved Products ({unapprovedProducts.length})</h2>
                {unapprovedProducts.length === 0 ? (
                    <p className="text-gray-500">No new products to approve.</p>
                ) : (
                    <ul className="space-y-4">
                        {unapprovedProducts.map(product => (
                            <li key={product._id} className="flex justify-between items-center bg-gray-50 p-4 rounded-lg">
                                <div>
                                    <h3 className="font-semibold text-lg">{product.name}</h3>
                                    <p className="text-gray-600">By {product.artisan?.storeName}</p>
                                </div>
                                <button
                                    onClick={() => handleApproveProduct(product._id)}
                                    className="bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600"
                                >
                                    Approve
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}

export default AdminPanel;