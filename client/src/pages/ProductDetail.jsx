import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';

function ProductDetail() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/api/products/${id}`);
                setProduct(data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching product:', error);
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) {
        return <div>Loading product details...</div>;
    }

    if (!product) {
        return <div>Product not found.</div>;
    }

    return (
        <div className="bg-white p-8 rounded-lg shadow-md flex flex-col md:flex-row gap-8">
            <div className="md:w-1/2">
                <img src={product.image} alt={product.name} className="w-full rounded-lg" />
            </div>
            <div className="md:w-1/2 flex flex-col justify-between">
                <div>
                    <h1 className="text-4xl font-bold mb-2">{product.name}</h1>
                    <p className="text-xl text-gray-600 mb-4">${product.price.toFixed(2)}</p>
                    <p className="text-gray-700 leading-relaxed">{product.description}</p>
                </div>
                <button
                    onClick={() => addToCart(product)}
                    className="mt-6 w-full bg-blue-500 text-white py-3 rounded-lg text-lg hover:bg-blue-600 transition-colors duration-300"
                >
                    Add to Cart
                </button>
            </div>
        </div>
    );
}

export default ProductDetail;