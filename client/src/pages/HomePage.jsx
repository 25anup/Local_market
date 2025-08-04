import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import SidebarFilter from '../components/SidebarFilter';

function HomePage() {
    // Initialize products state as an empty array
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/api/products`);

                // Ensure that the received data is an array before setting the state
                if (Array.isArray(data)) {
                    setProducts(data);
                } else {
                    // Log an error if the API response is not an array
                    console.error('API response is not an array:', data);
                    setProducts([]); // Set to an empty array to prevent the error
                }

            } catch (err) {
                console.error('Error fetching products:', err);
                setError('Failed to load products. Please try again later.');

            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    if (loading) {
        return <div>Loading products...</div>;
    }

    if (error) {
        return <div className="text-red-600">{error}</div>;
    }

    return (
        <div className="flex">
            <SidebarFilter />
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Conditional rendering: only map if products is a non-empty array */}
                {products && products.length > 0 ? (
                    products.map((product) => (
                        <ProductCard key={product._id} product={product} />
                    ))
                ) : (
                    <p className="text-gray-500">No products found.</p>
                )}
            </div>
        </div>
    );
}

export default HomePage;